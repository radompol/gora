import Image from "next/image";
import Link from "next/link";
import { PropsWithChildren } from "react";

import goraLogo from "@/assets/logo/Gora Logo Update Transparent.png";

export function BrandLogo(props: { compact?: boolean }) {
  return (
    <div className="brand-lockup" data-compact={props.compact ? "true" : "false"}>
      <Image src={goraLogo} alt="GORA" priority={props.compact} className="brand-logo-image" />
      {!props.compact ? <span className="brand-caption">Rural routes made easier to choose.</span> : null}
    </div>
  );
}

export function SectionHeading(props: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="stack">
      {props.eyebrow ? <span className="eyebrow">{props.eyebrow}</span> : null}
      <div>
        <h2 className="section-heading-title" style={{ margin: 0 }}>{props.title}</h2>
        {props.description ? <p className="muted" style={{ marginBottom: 0 }}>{props.description}</p> : null}
      </div>
    </div>
  );
}

export function AppCard(props: PropsWithChildren<{ title: string; summary?: string; href?: string; imageUrl?: string; tags?: string[] }>) {
  const content = (
    <article className="surface-card stack">
      {props.imageUrl ? (
        <div style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden", borderRadius: "1rem" }}>
          <Image src={props.imageUrl} alt={props.title} fill style={{ objectFit: "cover" }} />
        </div>
      ) : null}
      <div className="stack" style={{ gap: "0.65rem" }}>
        <h3 style={{ margin: 0 }}>{props.title}</h3>
        {props.summary ? <p className="muted" style={{ margin: 0 }}>{props.summary}</p> : null}
        {props.tags?.length ? <div className="tag-list">{props.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div> : null}
      </div>
      {props.children}
    </article>
  );

  return props.href ? <Link href={props.href}>{content}</Link> : content;
}

export function HeroPanel(props: PropsWithChildren<{ title: string; description: string; eyebrow: string }>) {
  return (
    <section className="section">
      <div className="container">
        <div className="hero-card">
          <BrandLogo />
          <span className="eyebrow">{props.eyebrow}</span>
          <h1 className="display-title">{props.title}</h1>
          <p className="muted" style={{ maxWidth: 720 }}>{props.description}</p>
          {props.children}
        </div>
      </div>
    </section>
  );
}

export function StatusLine(props: { label: string }) {
  return <span className="status-pill">{props.label}</span>;
}
