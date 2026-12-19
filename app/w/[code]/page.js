import NewYear from "../../../components/NewYear";
import { readCode } from "../../../lib/wish";

export async function generateMetadata({ params }) {
  const { code } = await params;
  const name = readCode(code);
  const title = name ? `Happy New Year 2027, ${name}! 🎁` : "Happy New Year 2027 🎁";
  const description = "A special New Year gift from STK Coding is waiting for you. Tap to open.";
  return {
    title,
    description,
    robots: { index: false },
    openGraph: {
      title,
      description,
      images: [
        {
          url: "/Client-Celebration.jpg",
          width: 1536,
          height: 1024,
          alt: "Happy New Year 2027 client celebration",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/Client-Celebration.jpg"],
    },
  };
}

export default async function Page({ params }) {
  const { code } = await params;
  // A damaged link still shows a warm greeting instead of an error page
  const name = readCode(code) || "Valued Client";
  return <NewYear name={name} />;
}
