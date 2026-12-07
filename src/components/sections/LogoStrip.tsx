
import React from "react";

// Optimized client logo assets.
// Original files remain available in the public directory.
const LOGOS = [
  {
    file: "tag.png",
    name: "TAG",
    height: 32,
  },
  {
    file: "custom-teamwear.png",
    name: "Custom Teamwear",
    height: 40,
  },
  {
    file: "minibe.png",
    name: "Minibé Indiranagar",
    height: 30,
  },
  {
    file: "bluewaters.svg",
    name: "Bluewater Adventure Sports",
    height: 44,
  },
  {
    file: "shree-krishna-gaana-nilaya.png",
    name: "Shree Krishna Gaana Nilaya",
    height: 52,
  },
];

const BASE_PATH = "/meta-growth/assets/clients/";

function Track({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="logo-marquee-track"
      aria-hidden={hidden || undefined}
    >
      {LOGOS.map((logo, i) => (
          <li
            key={i}
            aria-hidden={
              i >= LOGOS.length || undefined
            }
          >
            <img
              src={`${BASE_PATH}${logo.file}`}
              alt={
                hidden || i >= LOGOS.length
                  ? ""
                  : logo.name
              }
              style={{
                height: logo.height,
                width: "auto",
              }}
              loading="lazy"
              decoding="async"
            />
          </li>
        ))}
    </ul>
  );
}

export default function LogoStrip() {
  return (
    <section className="py-10 sm:py-12 bg-white border-y border-[#DCE3EE]/60 relative z-10 w-full overflow-hidden">
      <p className="mb-6 px-6 text-xs uppercase font-semibold text-[#596B82] tracking-widest text-center">
        Brands our group has delivered for
      </p>

      <div className="logo-marquee">
        <Track />
      </div>
    </section>
  );
}
