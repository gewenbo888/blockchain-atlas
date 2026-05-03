import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Premise } from "@/components/Premise";
import { TimelineEngine } from "@/components/TimelineEngine";
import { TechMap } from "@/components/TechMap";
import { ProtocolCompare } from "@/components/ProtocolCompare";
import { ZKLayer } from "@/components/ZKLayer";
import { PsyProtocol } from "@/components/PsyProtocol";
import { EcosystemGraph } from "@/components/EcosystemGraph";
import { FutureTrajectories } from "@/components/FutureTrajectories";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <TimelineEngine />
        <TechMap />
        <ProtocolCompare />
        <ZKLayer />
        <PsyProtocol />
        <EcosystemGraph />
        <FutureTrajectories />
        <Premise />
      </main>
      <Footer />
    </>
  );
}
