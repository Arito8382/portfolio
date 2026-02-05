import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="h-screen bg-white flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-9xl font-bold text-gray-200 mb-4">404</h1>
      <h2 className="text-4xl font-bold mb-6">Page Not Found</h2>
      <p className="text-gray-500 max-w-md mb-10">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="px-8 py-4 bg-black text-white font-bold rounded-full hover:bg-gray-800 transition">
        Back to Home
      </Link>
    </div>
  );
}

