import { assetUrl } from "../lib/assetUrl.js";
import "./Logo.css";

// The Stott and May Group logo (from stottandmaygroup.com, with "GROUP" under the mark), on every
// screen. tone="dark" for light backgrounds, "light" for dark ones. size is its height; the logo is
// a little taller than it is wide. The PowerPoint decks keep the Stott and May logo (brand/logo-*.png).
const RATIO = 63.9 / 71.93;

export default function Logo({ tone = "dark", size = 44 }) {
  return (
    <img
      className="logo"
      src={assetUrl(tone === "light" ? "brand/group-logo-on-dark.svg" : "brand/group-logo-on-light.svg")}
      alt="Stott and May Group"
      width={Math.round(size * RATIO)}
      height={size}
    />
  );
}
