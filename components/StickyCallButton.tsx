interface StickyCallButtonProps {
  phone: string;
}

export default function StickyCallButton({ phone }: StickyCallButtonProps) {
  return (
    <a id="sticky-call-button" href={`tel:${phone}`}>
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
      </svg>
      <span style={{ margin: 0, padding: 0 }}>CALL US: {phone}</span>
    </a>
  );
}
