import type { Metadata } from "next";
import { SEO_DESCRIPTIONS } from "@/lib/seo";
import "@/styles/cf-bolt-weight-calculator.css";
import { CfNav } from "@/components/CfNav";
import { CfFooter } from "@/components/CfFooter";
import { BoltWeightCalculator } from "@/components/BoltWeightCalculator";

export const metadata: Metadata = {
  alternates: { canonical: "/bolt-weight-calculator" },
  title: "Bolt Weight Calculator",
  description: SEO_DESCRIPTIONS["/bolt-weight-calculator"],
};

export default function BoltWeightCalculatorPage() {
  return (
    <div className="bwc-page">
      <CfNav />

      <header className="bwc-hero">
        <div className="bwc-hero-eyebrow">Bolt Weight Calculator</div>
        <h1>
          Estimate fastener weight in <i>seconds</i>.
        </h1>
        <p>
          Pick a type, size, and material. We&apos;ll calculate per-piece and lot weight for{" "}
          <strong>shipping, freight class, and quoting</strong> — across 25+ materials, imperial or
          metric.
        </p>
      </header>

      <main className="bwc-main">
        <BoltWeightCalculator />
      </main>

      <CfFooter />
    </div>
  );
}
