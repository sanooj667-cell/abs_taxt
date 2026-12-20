import { Clock, Mail, MapPin, Phone } from "lucide-react";
import styles from "./Closing.module.css";

const details = [
  { label: "Office Address", Icon: MapPin },
  { label: "Email Address", Icon: Mail },
  { label: "Phone Number", Icon: Phone },
  { label: "Business Hours", Icon: Clock },
];

export default function ContactDetails() {
  return (
    <dl className={styles.contactDetails}>
      {details.map(({ label, Icon }) => (
        <div key={label} className={styles.contactEntry}>
          <dt>
            <Icon aria-hidden="true" />
            {label}
          </dt>
          <dd>To be updated</dd>
        </div>
      ))}
    </dl>
  );
}
