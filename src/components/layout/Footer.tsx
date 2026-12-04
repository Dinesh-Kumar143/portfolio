import { personalInfo } from "@/data/personal";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} {personalInfo.name}</span>
        <span>{personalInfo.phone} · {personalInfo.location}</span>
      </div>
    </footer>
  );
}
