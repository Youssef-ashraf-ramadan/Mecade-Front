import React, { useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from "./HeroSection.module.css";

function HeroSection() {
  // صور تجريبية – استبدل المسارات بصورك
  const slides = [
    { id: 1, title: "VALORANT", src: "/heroNew.png" },
    { id: 2, title: "PUBG", src: "/hero55.png" },
    { id: 3, title: "WARZONE", src: "/hero44.png" },
    { id: 4, title: "FORTNITE", src: "/heroNew.png" },
    { id: 5, title: "MINECRAFT", src: "/hero55.png" },
    { id: 6, title: "GTA V", src: "/hero44.png" },
  ];

  const [active, setActive] = useState(0);

  return (
    <section className={styles.hero}>
           {/* يمين: النصوص والأزرار */}
      <div className={styles.right}>
        <h1 className={styles.title}>
          اشحن <span className={styles.highlight1}>لعبتك</span> المفضلة
          <br />
          واستمتع بأفضل <span className={styles.highlight2}>العروض</span>
        </h1>

        <p className={styles.subtitle}>
          شحن فوري لجميع الألعاب والبطاقات وبأفضل الأسعار.
          <br />
          استمتع بتجربة لعب متكاملة مع شحن مضمون وسريع.
        </p>

        <div className={styles.ctaRow}>
          <button className={styles.primaryBtn}>اشحن الآن</button>
          <button className={styles.ghostBtn}>سجل الآن</button>
        </div>
      </div>
      {/* يسار: السلايدر */}
      <div className={styles.left}>
        <div className={styles.mainCard}>
          <img
            src={slides[active].src}
            alt={slides[active].title}
            className={styles.mainImg}
          />
          <div className={styles.badge}>{slides[active].title}</div>
        </div>

        {/* نقاط السلايدر */}
        <div className={styles.dots}>
          {slides.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
              onClick={() => setActive(i)}
              aria-label={`slide ${i + 1}`}
            />
          ))}
        </div>

        {/* ثَمبنيل تحت - Swiper */}
        <div className={styles.thumbs}>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={8}
            slidesPerView={3}
            navigation={false}
            pagination={false}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className={styles.thumbSwiper}
            breakpoints={{
              320: {
                slidesPerView: 2,
                spaceBetween: 6,
              },
              480: {
                slidesPerView: 3,
                spaceBetween: 8,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 10,
              },
              1024: {
                slidesPerView: 5,
                spaceBetween: 12,
              }
            }}
          >
            {slides.map((s) => (
              <SwiperSlide key={s.id}>
                <button
                  className={`${styles.thumb} ${active === slides.findIndex((x) => x.id === s.id) ? styles.thumbActive : ''}`}
                  onClick={() =>
                    setActive(slides.findIndex((x) => x.id === s.id))
                  }
                >
                  <img src={s.src} alt={s.title} />
                  <span className={styles.thumbLabel}>{s.title}</span>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

   
    </section>
  );
}

export default HeroSection;
