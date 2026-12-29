import { useEffect, useState, useRef } from "react";
import styles from "./BookingModal.module.css";
import arrowTopImg from "./images/arrowTop.svg";
import arrowBottomImg from "./images/arrowBottom.svg";
import vestImg from "./images/vest.webp";
import helmetImg from "./images/helmet.webp";

export default function BookingModal({ isOpen, onClose }) {
  const [dateValue, setDateValue] = useState("");
  const dateInputRef = useRef(null);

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
          src={vestImg}
          alt=""
          className={styles.vest}
          aria-hidden="true"
        />

        <img
          src={helmetImg}
          alt=""
          className={styles.helmet}
          aria-hidden="true"
        />

        <img
          src={arrowBottomImg}
          alt=""
          className={styles.arrowBottom}
          aria-hidden="true"
        />

        <div className={styles.innerFrame}>
          <h2 id="booking-modal-title" className={styles.title}>
            Забронируй место!
          </h2>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.topRow}>
              <input
                type="text"
                name="name"
                placeholder="Имя"
                className={styles.nameInput}
              />

              <div
                className={styles.dateWrapper}
                onClick={() => dateInputRef.current?.showPicker?.()}
              >
                {!dateValue && (
                  <span className={styles.datePlaceholder}>Дата</span>
                )}
                <input
                  ref={dateInputRef}
                  type="date"
                  name="date"
                  value={dateValue}
                  onChange={(e) => setDateValue(e.target.value)}
                  className={`${styles.dateInput} ${
                    !dateValue ? styles.dateInputEmpty : ""
                  }`}
                />
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
