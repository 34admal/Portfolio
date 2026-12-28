import { useEffect } from "react";
import styles from "./BookingModal.module.css";
import arrowTopImg from "./images/arrowTop.svg";
import gearImg from "./images/gear.webp";

export default function BookingModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
     <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
      >
        <img
          src={arrowTopImg}
          alt=""
          className={styles.arrowTop}
          aria-hidden="true"
        />

        <img
          src={gearImg}
          alt=""
          className={styles.gear}
          aria-hidden="true"
        />

        <div className={styles.innerFrame}>
          <h2 id="booking-modal-title" className={styles.title}>
            Забронируй место!
          </h2>

          <form className={styles.form} onSubmit={handleSubmit} />
        </div>
      </div>
      </div>
    
  );
}
