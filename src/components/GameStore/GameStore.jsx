import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./GameStore.module.css";

function GameStore() {
  // بيانات تجريبية — غيّر الصور/الأسعار حسب مشروعك
  const games = useMemo(() => ([
    {
      id: "valorant-1",
      title: "VALORANT",
      image: "/valo.png",
      desc:
        "لعبة Valorant من أشهر الألعاب في عالم القتالات والتكتيك. استمتع بلعب سريع وانضم لفريقك لتكون الأفضل دائمًا.",
      price: 9.99,
    },
    {
      id: "fc25",
      title: "FC25",
      image: "/fifa.png",
      desc:
        "لعبة EA FC25 من الرياضات الإلكترونية. ابنِ تشكيلتك المفضلة ونافس أصدقائك واللاعبين من حول العالم.",
      price: 9.99,
    },
    {
      id: "pubg",
      title: "PUBG MOBILE",
      image: "/pubg.png",
      desc:
        "كن آخر من يبقى على قيد الحياة! مغامرات ومعارك ملكية مشوّقة مع أسلحة ومركبات متنوعة.",
      price: 9.99,
    },
    {
      id: "valorant-2",
      title: "VALORANT",
      image: "/valo.png",
      desc:
        "أسلحة فريدة وقدرات خاصة لكل عميل تجعل كل جولة مختلفة. هل أنت جاهز للتحدي؟",
      price: 9.99,
    },
    // يمكن إضافة المزيد وستعمل أزرار التنقّل تلقائيًا
  ]), []);

  // عدد العناصر الظاهرة بحسب العرض
  const getPerPage = () => {
    if (typeof window === "undefined") return 4;
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 990) return 2;
    return 4;
  };

  const [perPage, setPerPage] = useState(getPerPage());
  const [start, setStart] = useState(0);

  // استجابة عند تغيير الحجم
  React.useEffect(() => {
    const onResize = () => setPerPage(getPerPage());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const end = Math.min(start + perPage, games.length);
  const visible = games.slice(start, end);

  const canPrev = start > 0;
  const canNext = end < games.length;

  const handlePrev = () => {
    if (!canPrev) return;
    setStart(Math.max(0, start - perPage));
  };

  const handleNext = () => {
    if (!canNext) return;
    setStart(Math.min(games.length - perPage, start + perPage));
  };

  return (
    <section className={styles.section} dir="rtl">
      <div className={styles.headerRow}>
        <div className={styles.arrows}>
          <button
            className={`${styles.arrowBtn}`}
            onClick={handlePrev}
            disabled={!canPrev}
            aria-label="السابق"
          >
            ‹
          </button>
          <button
            className={`${styles.arrowBtn}`}
            onClick={handleNext}
            disabled={!canNext}
            aria-label="التالي"
          >
            ›
          </button>
        </div>

        <div className={styles.headings}>
          <h2 className={styles.title}>قسم الألعاب</h2>
          <p className={styles.subtitle}>
            أفضل العروض والخصومات لشحن الألعاب الأكثر شعبية
          </p>
        </div>
      </div>

      <div className={styles.grid}>
        {visible.map((g) => (
          <Link key={g.id} to="/game-details" className={styles.card}>
            <div className={styles.thumbWrap}>
              <img src={g.image} alt={g.title} className={styles.thumb} />
            </div>

            <div className={styles.body}>
              <h3 className={styles.gameTitle}>{g.title}</h3>
              <p className={styles.desc}>{g.desc}</p>
              <p className={styles.priceLine}>
                أسعار تبدأ من <strong>${g.price.toFixed(2)}</strong>
              </p>
              <div className={styles.btnPrimary}>عرض</div>
            </div>
          </Link>
        ))}
      </div>

      <div className={styles.moreRow}>
        <a href="/games" className={styles.moreLink}>عرض المزيد</a>
      </div>
    </section>
  );
}

export default GameStore;
