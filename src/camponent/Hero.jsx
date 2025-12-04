import React from "react";
import "./Hero.css";
import img from "./img/img_11zon.jpeg";

function Hero ()  {
  return (
    <section className="hero" dir="rtl">

      {/* --- متون بالا --- */}
      <div className="hero-text">
        <h1 className="hero-title">با سرچ کمتر نتیجه بهتر بگیر</h1>
        <p className="hero-sub">
          کانسپتو اولین مرجع معتبر معرفی استارتاپ ها و شرکت های ایرانی
        </p>

        <div className="hero-buttons">
          <button className="hero-btn-primary">
            <span>⚡</span> رایگان شروع کن!
          </button>

          <button className="hero-btn-outline">
            درباره کانسپتو
          </button>
        </div>
      </div>

      {/* --- کارت بزرگ پیش‌نمایش سایت --- */}
      <div className="hero-card">
        
        {/* نوار بالای کارت */}
        <div className="card-header">
          <button className="icon-btn">↩</button>
          <button className="icon-btn blue">⚡</button>

          <h2 className="card-logo">CONCEPTO</h2>

          <button className="menu-btn">☰</button>
        </div>

        {/* نوار سرچ */}
        <div className="card-search">
          <input type="text" placeholder="جستجو کسب و کار" />
          <span className="search-icon">🔍</span>
        </div>

        {/* تصویر اصلی */}
        <img
          src="https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=800"
          className="card-image"
          alt="City"
        />

        {/* اطلاعات شرکت */}
        <div className="company-info">
          <div>
            <h3 className="company-title">
              <span className="verified">✔</span> گروه دیجی‌کالا
            </h3>
            <p className="company-type">تجارت الکترونیک</p>
          </div>

          <img
            src={img}
            className="company-logo"
            alt="Digikala"
          />
        </div>

        {/* دکمه‌ها */}
        <div className="card-buttons">
          <button className="follow-btn">دنبال کردن +</button>
          <button className="info-btn">← اطلاعات بیشتر</button>
        </div>
      </div>

    </section>
  );
};

export default Hero;
