import React from "react";
import styles from "./About.module.css";

function About() {
  return (
    <div className={styles.aboutPage} dir="rtl">
      {/* Hero Section */}
      <section className={styles.heroSection}>
       
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>من نحن</h1>
          <p className={styles.heroSubtitle}>
            منصة MeCarde الرائدة في عالم الألعاب الإلكترونية والبطاقات الرقمية. 
            نحن نقدم أفضل تجربة شراء للألعاب الإلكترونية والبطاقات الرقمية في المنطقة العربية 
            مع ضمان الجودة والأمان في كل معاملة.
          </p>
        </div>
        <div className={styles.heroImage}>
          <img src="/heroNew.png" alt="MeCarde Team" />
        </div>
      </section>

      {/* About Content */}
      <section className={styles.aboutContent}>
        <div className={styles.container}>
          <div className={styles.contentGrid}>
            <div className={styles.textContent}>
              <h2 className={styles.sectionTitle}>قصتنا</h2>
              <p className={styles.description}>
                تأسست منصة MeCarde عام 2020 بهدف توفير أفضل تجربة شراء للألعاب الإلكترونية 
                والبطاقات الرقمية في المنطقة العربية. نحن نؤمن بأن الألعاب هي أكثر من مجرد 
                ترفيه - إنها وسيلة للتواصل والتنمية والإبداع.
              </p>
              <p className={styles.description}>
                مع أكثر من مليون مستخدم راضٍ، أصبحنا الوجهة الأولى للاعبين العرب الذين 
                يبحثون عن ألعاب عالية الجودة بأسعار تنافسية وخدمة عملاء متميزة.
              </p>
              <p className={styles.description}>
                نسعى دائماً لتطوير خدماتنا وتوسيع مكتبتنا من الألعاب لتشمل أحدث الإصدارات 
                وأشهر الألعاب العالمية، مع الحفاظ على أعلى معايير الجودة والأمان.
              </p>
            </div>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>1M+</div>
                <div className={styles.statLabel}>مستخدم نشط</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>500+</div>
                <div className={styles.statLabel}>لعبة متاحة</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>24/7</div>
                <div className={styles.statLabel}>دعم فني</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>99%</div>
                <div className={styles.statLabel}>معدل الرضا</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
