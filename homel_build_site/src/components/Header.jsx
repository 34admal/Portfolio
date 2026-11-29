import React from 'react';
import styles from './header.module.css';
import logo from './images/logo.png';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isBurgerVisible, setIsBurgerVisible] = React.useState(true);
  const lastScrollY = React.useRef(0);

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 80 || currentScrollY < lastScrollY.current) {
        setIsBurgerVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        setIsBurgerVisible(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const showFloatingBurger = isBurgerVisible || isMenuOpen;

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        {/* Колонка 1 / 3 */}
        <img src={logo} className={styles.header__logo} alt="SAFEHOUSE" />

        <ul className={`${styles.navLinks} ${isMenuOpen ? styles.open : ''}`}>
          <li className={styles.mobileOnlyItem}>
  <a href="#top" onClick={() => { setIsMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Главная</a>
</li>
          <li><a href="#gallery" onClick={handleLinkClick}>Портфолио</a></li>
          <li><a href="#services" onClick={handleLinkClick}>Услуги</a></li>
          <li><a href="#prices" onClick={handleLinkClick}>Цены</a></li>
          <li><a href="#contacts" onClick={handleLinkClick}>Контакты</a></li>

          <li className={styles.mobileContacts}>
            <span>+375 (25) 123-45-67</span>
            <span className={styles.callback} onClick={handleLinkClick}>Заказать звонок</span>
          </li>
        </ul>

        <div className={styles.contactsBlock}>
          <span>+375 (25) 123-45-67</span>
          <span className={styles.callback}>Заказать звонок</span>
        </div>

        <span
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`${styles.burgerBtn} ${isMenuOpen ? styles.open : ''} ${!showFloatingBurger ? styles.hidden : ''}`}
          aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
        ></span>
      </div>
    </header>
  );
}

export default Header;

