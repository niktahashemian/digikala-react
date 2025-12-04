import React from "react";
import "./Footer.css";

function Footer () {
  return (
    <div className="stats-container">

      <div className="stat-item">
        <span className="stat-circle">۴۵۸۶+</span>
        <span className="stat-text">سرمایه گذار</span>
      </div>

      <div className="stat-item">
        <span className="stat-circle">۱۱+</span>
        <span className="stat-text">میلیارد تومان سرمایه‌گذاری</span>
      </div>

      <div className="stat-item">
        <span className="stat-circle">۱۲,۶۱۰+</span>
        <span className="stat-text">شرکت فعال</span>
      </div>

    </div>
  );
};

export default Footer;
