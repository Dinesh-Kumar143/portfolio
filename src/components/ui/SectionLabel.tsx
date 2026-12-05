interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return <div className={`sec-eyebrow ${className}`}>{children}</div>;
}
