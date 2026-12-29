import Image from "next/image";
import SchoolBanner from "./homepage/Banner";
import NoticeMarquee from "./homepage/NoticeMarquee";
import StatisticsSection from "./homepage/StatisticsSection";
import WhyChooseSection from "./homepage/WhyChooseSection";
import FeaturedCoursesSection from "./homepage/FeaturedCoursesSection";

export default function Home() {
  return (
    <>
      <SchoolBanner />
      <NoticeMarquee />
      <StatisticsSection />
      <WhyChooseSection />
      <FeaturedCoursesSection />
    </>
  );
}
