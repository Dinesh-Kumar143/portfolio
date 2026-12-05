import Link from "next/link";

interface MobileDrawerProps {
  links: { label: string; href: string }[];
  open: boolean;
  onClose: () => void;
  onToggleTheme?: () => void;
  isDark?: boolean;
}

export default function MobileDrawer({ links, open, onClose, onToggleTheme, isDark }: MobileDrawerProps) {
  return (
    <div
      className={`md:hidden fixed inset-0 top-[68px] z-40 flex flex-col px-6 py-10 gap-1 transition-all duration-300 ${
        open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
    >
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onClose}
          className="font-serif py-3.5"
          style={{ fontSize: 28, fontWeight: 600, color: "var(--ink)", borderBottom: "1px solid var(--border)" }}
        >
          {link.label}
        </Link>
      ))}
      {onToggleTheme && (
        <button
          onClick={onToggleTheme}
          className="theme-toggle mt-6"
          style={{ width: "auto", borderRadius: 999, padding: "10px 18px" }}
        >
          {isDark ? "☀ Light mode" : "◐ Dark mode"}
        </button>
      )}
    </div>
  );
}
