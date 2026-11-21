import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { cafeCopy } from "@/lib/cafe-menu";
import { AboutReveal } from "./about-reveal";
import { CornerFrame } from "./ornament";
import styles from "./about.module.css";

const facts = [
  { value: "۰۷", label: "مقام، یک فنجان" },
  { value: "۱۳۹۸", label: "آغاز ماهور" },
  { value: "۱۰۰٪", label: "رست اختصاصی" },
];

const story = {
  title: "داستان ما",
  lead: "«واقعاً موقعی شروع شد که عشق به قهوه جدی شد...»",
  body:
    "«ماهور، سفریه از علاقه، خلاقیت و تلاش برای ساخت تجربه‌ای متفاوت در دنیای قهوه. جایی که کیفیت، اصالت و توجه به جزئیات، معنای تازه‌ای پیدا می‌کنن.»",
};

export function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.backdrop} aria-hidden="true">
        <Image
          src="/cafe/about-atelier.jpg"
          alt=""
          fill
          sizes="100vw"
          unoptimized
          className={styles.backdropImage}
        />
        <div className={styles.backdropShade} />
        <div className={styles.lightBloom} />
        <div className={styles.grain} />
        <div className={styles.topFade} />
        <div className={styles.bottomFade} />
      </div>

      <div className={styles.container}>
        <div className={styles.topGrid}>
          <AboutReveal className={styles.copy}>
            <div className={styles.eyebrowRow}>
              <span className={styles.eyebrow}>
                {cafeCopy.about.eyebrow}
              </span>
              <span className={styles.eyebrowRule} aria-hidden="true" />
            </div>

            <h2 id="about-title" className={styles.lead}>
              {cafeCopy.about.lead}
            </h2>

            <div className={styles.body}>
              {cafeCopy.about.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className={styles.quoteRow}>
              <span className={styles.quoteRule} aria-hidden="true" />
              <p className={styles.quote}>{cafeCopy.about.quote}</p>
            </div>

            <dl className={styles.stats}>
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className={styles.statValue}>{fact.value}</dt>
                  <dd className={styles.statLabel}>{fact.label}</dd>
                </div>
              ))}
            </dl>

            <a href="#menu" className={styles.cta}>
              {cafeCopy.about.cta}
              <ArrowLeft className={styles.ctaArrow} aria-hidden="true" />
            </a>
          </AboutReveal>

          <AboutReveal className={styles.figureWrap} delay={120}>
            <figure className={styles.figure}>
              <div className={styles.imageFrame}>
                <div className={styles.imageInner}>
                  <Image
                    src="/cafe/about-detail.jpg"
                    alt="قهوهٔ تازه، شکلات تلخ و گل‌های خشک روی میز چوبی"
                    fill
                    sizes="(max-width: 1023px) 100vw, 38vw"
                    unoptimized
                    className={styles.detailImage}
                  />
                  <div className={styles.imageGrain} aria-hidden="true" />
                </div>

                <CornerFrame className={styles.cornerFrame} />
              </div>

              <figcaption className={styles.figcaption}>
                <span className={styles.figcaptionText}>
                  {cafeCopy.about.caption}
                </span>
                <span className={styles.figcaptionIndex}>۰۳ / ۰۷</span>
              </figcaption>
            </figure>
          </AboutReveal>
        </div>

        <AboutReveal className={styles.story}>
          <div className={styles.storyIntro}>
            <h3 className={styles.storyTitle}>{story.title}</h3>
            <span className={styles.storyRule} aria-hidden="true">
              <span className={styles.storyDiamond} />
            </span>
          </div>

          <div className={styles.storyBody}>
            <p className={styles.storyLead}>{story.lead}</p>
            <p className={styles.storyText}>{story.body}</p>
          </div>
        </AboutReveal>
      </div>
    </section>
  );
}
