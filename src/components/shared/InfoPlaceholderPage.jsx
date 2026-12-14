import { Link } from "react-router-dom";

function InfoPlaceholderPage({ title, description }) {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="text-xs font-bold uppercase tracking-widest text-[#7D5700]">
        Aqar Portal
      </span>
      <h1 className="text-3xl font-bold text-primary">{title}</h1>
      <p className="text-sm text-subText">{description}</p>
      <Link
        to="/"
        className="mt-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-tertiary"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default InfoPlaceholderPage;
