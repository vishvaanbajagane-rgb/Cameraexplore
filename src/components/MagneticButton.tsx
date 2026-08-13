import { useRef, PropsWithChildren, MouseEvent } from "react";

interface MagneticButtonProps {
  className?: string;
  onClick?: () => void;
  strength?: number;
}

/** Wraps a button/link so it subtly pulls toward the cursor on hover. */
export function MagneticButton({
  className = "",
  onClick,
  strength = 18,
  children,
}: PropsWithChildren<MagneticButtonProps>) {
  const ref = useRef<HTMLButtonElement>(null);

  const onMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate(${(x / rect.width) * strength}px, ${(y / rect.height) * strength}px)`;
  };

  const onMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
  };

  return (
    <button
      ref={ref}
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </button>
  );
}
