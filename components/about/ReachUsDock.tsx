
"use client";

import { Dock, DockIcon } from "@/components/ui/dock";

const socialLinks = [
  {
    label: "Instagram",
    short: "IG",
    href: "https://www.instagram.com/robotics_club_vitc/",
  },
  {
    label: "LinkedIn",
    short: "in",
    href: "https://www.linkedin.com/company/robotics-club-vitc/posts/",
  },
  {
    label: "Find us",
    short: "⌖",
    href: "https://www.google.com/maps/search/?api=1&query=VIT+Chennai",
  },
  {
    label: "Email",
    short: "@",
    href: "mailto:contact@rcvitc.in",
  },
];

export default function ReachUsDock() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "18px",
        marginTop: "65px",
        paddingBottom: "20px",
      }}
    >
      <span
        style={{
          color: "#92999F",
          fontSize: "11px",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
        }}
      >
        FIND US ACROSS THE WEB
      </span>

      <Dock
        direction="middle"
        iconSize={48}
        iconMagnification={68}
        iconDistance={130}
        className="border border-white/15 bg-white/[0.06]"
      >
        {socialLinks.map((item) => (
          <DockIcon key={item.label}>
            <a
              href={item.href}
              target={
                item.href.startsWith("mailto:")
                  ? undefined
                  : "_blank"
              }
              rel="noopener noreferrer"
              aria-label={item.label}
              title={item.label}
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                color: "#FFFFFF",
                background: "rgba(255,255,255,0.09)",
                fontSize: "19px",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              {item.short}
            </a>
          </DockIcon>
        ))}
      </Dock>
    </div>
  );
}
