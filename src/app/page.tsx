import Header from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { UploadCV } from "@/components/uploadcv/uploadcv";

export default function Home() {
  return (
    <div>
      <Header palette="ocean"/>
      <HeroSection palette="ocean"/>
      <UploadCV palette="ocean"/>
    </div>
  );
}
