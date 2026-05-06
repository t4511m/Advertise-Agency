'use client';

export function WAButton() {
  return (
    <a
      className="wa-btn"
      href="https://wa.me/6281234567890"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
    >
      <span aria-hidden="true">💬</span>
    </a>
  );
}
