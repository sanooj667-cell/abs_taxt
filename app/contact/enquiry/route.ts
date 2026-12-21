import { validateEnquiry } from "../enquiryData";

export async function POST(request: Request) {
  const endpoint = process.env.CONTACT_ENQUIRY_WEBHOOK_URL;
  if (!endpoint) return Response.json({ error: "Online enquiries are unavailable right now." }, { status: 503 });

  const reader = request.body?.getReader();
  if (!reader) return Response.json({ error: "Enter your enquiry details." }, { status: 400 });

  let body = "";
  let bytes = 0;
  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 24_000) {
      await reader.cancel();
      return Response.json({ error: "The enquiry is too long." }, { status: 413 });
    }
    body += decoder.decode(value, { stream: true });
  }
  body += decoder.decode();

  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return Response.json({ error: "Enter your enquiry details." }, { status: 400 });
  }

  const enquiry = validateEnquiry(data);
  if (!enquiry) return Response.json({ error: "Check your contact details and select a service." }, { status: 400 });

  try {
    const token = process.env.CONTACT_ENQUIRY_WEBHOOK_TOKEN;
    const result = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
      body: JSON.stringify(enquiry),
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
    if (!result.ok) throw new Error("Enquiry delivery rejected");
    return Response.json({ accepted: true });
  } catch {
    return Response.json({ error: "We couldn't send your enquiry. Your details are still here. Please try again." }, { status: 502 });
  }
}
