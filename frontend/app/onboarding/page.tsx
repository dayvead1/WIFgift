"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const router = useRouter();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setSlide((value) => Math.min(2, value + 1));
      if (event.key === "ArrowLeft") setSlide((value) => Math.max(0, value - 1));
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const enterApp = () => {
    window.localStorage.setItem("wif-gift-intro-seen", "true");
    router.push("/send");
  };

  const next = () => slide === 2 ? enterApp() : setSlide(slide + 1);

  return (
    <div
      className={`intro-overlay ${slide === 2 ? "intro-overlay-light" : ""}`}
      role="dialog"
      aria-label="Welcome to WIF Gift"
      onPointerDown={(event) => event.currentTarget.setAttribute("data-start-x", String(event.clientX))}
      onPointerUp={(event) => {
        const start = Number(event.currentTarget.getAttribute("data-start-x"));
        const distance = event.clientX - start;
        if (Math.abs(distance) > 60) {
          setSlide((value) => Math.max(0, Math.min(2, value + (distance < 0 ? 1 : -1))));
        }
      }}
    >
      {slide === 0 && (
        <div className="intro-brand">
          <Image src="/assets/wif-gift-logo.png" alt="" width={34} height={34} />
          <span>WIF Gift</span>
        </div>
      )}
      <div className={`intro-progress ${slide === 2 ? "dark-progress" : ""}`}>
        <span>{[0, 1, 2].map((item) => <i className={item <= slide ? "done" : ""} key={item} />)}</span>
        <button className="skip" onClick={enterApp}>Skip</button>
      </div>

      {[0, 1, 2].map((item) => (
        <section
          key={item}
          className={`intro-slide intro-slide-${item} ${item === slide ? "active" : ""}`}
          aria-label={`${item + 1} of 3`}
        >
          {item === 0 && (
            <>
              <div className="intro-ribbon-scene" aria-hidden="true">
                <div className="intro-ribbon-horizontal">
                  WIF GIFT · MAKE SOMEONE&apos;S DAY · WIF GIFT · MAKE SOMEONE&apos;S DAY · WIF GIFT · MAKE SOMEONE&apos;S DAY ·
                </div>
                <div className="intro-ribbon-vertical">
                  WIF GIFT · MAKE SOMEONE&apos;S DAY · WIF GIFT · MAKE SOMEONE&apos;S DAY ·
                </div>
                <svg className="intro-bow" viewBox="0 0 250 270" fill="none">
                  <path d="M119 77C92 26 49 1 24 20C-4 42 13 102 53 119C79 130 106 124 126 111" fill="#F6533F" stroke="#1D1712" strokeWidth="7" strokeLinejoin="round" />
                  <path d="M131 77C158 26 201 1 226 20C254 42 237 102 197 119C171 130 144 124 124 111" fill="#F6533F" stroke="#1D1712" strokeWidth="7" strokeLinejoin="round" />
                  <path d="M106 116L56 235L104 207L126 246L128 122" fill="#F6533F" stroke="#1D1712" strokeWidth="7" strokeLinejoin="round" />
                  <path d="M144 116L194 235L146 207L124 246L122 122" fill="#F6533F" stroke="#1D1712" strokeWidth="7" strokeLinejoin="round" />
                  <rect x="91" y="91" width="68" height="58" rx="19" fill="#FF604B" stroke="#1D1712" strokeWidth="7" />
                </svg>
              </div>
              <div className="intro-content intro-content-first">
                <h1>You’re about to make someone’s day. Three quick steps and you’ll know exactly how.</h1>
              </div>
            </>
          )}
          {item === 1 && (
            <div className="intro-content intro-content-centered">
              <div className="intro-coin">
                <svg className="intro-coin-ring" viewBox="0 0 400 400" aria-hidden="true">
                  <defs><path id="coin-circle" d="M200 200m-170 0a170 170 0 1 1 340 0a170 170 0 1 1-340 0" /></defs>
                  <text fontSize="26" fontWeight="700" letterSpacing="6" fill="#14110C">
                    <textPath href="#coin-circle">SEND $WIF · SEAL IT · SHARE A LINK · SEND $WIF · SEAL IT · SHARE A LINK ·</textPath>
                  </text>
                </svg>
                <Image
                  src="/assets/wif-coin.jpg"
                  alt="WIF coin"
                  fill
                  sizes="(max-width: 640px) 136px, 174px"
                />
              </div>
              <h1>Seal it.</h1>
              <p>Fund a gift with $WIF. It waits safely on-chain until someone claims it.</p>
            </div>
          )}
          {item === 2 && (
            <div className="intro-content">
              <p className="intro-eyebrow">Then</p>
              <h1>Share it.<br />They tap.</h1>
              <div className="intro-link"><span aria-hidden="true">🔗</span> wifgift.app/g/7Kq2x9</div>
              <p>Your friend opens the link and claims with their own wallet. No account needed.</p>
            </div>
          )}
        </section>
      ))}

      <div className={`intro-actions ${slide === 0 ? "intro-actions-first" : ""}`}>
        <button
          className="button"
          onClick={() => setSlide(Math.max(0, slide - 1))}
          style={{ visibility: slide ? "visible" : "hidden" }}
        >
          Back
        </button>
        <button className="button button-primary" onClick={next}>
          {slide === 2 ? "Enter WIF Gift" : slide === 0 ? "Next →" : "Next"}
        </button>
      </div>
    </div>
  );
}
