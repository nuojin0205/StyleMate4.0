import type { ReactNode } from "react";
import type { TabId } from "../types";

const tabs: { id: TabId; label: string; icon: ReactNode }[] = [
  {
    id: "daily",
    label: "Daily",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.94 4.94l1.41 1.41M17.65 17.65l1.41 1.41M2 12h2M20 12h2M4.94 19.06l1.41-1.41M17.65 6.34l1.41-1.41" />
      </svg>
    ),
  },
  {
    id: "wardrobe",
    label: "Wardrobe",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8l3-4h6l3 4v14H6V8zM9 4l-1 4M15 4l1 4" />
      </svg>
    ),
  },
  {
    id: "inspiration",
    label: "Inspiration",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.4 5.4a4.3 4.3 0 00-6.1 0L12 7.6l-2.3-2.2a4.3 4.3 0 10-6.1 6.1L12 20.2l8.4-8.4a4.3 4.3 0 000-6.1z" />
      </svg>
    ),
  },
];

type Props = {
  active: TabId;
  onChange: (t: TabId) => void;
};

export function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="bottom-nav" aria-label="主导航">
      {tabs.map((t) => {
        const isOn = active === t.id;
        return (
          <button
            key={t.id}
            type="button"
            className={`bottom-nav__tab ${isOn ? "bottom-nav__tab--active" : ""}`}
            onClick={() => onChange(t.id)}
            aria-current={isOn ? "page" : undefined}
          >
            <span className="bottom-nav__icon" aria-hidden>
              {t.icon}
            </span>
            <span className="bottom-nav__label">{t.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
