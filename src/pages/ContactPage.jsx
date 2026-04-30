import { Clock, MapPinned, Phone, UserRound } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton";
import config from "../config";

export default function ContactPage() {
  const contactProperty = {
    title: "OneBroker enquiry",
    location: config.location,
    whatsappMessage: "Hi, I want to discuss properties listed on OneBroker.",
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="broker-photo">
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
            alt={config.brokerName}
          />
        </div>
        <div className="contact-card">
          <p className="eyebrow">Contact Broker</p>
          <h1>{config.brokerName}</h1>
          <p>
            Local real-estate broker helping buyers and tenants find practical options across Noida,
            Greater Noida, and Delhi NCR.
          </p>
          <div className="contact-actions">
            <WhatsAppButton property={contactProperty} size="large" />
            <a className="call-btn" href={`tel:${config.brokerCallPhone}`}>
              <Phone size={18} />
              {config.brokerCallPhone}
            </a>
          </div>
        </div>
      </section>

      <section className="contact-info-grid">
        <div>
          <MapPinned size={25} />
          <h3>Areas Covered</h3>
          <p>{config.location}</p>
        </div>
        <div>
          <Clock size={25} />
          <h3>Working Hours</h3>
          <p>{config.workingHours}</p>
        </div>
        <div>
          <UserRound size={25} />
          <h3>Speciality</h3>
          <p>Plots, rental flats, residential sale properties, and commercial shops.</p>
        </div>
      </section>
    </main>
  );
}
