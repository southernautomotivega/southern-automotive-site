// Single source of truth for contact info used across the site.
// Update the phone number here ONCE and it updates everywhere automatically.
import { CONTACT } from "./contact";

export const PHONE_DISPLAY = CONTACT.phoneDisplay;
export const PHONE_TEL = CONTACT.phoneTel;

// Same idea for social links — update a URL here and it updates everywhere
// the icon appears (footer, contact page, etc.)
export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/share/1RBcWLwdV5/",
  instagram: "https://www.instagram.com/southernautomotivegroup",
  tiktok: "https://www.tiktok.com/@southernautomotivega",
};
