import { Link } from "react-router-dom";
import styles from "./gameDetails.module.css";

function GameDetails() {
  return (
    <section className={styles.details} dir="rtl">
      <div className={styles.header}>
        <h3 className={styles.title}>وصف لعبة</h3>
        <p className={styles.subtitle}>لعبة FC 2025 من أشهر ألعاب كرة القدم في العالم</p>
      </div>

      <div className={styles.content}>
        {/* نص الوصف (يسار) */}
        <article className={styles.textBox}>
          <div className={styles.description}>
            <p>
              <strong>لعبة FC 2025</strong> هي أحدث إصدار من سلسلة ألعاب كرة القدم الشهيرة، 
              وتتميز بتقنيات متقدمة وميزات جديدة تجعل تجربة اللعب أكثر واقعية وإثارة.
            </p>
            
            <p>
              تتميز اللعبة بنظام <strong>FC IQ</strong> المتطور الذي يوفر تحكماً تكتيكياً أعمق، 
              مع إمكانية تحديد أدوار مخصصة لكل لاعب مثل صانع اللعب ولاعبي الوسط box-to-box، 
              حيث تتغير سلوكياتهم على مستوى الفريق خلال المباراة.
            </p>
            
            <p>
              كما تشمل اللعبة نمط <strong>Rush 5v5</strong> للعب السريع مع 5 لاعبين، 
              مع توجيهات مباشرة خلال المباراة وتنظيم سهل عبر أزرار Smart Tactics.
            </p>
            
            <p>
              تتميز أيضاً بتقنية فيزيائية متقدمة مع بيانات volumetric واقعية، 
              EA Cranium Tech، HyperMotion، ذكاء الحشود، وزوايا تصوير جديدة 
              تمنح إحساس البث المباشر.
            </p>
            
            <p>
              وضع <strong>Ultimate Team</strong> تم تطويره مع كيمياء فريق محسنة 
              وإضافات بصرية جديدة، مكافآت موسمية ومستويات تقدم، 
              مع دعم كامل لأجهزة الجيل الجديد.
            </p>
            
            <p>
              وضع <strong>Career Mode</strong> يتيح لك اللعب كلاعب أو مدرب مع Live Start Points، 
              تتبع الأداء والإحصاءات، وتحديات يومية وأسبوعية.
            </p>
          </div>

        

          <p className={styles.note}>
            ملاحظة: قد تختلف بعض الميزات حسب المنصة وإصدار اللعبة. يسمح وضع Ultimate Team
            بإدارة الفريق من خلال تطبيقات Companion على الويب/الموبايل.
          </p>
        </article>

        {/* كارت اللعبة (يمين) */}
        <aside className={styles.card}>
          <div className={styles.thumbWrap}>
            <img src="/fifa.png" alt="FC25" className={styles.thumb} />
 
          </div>

          <Link to="/buy-game" className={styles.cta}>اشحن في لعبة الآن</Link>
        </aside>
      </div>
    </section>
  );
}

export default GameDetails;
