"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { menuCategories, menuItemIndex } from "@/lib/elvar/menu";
import { formatNumber, formatPrice, pick } from "@/lib/elvar/format";
import { useLanguage } from "./language-provider";
import { SectionHead } from "./section-head";
import { AddToBag } from "./add-to-bag";

export function MenuCategories() {
  const { lang, copy } = useLanguage();

  return (
    <section
      id="menu"
      className="elvar-section elvar-menu"
      aria-labelledby="elvar-menu-title"
    >
      <div className="elvar-container">
        <SectionHead
          eyebrow={copy.categories.eyebrow}
          title={copy.categories.title}
          intro={copy.categories.intro}
          id="elvar-menu-title"
        />

        <Accordion
          className="elvar-accordion"
          defaultValue={["steak"]}
          multiple={false}
        >
          {menuCategories.map((category) => {
            const items = category.itemIds
              .map((id) => menuItemIndex.get(id))
              .filter((item) => item !== undefined);
            const countLabel = `${formatNumber(items.length, lang)} ${
              items.length === 1 && lang === "en"
                ? copy.categories.item
                : copy.categories.items
            }`;

            return (
              <AccordionItem
                key={category.id}
                value={category.id}
                className="elvar-accordion-item"
              >
                <AccordionTrigger className="elvar-acc-trigger">
                  <span className="elvar-acc-main">
                    <span className="elvar-acc-title">
                      {pick(category.name, lang)}
                    </span>
                    <span className="elvar-acc-note">
                      {pick(category.note, lang)}
                    </span>
                  </span>

                  <span className="elvar-acc-thumb" aria-hidden="true">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      quality={76}
                      sizes="76px"
                    />
                  </span>

                  <span className="elvar-acc-count">{countLabel}</span>

                  <span className="elvar-acc-toggle" aria-hidden="true">
                    <Plus className="size-4" />
                  </span>
                </AccordionTrigger>

                <AccordionContent className="elvar-acc-panel">
                  <div className="elvar-acc-grid">
                    {items.map((item) => (
                      <div key={item.id} className="elvar-acc-dish">
                        <p className="elvar-acc-dish__name">
                          {pick(item.name, lang)}
                        </p>
                        <p className="elvar-acc-dish__desc">
                          {pick(item.description, lang)}
                        </p>
                        <span className="elvar-price elvar-acc-dish__price">
                          {formatPrice(item.price, lang)}
                        </span>
                        <div className="elvar-acc-dish__action">
                          <AddToBag
                            id={item.id}
                            label={copy.categories.add}
                            addedLabel={copy.categories.added}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}
