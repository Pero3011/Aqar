import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 gap-4">
      <span className="text-xs font-bold uppercase tracking-widest text-[#7D5700]">
        404 Error
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold text-primary">
        Page Not Found
      </h1>
      <p className="text-sm text-subText max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-2 px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-tertiary transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFoundPage;
