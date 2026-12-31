import { useEffect, useState, useRef } from "react";
import styles from "./BookingModal.module.css";
import arrowTopImg from "./images/arrowTop.svg";
import arrowBottomImg from "./images/arrowBottom.svg";
import vestImg from "./images/vest.webp";
import helmetImg from "./images/helmet.webp";

export default function BookingModal({ isOpen, onClose }) {
  const [dateValue, setDateValue] = useState("");
  const [timeValue, setTimeValue] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const dateInputRef = useRef(null);
  const timeInputRef = useRef(null);

  const handleClose = () => {
    setIsSubmitted(false);
    setDateValue("");
    setTimeValue("");
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className={styles.overlay} onClick={handleClose}>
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
          {isSubmitted ? (
            <div className={styles.successBlock}>
              <h2 id="booking-modal-title" className={styles.title}>
                Место забронировано!
              </h2>
              <p className={styles.successText}>
                Мы получили вашу заявку и скоро свяжемся для подтверждения.
              </p>
              <button
                type="button"
                className={styles.submitBtn}
                onClick={handleClose}
              >
                Закрыть
              </button>
            </div>
          ) : (
            <>
              <h2 id="booking-modal-title" className={styles.title}>
                Забронируй место!
              </h2>

              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.topRow}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Имя"
                    required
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
                      required
                      className={`${styles.dateInput} ${
                        !dateValue ? styles.dateInputEmpty : ""
                      }`}
                    />
                  </div>

                  <div
                    className={styles.timeWrapper}
                    onClick={() => timeInputRef.current?.showPicker?.()}
                  >
                    {!timeValue && (
                      <span className={styles.timePlaceholder}>Время</span>
                    )}
                    <input
                      ref={timeInputRef}
                      type="time"
                      name="time"
                      value={timeValue}
                      onChange={(e) => setTimeValue(e.target.value)}
                      required
                      className={`${styles.timeInput} ${
                        !timeValue ? styles.timeInputEmpty : ""
                      }`}
                    />
                  </div>
                </div>

                <div className={styles.guestsField}>
                  <span className={styles.guestsLabel}>Количество гостей</span>
                  <input
                    type="number"
                    name="guests"
                    min="1"
                    max="50"
                    placeholder="2"
                    className={styles.guestsInput}
                  />
                </div>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Номер телефона"
                  required
                  className={styles.phoneInput}
                />

                <textarea
                  name="wishes"
                  placeholder="Ваши пожелания"
                  className={styles.wishesInput}
                />

                <button type="submit" className={styles.submitBtn}>
                  Забронировать!
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
