"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  dietLabels,
  type CafeCategory,
  type CafeDiet,
  type CafeItem,
} from "@/lib/cafe-menu";
import { AddToBag } from "./add-to-bag";
import { Price } from "./price";
import styles from "./full-menu.module.css";

function DietTag({ diet }: { diet: CafeDiet }) {
  return <span className={styles.diet}>{dietLabels[diet]}</span>;
}

function MenuItemRow({ item, index }: { item: CafeItem; index: number }) {
  return (
    <li
      id={`item-${item.id}`}
      className={styles.card}
      data-menu-item={item.id}
      style={{ "--i": index } as CSSProperties}
    >
      <div className={styles.cardHeading}>
        <h4 className={styles.name}>{item.name}</h4>

        {item.diet?.length ? (
          <span className={styles.dietList}>
            {item.diet.map((diet) => (
              <DietTag key={diet} diet={diet} />
            ))}
          </span>
        ) : null}
      </div>

      <p className={styles.note}>{item.note}</p>

      {item.origin ? <p className={styles.origin}>{item.origin}</p> : null}

      <div className={styles.cardFoot}>
        <Price value={item.price} suffix className={styles.price} />
        <AddToBag
          id={item.id}
          name={item.name}
          className={styles.addButton}
        />
      </div>
    </li>
  );
}

export function MenuSection({ category }: { category: CafeCategory }) {
  const ref = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<HTMLUListElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    const cards = cardsRef.current;
    if (!element || !cards) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => {
        setVisible(true);
        setCardsVisible(true);
      });
      return () => cancelAnimationFrame(frame);
    }

    const headerObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          headerObserver.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
    );

    const cardsObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCardsVisible(true);
          cardsObserver.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.04 },
    );

    headerObserver.observe(element);
    cardsObserver.observe(cards);

    return () => {
      headerObserver.disconnect();
      cardsObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={ref}
      id={category.id}
      className={styles.category}
      data-visible={visible ? "true" : "false"}
      data-cards-visible={cardsVisible ? "true" : "false"}
      aria-labelledby={`${category.id}-title`}
    >
      <header className={styles.categoryHeader}>
        <div className={styles.categoryMeta}>
          <span className={styles.categoryNumber}>{category.number}</span>
          <span className={styles.categoryKicker}>{category.kicker}</span>
          <span className={styles.categoryRule} aria-hidden="true" />
        </div>

        <div className={styles.categoryHeading}>
          <h3 id={`${category.id}-title`} className={styles.categoryTitle}>
            {category.name}
          </h3>
          <p className={styles.categoryBlurb}>{category.blurb}</p>
        </div>
      </header>

      <ul ref={cardsRef} className={styles.cards}>
        {category.items.map((item, index) => (
          <MenuItemRow key={item.id} item={item} index={index} />
        ))}
      </ul>
    </section>
  );
}
