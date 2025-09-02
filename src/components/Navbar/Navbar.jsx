import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState({
    name: "العربية",
    flag: "/Flag_of_Egypt.png",
  });

  const languages = [
    { name: "العربية", flag: "/Flag_of_Egypt.png" },
    { name: "English", flag: "/Flag_of_UK.png" },
  ];

  const handleLangChange = (lang) => {
    setSelectedLang(lang);
    setShowDropdown(false);
    // TODO: منطق تغيير اللغة (i18n/localStorage/router لاحقًا)
  };

  // إغلاق دروب داون عند الضغط في أي مكان
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showDropdown) {
        const langElement = event.target.closest('[class*="lang"]');
        if (!langElement) {
          setShowDropdown(false);
        }
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showDropdown]);

  return (
    <nav
      className={styles.navbar}
      style={{
        fontFamily: "Tajawal, sans-serif",
        fontWeight: 500,
        fontSize: "14px",
        lineHeight: "16px",
        letterSpacing: "0%",
        textAlign: "center",
        verticalAlign: "middle",
      }}
    >
      {/* Logo */}
      <div className={styles.logo}>
        <img src="/logo.png" alt="MeCarde Logo" style={{ width: "80px", height: "80px" }} />
      </div>

      {/* Desktop Links (تظل ظاهرة لحد 990px) */}
      <div className={styles.navLinks}>
        <Link to="/" className={`${styles.link} ${location.pathname === "/" ? styles.active : ""}`}>الرئيسية</Link>
        <Link to="/games" className={`${styles.link} ${location.pathname === "/games" ? styles.active : ""}`}>الألعاب</Link>
        <Link to="/offers" className={`${styles.link} ${location.pathname === "/offers" ? styles.active : ""}`}>العروض</Link>
        <a href="https://wa.me/201234567890" target="_blank" rel="noopener noreferrer" className={styles.link}>الدعم</a>
        <Link to="/about" className={`${styles.link} ${location.pathname === "/about" ? styles.active : ""}`}>من نحن</Link>
      </div>

      {/* Desktop Auth & Language */}
      <div className={styles.authButtons}>
        {/* Language Switcher (Desktop) */}
        <div
          className={styles.lang}
          onClick={() => setShowDropdown((s) => !s)}
          style={{ cursor: "pointer" }}
        >
          <span style={{ color: "white", fontSize: "14px" }}>{selectedLang.name}</span>
          <span style={{ color: "white", fontSize: "12px" }}>▼</span>
          <img src={selectedLang.flag} alt="flag" />
          {showDropdown && (
            <ul className={styles.langDropdown}>
              {languages.map((lang) => (
                <li key={lang.name} onClick={() => handleLangChange(lang)}>
                  <img src={lang.flag} alt={lang.name} />
                  {lang.name}
                </li>
              ))}
            </ul>
          )}
        </div>
        <Link to="/auth" className={styles.login}>تسجيل الدخول</Link>
        {/* لو محتاج زر إنشاء حساب ارجعه هنا */}
        {/* <button className={styles.signup}>إنشاء حساب</button> */}
      </div>

      {/* Hamburger (يظهر تحت 990px) */}
      <button
        className={`${styles.hamburger} ${isMobileOpen ? styles.hamburgerOpen : ""}`}
        aria-label="فتح قائمة الموبايل"
        onClick={() => {
          setIsMobileOpen(!isMobileOpen);
          setShowDropdown(false);
        }}
      >
        <span />
      </button>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className={styles.mobileMenu}>
          <div className={styles.mobilePanel}>
            <Link to="/" className={`${styles.mobileLink} ${location.pathname === "/" ? styles.active : ""}`} onClick={() => setIsMobileOpen(false)}>الرئيسية</Link>
            <Link to="/games" className={`${styles.mobileLink} ${location.pathname === "/games" ? styles.active : ""}`} onClick={() => setIsMobileOpen(false)}>الألعاب</Link>
            <Link to="/offers" className={`${styles.mobileLink} ${location.pathname === "/offers" ? styles.active : ""}`} onClick={() => setIsMobileOpen(false)}>العروض</Link>
            <a href="https://wa.me/201234567890" target="_blank" rel="noopener noreferrer" className={styles.mobileLink} onClick={() => setIsMobileOpen(false)}>الدعم</a>
            <Link to="/account" className={`${styles.mobileLink} ${location.pathname === "/account" ? styles.active : ""}`} onClick={() => setIsMobileOpen(false)}>حسابي</Link>
            <Link to="/about" className={`${styles.mobileLink} ${location.pathname === "/about" ? styles.active : ""}`} onClick={() => setIsMobileOpen(false)}>من نحن</Link>

            {/* Language inside mobile */}
            <div
              className={styles.lang}
              onClick={() => setShowDropdown((s) => !s)}
              style={{ cursor: "pointer" }}
            >
              <span style={{ color: "white", fontSize: "14px" }}>{selectedLang.name}</span>
              <span style={{ color: "white", fontSize: "12px" }}>▼</span>
              <img src={selectedLang.flag} alt="flag" />
              {showDropdown && (
                <ul className={styles.langDropdown}>
                  {languages.map((lang) => (
                    <li key={lang.name} onClick={() => { handleLangChange(lang); }}>
                      <img src={lang.flag} alt={lang.name} />
                      {lang.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={styles.mobileAuth}>
              <Link to="/auth" className={styles.login} onClick={() => setIsMobileOpen(false)}>تسجيل الدخول</Link>
              {/* <button className={styles.signup} onClick={() => setIsMobileOpen(false)}>إنشاء حساب</button> */}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
