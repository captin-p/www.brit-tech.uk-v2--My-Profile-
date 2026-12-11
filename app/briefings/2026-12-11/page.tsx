import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { siteName, siteUrl } from "@/lib/seo";

const path = "/briefings/2026-12-11";
const title = "Daily Tech Briefing — 11 December 2026";
const description = "Five developments from the past 24 hours across cybersecurity, AI and infrastructure, with practical guidance for network engineers, systems administrators and SaaS builders.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  keywords: ["cybersecurity", "Fortinet CVE-2026-147577", "Microsoft IIS CVE-2026-105519", "AI agents", "Gemini transcription", "HashiCorp Terraform", "IT infrastructure"],
  openGraph: { title, description, url: `${siteUrl}${path}`, siteName, type: "article", publishedTime: "2026-12-11T08:05:00+01:00", authors: ["Bright Konadu"], images: [{ url: "/images/briefings/2026-12-11/fortinet.svg", alt: "Original illustration of network management security controls" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/briefings/2026-12-11/fortinet.svg"] },
};

const stories = [
  {
    category: "Cybersecurity",
    headline: "Fortinet confirms active exploitation of a critical FortiManager and FortiAnalyzer authentication bypass",
    summary: "Fortinet disclosed CVE-2026-147577, a CVSS 9.6 improper-authentication flaw that can let an unauthenticated remote attacker execute commands through crafted HTTP or HTTPS requests. Fortinet says it has observed exploitation in the wild. Affected versions include selected 7.6 and 8.0 releases of FortiManager and FortiAnalyzer, including cloud variants; consult the vendor advisory for the exact build matrix and fixed versions.",
    why: "These management and analytics systems sit close to the network control plane. Identify exposed management interfaces, compare exact builds with Fortinet's advisory, apply the vendor fixes, restrict administration to trusted management networks and review logs for unauthorised administrative activity. Treat this as an incident-priority patch, not routine maintenance.",
    image: "/images/briefings/2026-12-11/fortinet.svg",
    alt: "Original illustration of a protected network management console with a blocked unauthorised request.",
    source: "Canadian Centre for Cyber Security advisory AV26-1256, 10 December 2026",
    url: "https://www.cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256"
  },
  {
    category: "Cybersecurity",
    headline: "Microsoft ships an emergency IIS update for a second actively exploited web-server flaw",
    summary: "On 10 December, Microsoft released an out-of-band update for CVE-2026-105519. The critical flaw can let an unauthenticated attacker bypass application access restrictions; depending on configuration, impact can include information exposure, denial of service or remote code execution. Microsoft confirms active exploitation and recommends prioritising internet-facing and business-critical IIS servers.",
    why: "Inventory IIS hosts separately from ordinary Windows endpoints, deploy the applicable Windows update and complete required restarts. If compromise is suspected, investigate ASP.NET machine-key exposure: Microsoft warns attackers may reuse stolen keys after patching. Rotate affected keys carefully, but do not treat rotation as a substitute for containment and remediation.",
    image: "/images/briefings/2026-12-11/iis.svg",
    alt: "Original illustration of an IIS web server receiving an emergency security patch behind a web application firewall.",
    source: "Microsoft Security Response Center, 10 December 2026",
    url: "https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519"
  },
  {
    category: "IT Infrastructure",
    headline: "HashiCorp suspends HCP Terraform after confirming unauthorised access",
    summary: "HashiCorp confirmed unauthorised access within the hosted HCP Terraform environment and suspended the service while investigating. The company says self-managed and on-premises Vault, Terraform, Packer, Boundary, Consul and Nomad are outside the affected environment, and it had not identified evidence that published product releases were compromised. Customers should follow the live incident bulletin for scope and restoration updates.",
    why: "This is a reminder that hosted infrastructure control planes are high-value assets. If you use HCP Terraform, review organisation activity, protect state access and follow HashiCorp's instructions. Across your own CI/CD, pin providers and modules, minimise runner permissions, protect state files and keep a documented recovery path if a deployment control plane is unavailable.",
    image: "/images/briefings/2026-12-11/terraform.svg",
    alt: "Original illustration of an infrastructure-as-code pipeline paused while a cloud control plane is investigated.",
    source: "HashiCorp security bulletin HCSEC-2026-64, updated 9 December 2026",
    url: "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844"
  },
  {
    category: "Artificial Intelligence",
    headline: "Google releases Gemini Transcribe models for live calls and long recordings",
    summary: "Google announced Gemini Transcribe Live 1 for real-time streaming, including telephony audio, and Gemini Transcribe 1 for batch recordings up to eight hours. The models support custom vocabulary and are available to developers through Google AI Studio and the Gemini API. These are vendor-reported capabilities; test accuracy and latency with your own audio before choosing a production service.",
    why: "This could support voice-enabled help desks, meeting notes and customer-service workflows in SaaS products. Evaluate French and English recognition, accents, noisy calls, personal-data handling, regional processing, per-minute costs and fallback behavior. Treat transcripts as sensitive customer data and obtain appropriate consent before recording or processing calls.",
    image: "/images/briefings/2026-12-11/transcribe.svg",
    alt: "Original illustration showing live phone audio converted into a timestamped transcript with speaker labels.",
    source: "Google, 10 December 2026",
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/"
  },
  {
    category: "Artificial Intelligence",
    headline: "Anthropic raises its AI misalignment risk assessment and says automated AI R&D risk is now uncertain",
    summary: "On 10 December, Anthropic updated its August risk report. It raised its assessment of catastrophic risk from model misalignment from very low to low, explaining that its newer internal model is substantially more capable and harder to assess confidently. It also changed its assessment of risk from automated AI research and development from low to uncertain. Anthropic says it has not fully automated AI R&D, but has seen models produce some production-usable improvements end to end. It described additional model-weight security measures and a delay to its next frontier pretraining run while safeguards are improved.",
    why: "This is a concrete reminder that model capability, weight security and agent autonomy create operational risks—not just model-quality questions. For SaaS builders, keep AI workloads isolated from production credentials, give agents narrow identities, assess model changes before enabling new tools and require human approval for consequential actions. Anthropic's own assessment also shows why independent evaluations and transparent risk reporting matter.",
    image: "/images/briefings/2026-12-11/agent-monitor.svg",
    alt: "Original illustration of an AI agent passing through a safety monitor that is re-tested after a model upgrade.",
    source: "Anthropic risk report update, 10 December 2026",
    url: "https://www.anthropic.com/news/risk-report-updates"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: title,
  description,
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: `${siteUrl}${path}`,
  author: { "@type": "Person", name: "Bright Konadu", url: `${siteUrl}/profile` },
  publisher: { "@type": "Organization", name: siteName, url: siteUrl },
  image: stories.map((story) => `${siteUrl}${story.image}`)
};

export default function DailyBriefingPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 md:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <Link href="/briefings" className="text-sm text-muted-foreground hover:underline">← All Tech Briefings</Link>
      <header className="mt-8 max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">11 December 2026</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">{description}</p>
        <p className="mt-4 text-sm text-muted-foreground">Reporting window: 10 December 2026, 08:05 to 11 December 2026, 08:05 CET. Stories are dated individually at source.</p>
      </header>
      <article className="mt-14 space-y-14">
        {stories.map((story, index) => (
          <section key={story.headline} className="overflow-hidden rounded-3xl border bg-card">
            <Image src={story.image} alt={story.alt} width={1200} height={675} className="aspect-[16/9] w-full border-b object-cover" priority={index === 0} />
            <div className="p-6 md:p-9">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">{story.category}</span>
                <span className="text-muted-foreground">Story {index + 1} of 5</span>
              </div>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight md:text-3xl">{story.headline}</h2>
              <p className="mt-4 text-base leading-8 text-muted-foreground">{story.summary}</p>
              <div className="mt-6 rounded-2xl border bg-background p-5">
                <h3 className="font-semibold">Why it matters to you</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{story.why}</p>
              </div>
              <a href={story.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex text-sm font-semibold text-primary hover:underline">Read the source: {story.source} ↗</a>
              <p className="mt-2 text-xs text-muted-foreground">Illustration: Brit Tech original SVG artwork.</p>
            </div>
          </section>
        ))}
      </article>
      <aside className="mt-14 rounded-3xl border border-primary/25 bg-primary/5 p-7 md:p-9">
        <h2 className="text-xl font-semibold">Today's takeaway</h2>
        <p className="mt-3 leading-8 text-muted-foreground">Patch exposed management and IIS systems first; verify hosted infrastructure control-plane status before changing deployments; and test AI safeguards whenever models, tools or permissions change. For voice-enabled SaaS, validate transcription quality, privacy and cost with real workloads before production rollout.</p>
      </aside>
    </main>
  );
}
