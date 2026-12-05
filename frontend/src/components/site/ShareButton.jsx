import { useEffect, useRef, useState } from "react";

const SHARE_URL = "https://vacanza-al-mare-gp8u.netlify.app";
const SHARE_TEXT = "Guarda questa casa a Costa Rei: Villa Birds";

// Telefono/tablet: schermo touch o user agent mobile, e Web Share API disponibile.
const canNativeShare = () => {
  if (typeof navigator === "undefined" || typeof navigator.share !== "function") return false;
  const coarse = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
  const mobileUA = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
  return coarse || mobileUA;
};

const copyText = async (text) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
    /* fallback sotto */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch (_) {
    return false;
  }
};

export const ShareButton = () => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleClick = async () => {
    if (canNativeShare()) {
      try {
        await navigator.share({ title: "Villa Birds", text: SHARE_TEXT, url: SHARE_URL });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return; // l'utente ha chiuso il menu
        // altrimenti mostra la finestrella come alternativa
      }
    }
    setOpen((v) => !v);
  };

  const handleCopy = async () => {
    const ok = await copyText(SHARE_URL);
    if (ok) {
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2500);
    } else {
      window.prompt("Copia questo link:", SHARE_URL);
    }
  };

  const waHref = `https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${SHARE_URL}`)}`;
  const fbHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SHARE_URL)}`;

  const itemCls =
    "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-ink hover:bg-sand focus:bg-sand focus:outline-none transition-colors";

  return (
    <div ref={wrapRef} className="fixed bottom-[5.75rem] right-5 z-40 flex flex-col items-end">
      {open && (
        <div
          role="menu"
          aria-label="Condividi"
          className="mb-3 w-64 rounded-2xl bg-linen p-2 shadow-2xl ring-1 ring-black/10"
          data-testid="share-menu"
        >
          <a
            role="menuitem"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={itemCls}
            data-testid="share-whatsapp"
          >
            <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white text-xs font-bold">WA</span>
            Condividi su WhatsApp
          </a>
          <a
            role="menuitem"
            href={fbHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={itemCls}
            data-testid="share-facebook"
          >
            <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2] text-white text-sm font-bold">f</span>
            Condividi su Facebook
          </a>
          <button type="button" role="menuitem" onClick={handleCopy} className={itemCls} data-testid="share-copy">
            <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-lawn text-linen text-sm">🔗</span>
            <span aria-live="polite">{copied ? "Link copiato!" : "Copia link"}</span>
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={handleClick}
        aria-haspopup="menu"
        aria-expanded={open}
        className="h-12 rounded-full bg-lawn px-5 text-sm font-semibold text-linen ring-2 ring-linen shadow-2xl hover:scale-105 transition-transform"
        data-testid="share-float-button"
      >
        ↗ Condividi
      </button>
    </div>
  );
};
