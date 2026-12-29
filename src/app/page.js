import HeroBanner from "@/components/HeroBanner/HeroBanner";
import CategoryStrip from "@/components/CategoryStrip/CategoryStrip";
import ProductCarousel from "@/components/ProductCarousel/ProductCarousel";
import SplitPromo from "@/components/SplitPromo/SplitPromo";
import StoryBanner from "@/components/StoryBanner/StoryBanner";
import FeatureStrip from "@/components/FeatureStrip/FeatureStrip";
import {
  PRIMARY_HERO,
  SECONDARY_HERO,
  STORY_BANNER,
  CATEGORY_ITEMS,
  TRENDING_PRODUCTS,
  BESTSELLER_PRODUCTS,
  SPLIT_PROMOS_GENDER,
  FEATURES,
} from "@/data/homeData";

export default function Home() {
  return (
    <>
      <HeroBanner {...PRIMARY_HERO} />

      <CategoryStrip title="SHOP BY CATEGORY" items={CATEGORY_ITEMS} />

      <ProductCarousel
        id="trending"
        title="TRENDING NOW"
        products={TRENDING_PRODUCTS}
      />

      <HeroBanner {...SECONDARY_HERO} />

      <SplitPromo items={SPLIT_PROMOS_GENDER} />

      <StoryBanner {...STORY_BANNER} />

      <ProductCarousel
        id="bestsellers"
        title="BESTSELLERS"
        products={BESTSELLER_PRODUCTS}
      />

      <FeatureStrip items={FEATURES} />
    </>
  );
}
