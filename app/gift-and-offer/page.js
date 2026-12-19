import Link from "next/link";

export const metadata = {
  title: "New Year Offers | TS Digital Solution",
};

const offers = [
  {
    title: "Website Design",
    text: "Launch or refresh your business website with a polished, responsive experience.",
  },
  {
    title: "Custom Software",
    text: "Build practical software workflows tailored to your team's needs.",
  },
  {
    title: "Mobile Apps",
    text: "Create an easy-to-use mobile presence for customers and operations.",
  },
];

export default function GiftAndOfferPage() {
  return (
    <main className="offerPage">
      <section className="offerPageInner">
        <Link className="offerHomeLink" href="/">Go to Home</Link>
        <p className="offerEyebrow">New Year 2027</p>
        <h1>New Year Offers for Your Business</h1>
        <p className="offerIntro">
          Start 2027 with digital solutions designed to help your business grow.
        </p>
        <div className="offerGrid">
          {offers.map((offer) => (
            <article className="offerPageCard" key={offer.title}>
              <h2>{offer.title}</h2>
              <p>{offer.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
