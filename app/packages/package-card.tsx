import Link from "next/link";
import type { Package } from "./packages";

export function PackageCard({ item }: { item: Package }) {
  return (
    <article className="vrc-proof-card">
      <div className="vrc-browser" aria-hidden="true">
        <div className="vrc-browser-bar"><i /><i /><i /><span>{item.name}</span></div>
        <div className="vrc-browser-window">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.screenshot} alt="" />
        </div>
      </div>
      <div className="vrc-proof-copy">
        <div className="vrc-proof-topline"><span>{item.audience}</span><span>Package</span></div>
        <h3>{item.name}</h3>
        <p>{item.statement}</p>
        <ul className="pkg-list">{item.includes.map((x) => <li key={x}>{x}</li>)}</ul>
        <div className="vrc-proof-links">
          {item.href.startsWith("http") ? (
            <a className="text-link" href={item.href} target="_blank" rel="noreferrer">
              {item.linkLabel} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <Link className="text-link" href={item.href}>
              {item.linkLabel} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
