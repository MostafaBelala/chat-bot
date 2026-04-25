"use client";

import classes from "./MainComponent.module.css";
import {
  Car,
  HelpCircle,
  Shield,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function MainComponent() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const features = [
    {
      icon: <Car className="w-7 h-7" />,
      title: "شراء سيارة",
      description: "تصفح آلاف السيارات المعروضة بأفضل الأسعار ومواصفات مفصلة",
      link: "https://motorssooq.com/en",
      color: "linear-gradient(135deg, #DE2626, #ff4d4d)", // استخدمنا اللون بتاعك هنا
    },
    {
      icon: <ShoppingCart className="w-7 h-7" />,
      title: "بيع سيارة",
      link: "https://motorssooq.com/en/add-ad",
      description: "أنشئ إعلانك في دقائق وابدأ في استقبال العروض فوراً",
      color: "linear-gradient(135deg, #00357B, #00a4ff)", // والأزرق كمان
    },
    {
      icon: <TrendingUp className="w-7 h-7" />,
      title: "مقارنة الأسعار",
      description: "قارن بين السيارات وخذ قرار شراء مدروس",
      link: "https://motorssooq.com/en",
      color: "linear-gradient(135deg, #f59e0b, #fbbf24)",
    },
  ];

  return (
    <main className={classes.mainWrapper}>
      {/* Logo Display Section */}
      <div className={classes.logoSection}>
        <img
          src="/logo-colored.svg"
          alt="MOTORS Logo"
          className={classes.logoImg}
        />
        <p className={classes.tagline}>منصة ذكية للسيارات والمحركات</p>
      </div>

      {/* Features Grid */}
      <div className={classes.featuresGrid}>
        {features.map((feature, idx) => (
          <Link
            href={feature.link}
            target="_blank"
            className={`${classes.card} ${hoveredCard === idx ? classes.cardHover : ""}`}
          >
            <div
              key={idx}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div
                className={classes.iconBox}
                style={{ background: feature.color }}
              >
                {feature.icon}
              </div>

              <h3 className={classes.cardTitle}>{feature.title}</h3>
              <p className={classes.cardDesc}>{feature.description}</p>

              {/* Accent Line */}
              <div
                className={classes.accentLine}
                style={{
                  background: feature.color,
                  width: hoveredCard === idx ? "100%" : "0",
                }}
              />
            </div>
          </Link>
        ))}
      </div>

      {/* Info Cards Section */}
      <div className={classes.infoGrid}>
        {/* Tips Card */}
        <div className={classes.tipsCard}>
          <h3 className="text-2xl font-bold mb-6">💡 نصائح سريعة</h3>
          <ul className={classes.list}>
            {[
              "تحقق من تاريخ الصيانة قبل الشراء",
              "قارن الأسعار من مصادر متعددة",
              "اختبر السيارة على الطريق قبل الشراء",
            ].map((text, i) => (
              <li key={i} className={classes.listItem}>
                <Shield className={classes.itemIcon} size={20} />
                <span className="text-slate-100 font-medium">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* How We Help Card */}
        <div className={classes.helpCard}>
          <h3 className="text-2xl font-bold text-slate-900 mb-6">
            🎯 كيف نساعدك؟
          </h3>
          <ul className={classes.list}>
            {[
              "إجابة على جميع استفساراتك حول السيارات",
              "مساعدة في نشر إعلانات بيع سيارتك",
              "نصائح وإرشادات عملية للشراء الآمن",
            ].map((text, i) => (
              <li key={i} className={classes.listItem}>
                <HelpCircle className={classes.itemIcon} size={20} />
                <span className="text-slate-700 font-medium">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
