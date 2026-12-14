import Behaviors from "@/components/Behaviors";
import HeroReveal from "@/components/HeroReveal";
import AppDemo from "@/components/sections/AppDemo";
import BeforeAfter from "@/components/sections/BeforeAfter";
import CloneIntro from "@/components/sections/CloneIntro";
import CloneStyle from "@/components/sections/CloneStyle";
import Compare from "@/components/sections/Compare";
import Connected from "@/components/sections/Connected";
import Crafts from "@/components/sections/Crafts";
import DealBar from "@/components/sections/DealBar";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import LoginDialog from "@/components/sections/LoginDialog";
import Mcp from "@/components/sections/Mcp";
import OfferDialog from "@/components/sections/OfferDialog";
import PayEmailDialog from "@/components/sections/PayEmailDialog";
import PayFailDialog from "@/components/sections/PayFailDialog";
import Pricing from "@/components/sections/Pricing";
import Skills from "@/components/sections/Skills";
import SkipLink from "@/components/sections/SkipLink";
import Tokens from "@/components/sections/Tokens";
import Ways from "@/components/sections/Ways";
import Works from "@/components/sections/Works";

export default function Home() {
  return (
    <>
      <SkipLink />
      <DealBar />
      <Header />
      <main id="main" tabIndex={-1}>
        <HeroReveal />
        <Works />
        <Skills />
        <AppDemo />
        <BeforeAfter />
        <CloneIntro />
        <CloneStyle />
        <Ways />
        <Connected />
        <Crafts />
        <Tokens />
        <Compare />
        <Pricing />
        <Mcp />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <LoginDialog />
      <OfferDialog />
      <PayFailDialog />
      <PayEmailDialog />
      <Behaviors />
    </>
  );
}
