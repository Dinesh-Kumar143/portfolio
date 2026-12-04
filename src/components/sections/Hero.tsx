"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import { personalInfo } from "@/data/personal";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const orbs = hero.querySelectorAll<HTMLElement>(".orb");

    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      orbs.forEach((orb, i) => {
        const depth = (i + 1) * 18;
        orb.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
      });
    };
    const onLeave = () =>
      orbs.forEach((orb) => (orb.style.transform = "translate3d(0,0,0)"));

    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);
    return () => {
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // Change "flip" to true if you'd rather have the photo on the LEFT side.
  const flip = false;
  const [firstName, lastName] = personalInfo.name.split(" ");

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="mesh" aria-hidden="true">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
      </div>

      <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
        <div className={`hero-inner ${flip ? "flip" : ""}`}>
          <div className="hero-text">
            <div className="eyebrow">
              <span className="status-dot" />
              {personalInfo.availableFrom} for work · {personalInfo.location}
            </div>

            <p className="hero-name">
              <span className="highlight">
                {firstName} {lastName}
              </span>
            </p>

            <h1>
              <em>Full-stack engineer</em>
              <br />
              {personalInfo.tagline}
            </h1>

            <p className="lede">{personalInfo.bio}</p>

            <div className="hero-actions">
              <Button href="#projects" variant="primary">
                View my work
              </Button>
              <Button href={personalInfo.CVPath} variant="ghost">
                Download resume
              </Button>
              <Button href="#contact" variant="ghost">
                Contact me
              </Button>
            </div>
          </div>

          <div className="hero-photo">
            {personalInfo.imageSrc ? (
              <Image
                src={personalInfo.imageSrc}
                alt={personalInfo.name}
                fill
                sizes="340px"
                priority
              />
            ) : (
              <span className="fallback">{personalInfo.initials}</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
