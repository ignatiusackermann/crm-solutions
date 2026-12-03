"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { shareName } from "@/lib/page-bands";

// "Share this … page with a friend". Plain links, no trackers. Email opens the
// visitor's own mail program. On phones, Share opens the phone's own share sheet.
const noop = () => () => {};
const canShare = () =>
  typeof navigator.share === "function" && window.matchMedia("(pointer: coarse)").matches;

function heading(path: string, name: string) {
  if (path === "/") return "Share CRM Solutions with a friend";
  if (path === "/ignatius-ackermann") return "Share Ignatius’s story with a friend";
  if (path.startsWith("/insights/")) return "Share this answer with a friend";
  return `Share this ${name} page with a friend`;
}

export function ShareBand() {
  const path = usePathname() || "/";
  const native = useSyncExternalStore(noop, canShare, () => false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const name = shareName(path);
  if (!name) return null;

  const title = path === "/" ? "CRM Solutions: websites with a built-in CRM" : `${name} | CRM Solutions`;
  const line = "I thought this might be useful for you:";
  const u = (via: string) =>
    `https://www.crmsolutions.app${path}?utm_source=${via}&utm_medium=share`;

  const links = [
    { id: "whatsapp", label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${line} ${title}
${u("whatsapp")}`)}`, icon: <WhatsAppIcon /> },
    { id: "email", label: "Email", href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Hi,

${line}

${title}
${u("email")}
`)}`, icon: <MailIcon /> },
    { id: "linkedin", label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(u("linkedin"))}`, icon: <LinkedInIcon /> },
    { id: "facebook", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u("facebook"))}`, icon: <FacebookIcon /> },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(u("copy"));
      setCopied(true);
    } catch {
      window.prompt("Copy this link:", u("copy"));
    }
  }

  async function shareNative() {
    try {
      await navigator.share({ title, text: line, url: u("phone") });
    } catch {
      /* closed the share sheet */
    }
  }

  return (
    <section className="share-band" aria-labelledby="share-band-h">
      <div className="section-shell">
        <div className="share-band-inner">
          <div>
            <p className="eyebrow eyebrow-light">Pass it on</p>
            <h2 id="share-band-h">{heading(path, name)}</h2>
            <p>Know a business owner who needs this? One tap, and the link brings them straight here.</p>
          </div>
          <div className="share-band-actions">
            {native ? (
              <button type="button" className="share-btn share-btn-main" onClick={shareNative}>
                <ShareIcon /> Share
              </button>
            ) : null}
            {links.map((l) => (
              <a
                key={l.id}
                className={`share-btn${l.id === "whatsapp" && !native ? " share-btn-main" : ""}`}
                href={l.href}
                target={l.id === "email" ? undefined : "_blank"}
                rel="noopener noreferrer nofollow"
              >
                {l.icon} {l.label}
              </a>
            ))}
            <button type="button" className="share-btn" onClick={copy}>
              <LinkIcon /> {copied ? "Link copied ✓" : "Copy link"}
            </button>
            <span className="sr-only" aria-live="polite">{copied ? "Link copied" : ""}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const svg = { "aria-hidden": true, width: 20, height: 20, viewBox: "0 0 24 24" } as const;

function WhatsAppIcon() {
  return (
    <svg {...svg} fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.9.92-3-.2-.31a8.2 8.2 0 1 1 6.83 3.74Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.07-.25-.13-1.04-.39-1.98-1.23-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3c-.22.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.17 1.73 2.64 4.2 3.7.58.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.17-.47-.29Z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg {...svg} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg {...svg} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg {...svg} fill="currentColor">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
    </svg>
  );
}
function LinkIcon() {
  return (
    <svg {...svg} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}
function ShareIcon() {
  return (
    <svg {...svg} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  );
}
