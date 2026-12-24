import { useState } from "react";
import { Link } from "react-router-dom";
import BookingModal from "../../components/BookingModal/BookingModal";
import styles from "./HomePage.module.css";

import logoImg from "./images/logo.svg";
import stickerImg from "./images/sticker.png";

export default function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <main className={styles.page}>
      <section className={styles.leftSide}>
        <div className={styles.content}>
          <img src={logoImg} alt="КИБЕРТЕКА" className={styles.logo} />

          <p className={styles.subtitle}>
            КОМПЬЮТЕРНЫЙ КЛУБ ДЛЯ ТЕБЯ И ТВОИХ ДРУЗЕЙ
          </p>

          <div className={styles.descriptionWrapper}>
            <img
              src={stickerImg}
              alt=""
              className={styles.sticker}
              aria-hidden="true"
            />
            <p className={styles.descriptionText}>
              Выбираешь клуб для того что бы провести вечер?
              Ты как раз вовремя,
              потому что в июле мы обновили видеокарты до 30 серии!
            </p>
          </div>

          <button
            type="button"
            className={styles.bookBtn}
            onClick={() => setIsBookingOpen(true)}
          >
            Забронировать!
          </button>
        </div>
      </section>

      <article className={styles.cardProf}>
        <h2 className={styles.cardTitle}>
          <span>КИБЕРТЕКА</span>
          <span>НА ПРОФСОЮЗНОЙ</span>
        </h2>

        <Link to="/profsoyuznaya" className={styles.moreBtn}>
          Подробнее →
        </Link>
      </article>

      <article className={styles.cardBaum}>
        <h2 className={styles.cardTitle}>
          <span>КИБЕРТЕКА</span>
          <span>НА БАУМАНСКОЙ</span>
        </h2>

        <Link to="/baumanskaya" className={styles.moreBtn}>
          Подробнее →
        </Link>
      </article>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </main>
  );
}

