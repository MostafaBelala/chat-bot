"use client";

import React from "react";
import classes from "./Footer.module.css";

function Footer() {
  const baseUrl = "https://motorssooq.com/ar";

  return (
    <footer className={classes.main}>
      {/* Decorative Background */}
      <div className={classes.bgOverlay}>
        <div className={classes.bgCircle}></div>
      </div>

      <div className={classes.container}>
        {/* Logo and Description */}
        <div className={classes.headerSection}>
          <img
            src="/logo-white.svg"
            alt="MOTORS Logo"
            className={classes.logoImg}
          />
          <p className={classes.description}>
            منصة موثوقة وآمنة تربط بين بائعي وشاري السيارات لتوفير أفضل تجربة
            تسوق
          </p>
        </div>

        {/* Footer Columns */}
        <div className={classes.footerContainer}>
          {/* عمود الفئات */}
          <div className={classes.footerCol}>
            <h4 className={classes.footerTitle}>الفئات</h4>
            <ul className={classes.footerList}>
              <li>
                <a
                  href={baseUrl + "/all-ads?category_id=26"}
                  className={classes.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  المزادات
                </a>
              </li>
              <li>
                <a
                  href={baseUrl + "/all-ads?category_id=1"}
                  className={classes.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  سيارات
                </a>
              </li>
              <li>
                <a
                  href={baseUrl + "/all-ads?category_id=28"}
                  className={classes.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  سيارات معدلة
                </a>
              </li>
              <li>
                <a
                  href={baseUrl + "/all-ads?category_id=3"}
                  className={classes.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  السيارات الكلاسيكية
                </a>
              </li>
              <li>
                <a
                  href={baseUrl + "/all-ads?category_id=10"}
                  className={classes.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ارقام سيارات و دراجات مميزة
                </a>
              </li>
              <li>
                <a href={baseUrl} className={classes.footerLink}>
                  ...المزيد
                </a>
              </li>
            </ul>
          </div>

          {/* عمود عنا */}
          <div className={classes.footerCol}>
            <h4 className={classes.footerTitle}>عنا</h4>
            <ul className={classes.footerList}>
              <li>
                <a href={baseUrl} className={classes.footerLink}>
                  قصتنا
                </a>
              </li>
              <li>
                <a
                  href={baseUrl + "/terms-of-use"}
                  className={classes.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  شروط الاستخدام
                </a>
              </li>
              <li>
                <a
                  href={baseUrl + "/privacy-policy"}
                  className={classes.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  سياسة الخصوصية
                </a>
              </li>
            </ul>
          </div>

          {/* عمود تواصل معنا */}
          <div className={classes.footerCol}>
            <h4 className={classes.footerTitle}>تواصل معنا</h4>
            <ul className={classes.footerList}>
              <li>
                <a
                  href="mailto:info@motorssooq.com"
                  className={classes.footerLink}
                >
                  info@motorssooq.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className={classes.copyrightSection}>
          <p className={classes.copyrightText}>
            © 2024 MOTORS Sooq. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
