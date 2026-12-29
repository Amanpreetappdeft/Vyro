import HeroBanner from "@/components/HeroBanner/HeroBanner";
import HeroSlider from "@/components/HeroSlider/HeroSlider";
import CategoryStrip from "@/components/CategoryStrip/CategoryStrip";
import ProductCarousel from "@/components/ProductCarousel/ProductCarousel";
import StackedShowcase from "@/components/StackedShowcase/StackedShowcase";
import SplitPromo from "@/components/SplitPromo/SplitPromo";
import StoryBanner from "@/components/StoryBanner/StoryBanner";
import FeatureStrip from "@/components/FeatureStrip/FeatureStrip";
import VelocityMarquee from "@/components/Motion/VelocityMarquee";
import ScrollReveal from "@/components/Motion/ScrollReveal";
import ParallaxReveal from "@/components/Motion/ParallaxReveal";
import EditorialFooterBanner from "@/components/EditorialFooterBanner/EditorialFooterBanner";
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
      <HeroSlider />

      <VelocityMarquee />

      <ScrollReveal variant="zoom">
        <CategoryStrip title="SHOP BY CATEGORY" items={CATEGORY_ITEMS} />
      </ScrollReveal>

      <StackedShowcase
        id="trending"
        title="TRENDING NOW"
        products={TRENDING_PRODUCTS}
      />

      <ParallaxReveal>
        <HeroBanner {...SECONDARY_HERO} />
      </ParallaxReveal>

      <SplitPromo items={SPLIT_PROMOS_GENDER} />

      <ScrollReveal variant="flip">
        <StoryBanner {...STORY_BANNER} />
      </ScrollReveal>

      <ScrollReveal variant="slide-right">
        <ProductCarousel
          id="bestsellers"
          title="BESTSELLERS"
          products={BESTSELLER_PRODUCTS}
        />
      </ScrollReveal>

      <ScrollReveal variant="zoom">
        <FeatureStrip items={FEATURES} />
      </ScrollReveal>

      <EditorialFooterBanner />
    </>
  );
}
