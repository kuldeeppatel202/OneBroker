import config from "../config";

export function generateWhatsAppURL(property) {
  const message =
    property?.whatsappMessage ||
    `Hi, I'm interested in "${property?.title || "a property"}" at ${
      property?.location || config.location
    } listed on OneBroker.`;

  return `https://wa.me/${config.brokerPhone}?text=${encodeURIComponent(message)}`;
}
