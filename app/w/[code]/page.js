import NewYear from "../../../components/NewYear";
import { OG_IMAGE_URL, SITE_URL } from "../../../lib/site";
import { readCode } from "../../../lib/wish";

export async function generateMetadata({ params }) {
  const { code } = await params;
  const name = readCode(code);
  const title = name ? `Happy New Year 2027, ${name}! 🎁` : "Happy New Year 2027 🎁";
  const description = "A special New Year greeting from STK Coding is waiting for you. Tap to open.";
  return {
    title,
    description,
    robots: { index: false },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/w/${encodeURIComponent(code)}`,
      images: [
        {
          url: OG_IMAGE_URL,
          secureUrl: OG_IMAGE_URL,
          type: "image/jpeg",
          width: 1200,
          height: 630,
          alt: "Happy New Year 2027 client celebration",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

export default async function Page({ params }) {
  const { code } = await params;
  // A damaged link still shows a warm greeting instead of an error page
  const name = readCode(code) || "Valued Client";
  return <NewYear name={name} />;
}
