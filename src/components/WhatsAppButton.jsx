import { MessageCircle } from "lucide-react";
import { generateWhatsAppURL } from "../utils/whatsapp";

export default function WhatsAppButton({ property, size = "normal", label = "Connect on WhatsApp" }) {
  const handleClick = () => {
    window.open(generateWhatsAppURL(property), "_blank", "noopener,noreferrer");
  };

  return (
    <button className={`whatsapp-btn ${size === "large" ? "whatsapp-btn-large" : ""}`} onClick={handleClick}>
      <MessageCircle size={size === "large" ? 21 : 17} />
      <span>{label}</span>
    </button>
  );
}
