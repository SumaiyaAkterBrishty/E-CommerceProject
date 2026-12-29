import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <p className="text-sm text-gray-400">
        <Link to="/">Home</Link> / <span className="text-black">404 Error</span>
      </p>

      <div className="text-center py-20">
        <h1 className="text-5xl md:text-8xl font-medium">404 Not Found</h1>
        <p className="mt-8">Your visited page not found. You may go home page.</p>

        <Link to="/" className="inline-block mt-16 bg-red-500 text-white rounded px-10 py-4 hover:bg-red-600">
          Back to home page
        </Link>
      </div>
    </div>
  );
}

export default NotFound;