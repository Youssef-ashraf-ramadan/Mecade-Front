import styles from "./offers.module.css";

function Offers() {
    return (
        <section className={styles.offers} dir="rtl">
            <h2 className={styles.title}>العروض والخصومات</h2>
            <p className={styles.subtitle}>
                شحن فوري لجميع الألعاب والباكات وبأفضل الأسعار.
            </p>

            <div className={styles.cards}>
                <div className={`${styles.card} ${styles.red}`}>
                    <img className={styles.iconImg} src="/savePlay.png" alt="دفع آمن" />
                    <span className={styles.text}>امان وقوي عند الدفع</span>
                </div>

                <div className={`${styles.card} ${styles.brown}`}>
                <img className={styles.iconImg} src="/ic_outline-payments.png" alt="دفع آمن" />
                    <span className={styles.text}>وسائل دفع متعددة</span>
                </div>

                <div className={`${styles.card} ${styles.yellow}`}>
                <img className={styles.iconImg} src="/Group.png" alt="دفع آمن" />
                <span className={styles.text}>خدمة عملاء 2024 ساعة</span>
                </div>
            </div>

            {/* <div className={styles.moreRow}>
                <button className={styles.moreBtn}>عرض المزيد</button>
            </div> */}
        </section>
    );
}

export default Offers;
