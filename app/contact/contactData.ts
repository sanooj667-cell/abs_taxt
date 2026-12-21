export const office = {
  address: process.env.CONTACT_OFFICE_ADDRESS || "Fort Kochi, Kochi, Kerala",
  hours: process.env.CONTACT_OFFICE_HOURS || "Monday to Friday, 9:00 am to 5:00 pm",
  phone: process.env.CONTACT_PHONE || "+1 202-555-0142",
  email: process.env.CONTACT_EMAIL || "enquiries@example.com",
  whatsapp: process.env.CONTACT_WHATSAPP || "+1 202-555-0142",
};

export const previewContact = ![
  process.env.CONTACT_OFFICE_ADDRESS,
  process.env.CONTACT_OFFICE_HOURS,
  process.env.CONTACT_PHONE,
  process.env.CONTACT_EMAIL,
  process.env.CONTACT_WHATSAPP,
].every(Boolean);

export const faqs = [
  { question: "How soon can I expect a response?", answer: "Include any deadline in your enquiry so the team can see when you need help.", icon: "clock" },
  { question: "Will I speak to an accountant?", answer: "Mention that you would like to speak with an accountant and briefly describe the issue.", icon: "person" },
  { question: "Is the initial discussion chargeable?", answer: "Ask about fees when you enquire so you can confirm the cost before booking.", icon: "question" },
  { question: "What should I have ready?", answer: "A short description of what you need and any relevant deadlines is enough to start. Keep sensitive documents for a secure follow-up.", icon: "file" },
  { question: "Can we meet online?", answer: "If you prefer an online meeting, mention it when you get in touch so the team can confirm availability.", icon: "video" },
  { question: "Do you serve clients outside Kerala?", answer: "Share where you are based and which service you need so the team can confirm whether they can help.", icon: "pin" },
] as const;
