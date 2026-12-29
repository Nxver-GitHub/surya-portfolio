import { ImageResponse } from "next/og";
import { PERSON_HEADLINE, SITE_TITLE } from "@/lib/identity";
import { loadOgFonts } from "@/lib/og-fonts";
import { OG_SIZE, OgCard } from "@/lib/og-template";

export const alt = SITE_TITLE;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const fonts = await loadOgFonts();
  return new ImageResponse(
    (
      <OgCard
        title="SURYA PUGAZHENTHI"
        tagline={PERSON_HEADLINE}
      />
    ),
    { ...OG_SIZE, fonts },
  );
}
