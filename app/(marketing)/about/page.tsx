import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

export default function AboutPage() {
  return (
    <Section className="pt-36 min-h-screen bg-white">
      <Container>
        <div className="max-w-2xl mx-auto space-y-6">
          <h1 className="text-3xl font-extrabold text-gray-900">Empowering The Roots</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            AgriConnect stands for transparent, direct commerce hubs thresholds setup. 
            We strive to maximize zero-middleman benchmarks through verifiable direct supply buffers locks with premium technology scaling nodes.
          </p>
          <div className="border border-green-100 bg-green-50/50 p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-green-900 mb-2">Our Mission</h3>
            <p className="text-sm text-green-800">To create transparent direct supply frames across multiple regions scaling operational analytics frameworks securely setup.</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
