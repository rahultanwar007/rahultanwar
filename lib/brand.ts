// TODO(owner): "ClickGrow" is a temporary test name — update BRAND_NAME, logo, and icons when final brand is chosen.
export const BRAND_NAME = "ClickGrow";
export const BRAND_TAGLINE = "Websites that bring you customers";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://tnwr.in";
export const OWNER_NAME = "Rahul Tanwar";

export const CONTACT_EMAIL =
  process.env.NEXT_EMAIL ||
  process.env.NEXT_PUBLIC_EMAIL ||
  process.env.CONTACT_EMAIL ||
  "rahul@tnwr.in";

export const BRAND_LOCATION = "Himachal Pradesh, India";

export const BRAND_SOCIALS = {
  github: "https://github.com/rahultanwar007",
  linkedin: "https://linkedin.com/in/rahultanwar",
} as const;

export const BRAND_LOGO_URL =
  "https://res.cloudinary.com/duzsrrztk/image/upload/v1797412268/clickgrow_xhdwio.png";

export const BRAND_LOGO_WIDTH = 2172;
export const BRAND_LOGO_HEIGHT = 724;
