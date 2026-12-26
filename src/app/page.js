import Image from "next/image";
import SchoolBanner from "./homepage/Banner";
import NoticeMarquee from "./homepage/NoticeMarquee";

export default function Home() {
  return (
    <>
      <SchoolBanner />
      <NoticeMarquee/>
    </>
  );
}
