"use client";
import { useRef } from "react";
import { EMAIL, WHATSAPP } from "../data";

export default function Inquire({ label = "Inquire", topic = "your services" }) {
  const ref = useRef(null);
  const text = encodeURIComponent(`Hi Kristel, I'd like to ask about ${topic}.`);
  return (
    <>
      <button className="btn" onClick={() => ref.current.showModal()}>{label}</button>
      <dialog ref={ref} className="modal" aria-label="Contact Kristel"
        onClick={(e) => e.target === ref.current && ref.current.close()}>
        <div className="modal-box">
          <h2>Connect with Kristel</h2>
          <p>Ask about {topic}.</p>
          <a className="btn" href={`https://wa.me/${WHATSAPP}?text=${text}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a className="btn" href={`mailto:${EMAIL}?subject=Inquiry&body=${text}`}>Email</a>
          <button className="close" onClick={() => ref.current.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
