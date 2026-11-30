import { useEffect, useId } from "react";
import "./modal.css";

function Modal({
  isOpen,
  onClose,
  title,
  children,
  closeLabel = "Cerrar ventana",
  animation = "rise",
}) {
  const tituloId = useId();

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose?.();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const scrollY = window.scrollY;
    const bodyStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      width: document.body.style.width,
    };
    const rootOverflow = document.documentElement.style.overflow;
    const isMobile = window.matchMedia("(max-width: 800px)").matches;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    if (isMobile) {
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = "0";
      document.body.style.width = "100%";
    }

    return () => {
      document.documentElement.style.overflow = rootOverflow;
      Object.assign(document.body.style, bodyStyles);
      if (isMobile) window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) onClose?.();
  }

  return (
    <div className="modal__fondo" onMouseDown={handleBackdropClick}>
      <section
        className={`modal modal--${animation}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? tituloId : undefined}
        aria-label={title ? undefined : "Ventana modal"}
      >
        <button
          className="modal__cerrar"
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        {title && (
          <h2 className="modal__titulo" id={tituloId}>
            {title}
          </h2>
        )}
        <div className="modal__contenido">{children}</div>
      </section>
    </div>
  );
}

export default Modal;
