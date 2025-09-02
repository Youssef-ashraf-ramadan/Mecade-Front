import React from "react";
import styles from "./Footer.module.css";
import { FaXTwitter, FaLinkedin, FaFacebook } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className={styles.footer} dir="rtl">
      <div className={styles.inner}>
        {/* الصف العلوي */}
        <div className={styles.topRow}>
          {/* العمود الأيسر: لوجو + نص + سوشيال */}
          <div className={styles.brandCol}>
            <img src="/logo.png" alt="Mecard" className={styles.logo} />
            <p className={styles.desc}>
              شحن فوري لجميع الألعاب والباكات وبأفضل الأسعار.
            </p>
            <div className={styles.social}>
              <a href="#" aria-label="X">
                <FaXTwitter />
              </a>
              <a href="#" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="#" aria-label="Facebook">
                <FaFacebook />
              </a>
            </div>
          </div>

          {/* العمود الأوسط: روابط */}
          <nav className={styles.navCol} aria-label="روابط التذييل">
            <a href="/">الرئيسية</a>
            <a href="/games">الألعاب</a>
            <a href="/offers">العروض</a>
            <a href="/support">الدعم</a>
            <a href="/account">حسابي</a>
            <a href="/about">من نحن</a>
          </nav>

          {/* العمود الأيمن: المتاجر (رأسي) */}
          <div className={styles.storeCol}>
            <a href="#" className={styles.storeBadge}>
              <img src="/appstore.png" alt="Download on the App Store" />
            </a>
            <a href="#" className={styles.storeBadge}>
              <img src="/googleplay.png" alt="Get it on Google Play" />
            </a>
          </div>
        </div>

        <hr className={styles.hr} />

        {/* الصف السفلي */}
        <div className={styles.bottomRow}>
          {/* عمود فارغ لضبط السنتر (يوازي بنية 3 أعمدة) */}
          <div aria-hidden="true" />

          {/* حقوق النشر في المنتصف */}
          <p className={styles.copy}>
            © 2025 Brmja Tech. All rights reserved.
          </p>

          {/* عمود فارغ لضبط السنتر */}
          <div aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
