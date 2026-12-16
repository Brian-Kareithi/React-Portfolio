"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import portrait from "@/public/kareithi.jpg";
import { HeroDeck } from "@/components/home/HeroDeck";
import { HeroName } from "@/components/home/HeroName";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { email, github, linkedin } from "@/data/socials";
import { externalLinkProps } from "@/lib/links";
import { siteConfig } from "@/lib/site";
import { FINE_POINTER_WITH_MOTION, matches } from "@/lib/media";

const socials = [github, linkedin, email];

/** What Brian covers, each keyed to one palette colour; the reel's scene bar reuses the same keys. */
const disciplines = [
  { label: "Web", tone: "berry" },
  { label: "Mobile", tone: "violet" },
  { label: "Infrastructure", tone: "taupe" },
  { label: "Security", tone: "black" },
] as const;

const LENS_MARGIN = 40;

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

/** Feeds pointer position to CSS: --px/--py for the card parallax, --lx/--ly for the name lens. */
function usePointerParallax(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el || !matches(FINE_POINTER_WITH_MOTION)) return;
    const lens = el.querySelector<HTMLElement>(".hh-name-wrap");
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5));
        el.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5));
        el.style.setProperty("--ox", `${e.clientX - r.left}px`);
        el.style.setProperty("--oy", `${e.clientY - r.top}px`);
        if (!lens) return;
        const b = lens.getBoundingClientRect();
        // The hero card is CSS-zoomed; convert viewport px back into the lens's own px.
        const k = b.width ? lens.offsetWidth / b.width : 1;
        lens.style.setProperty("--lx", `${(e.clientX - b.left) * k}px`);
        lens.style.setProperty("--ly", `${(e.clientY - b.top) * k}px`);
        const inside =
          e.clientX >= b.left - LENS_MARGIN && e.clientX <= b.right + LENS_MARGIN && e.clientY >= b.top - LENS_MARGIN && e.clientY <= b.bottom + LENS_MARGIN;
        lens.dataset.on = inside ? "true" : "false";
      });
    };
    const onLeave = () => {
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
      if (lens) lens.dataset.on = "false";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [root]);
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  usePointerParallax(root);

  return (
    <section ref={root} id="home" aria-labelledby="hero-name" className="hh">
      <div className="q-wrap hh-grid">
        <div className="hh-copy">
          <div className="hh-top">
            <div className="hero-avatar">
              <Image
                src={portrait}
                placeholder="blur"
                alt="Portrait of Brian Kareithi, full-stack developer based in Nairobi, Kenya"
                fill
                sizes="52px"
                priority
                className="object-cover object-center"
              />
            </div>
            <Eyebrow style={{ flex: 1 }}>
              <span>
                <span className="hero-welcome">Welcome back. </span>
                Nairobi, Kenya <b>·</b> Full-stack developer
              </span>
            </Eyebrow>
            {siteConfig.availability.open && (
              <Link href="/contact" className="hh-avail">
                <span className="live-dot" aria-hidden="true" />
                {siteConfig.availability.label}
              </Link>
            )}
          </div>

          <div className="hh-name-wrap" data-on="false">
            <HeroName />
            <HeroName lens />
          </div>

          <ul className="hh-disciplines hh-rise" style={delay("0.85s")} aria-label="Disciplines">
            {disciplines.map(({ label, tone }) => (
              <li key={label} data-tone={tone}>
                {label}
              </li>
            ))}
          </ul>

          <p className="q-lede hh-lede hh-rise" style={delay("0.95s")}>
            I build the product, then stick around for <em>the infrastructure underneath it</em>. Security isn&apos;t an afterthought here — it&apos;s where I started.
          </p>

          <div className="hh-actions hh-rise" style={delay("1.1s")}>
            <Link href="/projects" className="q-btn" data-solid>
              Selected work
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/resume" className="q-btn hh-btn-ghost">
              <FileText aria-hidden="true" />
              Résumé
            </Link>
            <span className="hh-socials">
              {socials.map(({ href, icon: Icon, label }) => (
                <a key={label} href={href} {...externalLinkProps(href)} aria-label={label} title={label} className="hero-social">
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </span>
          </div>

          <dl className="hh-meta hh-rise" style={delay("1.25s")}>
            <div>
              <dt>Now</dt>
              <dd>School systems at Steadfast Academy</dd>
            </div>
            <div>
              <dt>Works</dt>
              <dd>Remote · UTC+3</dd>
            </div>
          </dl>
        </div>

        <HeroDeck />
      </div>
    </section>
  );
}
