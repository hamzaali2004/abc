import { useEffect, useState } from "react";

type Stock = "night" | "paper";
const KEY = "imperio-stock";

/** Night / Paper print stock switch. Night is default; choice persists cleanly. */
export function StockSwitch() {
  const [stock, setStock] = useState<Stock>("night");
  useEffect(() => {
    setStock(document.documentElement.dataset["stock"] === "paper" ? "paper" : "night");
  }, []);
  const flip = () => {
    const next: Stock = stock === "night" ? "paper" : "night";
    document.documentElement.dataset["stock"] = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* private mode: keep it for this visit only */
    }
    setStock(next);
    window.dispatchEvent(new Event("stockchange"));
  };
  return (
    <button
      type="button"
      className="stock-switch"
      onClick={flip}
      aria-label={`Switch to ${stock === "night" ? "paper" : "night"} mode`}
    >
      <span className="stock-moon" aria-hidden="true" />
      <span className="stock-label">{stock === "night" ? "Paper" : "Night"}</span>
    </button>
  );
}

/** Runs before paint so a saved Paper choice never flashes Night first. */
export const stockBootScript = `try{var s=localStorage.getItem("${KEY}");if(s==="paper"){document.documentElement.dataset["stock"]="paper"}}catch(e){}`;
