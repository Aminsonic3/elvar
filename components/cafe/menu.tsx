import { cafeBrand, cafeCategories, cafeCopy } from "@/lib/cafe-menu";
import { toPersianDigits } from "@/lib/cafe-format";
import { FullMenuFrame, FullMenuReveal } from "./full-menu-frame";
import { MenuAtmosphere } from "./menu-atmosphere";
import { MenuNavDesktop, MenuNavMobile } from "./menu-nav";
import { MenuSection } from "./menu-section";
import styles from "./full-menu.module.css";

const navItems = cafeCategories.map((category) => ({
  id: category.id,
  number: category.number,
  name: category.name,
}));

const itemCount = cafeCategories.reduce(
  (total, category) => total + category.items.length,
  0,
);

const issueNumber =
  cafeBrand.issue.match(/[\u06F0-\u06F9]+/)?.[0] ?? "۰۷";

const stats = [
  { value: toPersianDigits(itemCount), label: "آیتم" },
  {
    value: toPersianDigits(cafeCategories.length).padStart(2, "۰"),
    label: "دسته",
  },
  { value: issueNumber, label: "شماره" },
];

export function Menu() {
  return (
    <section id="menu" className="relative scroll-mt-20">
      <MenuAtmosphere />

      <div id="full-menu" className={styles.fullMenu}>
        <FullMenuFrame />

        <div className={styles.content}>
          <div className={styles.container}>
            <FullMenuReveal className={styles.header}>
              <div className={styles.headerMark} aria-hidden="true">
                <span className={styles.markLine} />
                <span className={styles.markDiamond} />
                <span className={styles.markNumber}>{issueNumber}</span>
                <span className={styles.markLabel}>{cafeBrand.latin}</span>
              </div>

              <div className={styles.titleBlock}>
                <p className={styles.eyebrow}>
                  {cafeBrand.latin}
                  <span aria-hidden="true"> · </span>
                  {cafeBrand.subtitle}
                </p>

                <h2 className={styles.title}>{cafeCopy.menu.title}</h2>

                <div className={styles.titleRule} aria-hidden="true">
                  <span className={styles.ruleLine} />
                  <span className={styles.ruleDiamond} />
                  <span className={styles.ruleLine} />
                </div>

                <p className={styles.intro}>{cafeCopy.menu.intro}</p>
              </div>

              <dl className={styles.stats}>
                {stats.map((stat) => (
                  <div key={stat.label} className={styles.stat}>
                    <dt className={styles.statValue}>{stat.value}</dt>
                    <dd className={styles.statLabel}>{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </FullMenuReveal>
          </div>

          <MenuNavMobile items={navItems} />

          <div className={styles.container}>
            <div className={styles.bodyGrid}>
              <MenuNavDesktop items={navItems} />

              <div className={styles.list}>
                {cafeCategories.map((category) => (
                  <MenuSection key={category.id} category={category} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
