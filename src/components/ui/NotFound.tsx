import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <main className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="max-w-lg text-center">
        <div className="mb-6 animate-bounce text-8xl font-black text-slate-900">
          404
        </div>

        <h1 className="text-3xl font-bold text-slate-900">Page Not Found</h1>

        <p className="mt-4 text-slate-600">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-slate-900
              px-6
              py-3
              font-medium
              text-white
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-slate-800
              hover:shadow-lg
            "
          >
            <Home size={18} />
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-slate-300
              px-6
              py-3
              font-medium
              text-slate-700
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-slate-100
            "
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
