import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Auth.module.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    username: '',
    phone: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      username: '',
      phone: ''
    });
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authWrapper}>
        {/* Logo Section - Right Side */}
        <div className={styles.logoSection}>
          <div className={styles.logoContainer}>
            <img src="/logo.png" alt="MeCarde Logo" className={styles.logo} />
            <h1 className={styles.logoTitle}>MeCarde</h1>
            <p className={styles.logoSubtitle}>
              {isLogin ? 'مرحباً بك مرة أخرى' : 'انضم إلى عالم الألعاب'}
            </p>
          </div>
          <div className={styles.floatingElements}>
            <div className={styles.floatingCard}>🃏</div>
            <div className={styles.floatingCard}>🎮</div>
            <div className={styles.floatingCard}>🎯</div>
            <div className={styles.floatingCard}>🏆</div>
          </div>
        </div>

        {/* Form Section - Left Side */}
        <div className={styles.formSection}>
          <div className={styles.formContainer}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>
                {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
              </h2>
              <p className={styles.formSubtitle}>
                {isLogin 
                  ? 'ادخل بياناتك للوصول إلى حسابك' 
                  : 'املأ البيانات التالية لإنشاء حسابك'
                }
              </p>
            </div>

            <form onSubmit={handleSubmit} className={styles.authForm}>
              {!isLogin && (
                <div className={styles.inputGroup}>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder="اسم المستخدم"
                    className={styles.authInput}
                    required={!isLogin}
                  />
                  <span className={styles.inputIcon}>👤</span>
                </div>
              )}

              <div className={styles.inputGroup}>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="البريد الإلكتروني"
                  className={styles.authInput}
                  required
                />
                <span className={styles.inputIcon}>📧</span>
              </div>

              {!isLogin && (
                <div className={styles.inputGroup}>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="رقم الهاتف"
                    className={styles.authInput}
                    required={!isLogin}
                  />
                  <span className={styles.inputIcon}>📱</span>
                </div>
              )}

              <div className={styles.inputGroup}>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="كلمة المرور"
                  className={styles.authInput}
                  required
                />
                <span className={styles.inputIcon}>🔒</span>
              </div>

              {!isLogin && (
                <div className={styles.inputGroup}>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="تأكيد كلمة المرور"
                    className={styles.authInput}
                    required={!isLogin}
                  />
                  <span className={styles.inputIcon}>🔐</span>
                </div>
              )}

              {isLogin && (
                <div className={styles.forgotPassword}>
                  <Link to="/forgot-password" className={styles.forgotLink}>
                    نسيت كلمة المرور؟
                  </Link>
                </div>
              )}

              <button type="submit" className={styles.submitBtn}>
                <span className={styles.btnText}>
                  {isLogin ? 'تسجيل الدخول' : 'إنشاء الحساب'}
                </span>
                <span className={styles.btnIcon}>→</span>
              </button>
            </form>

            <div className={styles.formFooter}>
              <p className={styles.switchText}>
                {isLogin ? 'ليس لديك حساب؟' : 'لديك حساب بالفعل؟'}
                <button 
                  type="button" 
                  onClick={toggleMode}
                  className={styles.switchBtn}
                >
                  {isLogin ? 'إنشاء حساب جديد' : 'تسجيل الدخول'}
                </button>
              </p>
            </div>


          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
