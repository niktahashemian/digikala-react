import React, { useState } from "react";
import "./header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header" dir="rtl">

      <div className="header-left">
        <button className="btn-primary">شروع کنید رایگان</button>
        <button className="btn-outline">
          ورود / ثبت‌نام </button>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <div className={`header-center ${menuOpen ? "open" : ""}`}>
        
        <input
          type="text"
          className="search-input"
          placeholder="جستجو کسب و کار"
        />

        <nav className="nav-links">
          <a href="#">تماس با ما</a>
          <a href="#">درباره ما</a>
          <a href="#">اخبار و رویدادها</a>
          <a href="#">فرصت‌های شغلی</a>
          <a href="#">شرکت‌ها</a>
        </nav>
      </div>

      <div className="header-right">
        <h1 className="logo">CONCEPTO</h1>
      </div>

    </header>
  );
}
