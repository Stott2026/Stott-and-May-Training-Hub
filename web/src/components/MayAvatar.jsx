import Avatar from "./Avatar.jsx";
import { assetUrl } from "../lib/assetUrl.js";
import { useSite } from "../lib/site.jsx";

// May's picture in her gradient ring: in Ask May and the Games Room. At Christmas she wears a Santa
// hat, switched on with the House's "Seasonal decorations" (The House → House settings in the Studio),
// so the House and the hub change together. Both pictures are written out in full so the preview
// build can find and embed them.
const PHOTO = assetUrl("concepts/may.svg");
const CHRISTMAS = assetUrl("concepts/may-christmas.svg");

export default function MayAvatar(props) {
  const { season } = useSite();
  return <Avatar src={season === "christmas" ? CHRISTMAS : PHOTO} {...props} />;
}
