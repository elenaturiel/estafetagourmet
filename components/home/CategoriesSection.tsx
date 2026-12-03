import { CategoryCard } from "@/components/cards/CategoryCard";
import { ArrowLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { getCategories } from "@/lib/catalog";
import { getT } from "@/lib/i18n/server";
import { TIENDA_ONLINE } from "@/data/tienda-online";
import { ChristmasShopBanner } from "@/components/shop/ChristmasShopBanner";
import { OnlineShopBanner } from "@/components/shop/OnlineShopBanner";

/**
 * Todas las categorías: en móvil, filas de tres; en escritorio, filas de 8
 * (la última, centrada).
 */
export async function CategoriesSection() {
  const [categories, t] = await Promise.all([getCategories(), getT()]);
  return (
    <Section aria-labelledby="categorias-title">
      <SectionHeader
        id="categorias-title"
        eyebrow={t.home.categories.eyebrow}
        title={t.home.categories.title}
        action={<ArrowLink href={TIENDA_ONLINE}>{t.home.categories.link}</ArrowLink>}
      />
      <ul
        data-reveal-stagger
        className="flex flex-wrap justify-center gap-x-3 gap-y-5 lg:gap-x-5 lg:gap-y-8"
      >
        {categories.map((c) => (
          <li
            key={c.slug}
            className="w-[calc((100%-1.5rem)/3)] sm:w-[calc((100%-2.25rem)/4)] lg:w-[calc((100%-8.75rem)/8)]"
          >
            <CategoryCard category={c} size="sm" />
          </li>
        ))}
      </ul>
      <ChristmasShopBanner className="mt-8 lg:mt-12" />
      <OnlineShopBanner className="mt-4 lg:mt-5" />
    </Section>
  );
}
