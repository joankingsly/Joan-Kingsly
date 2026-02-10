import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
        404 – Page not found
      </h1>
      <p className="mb-8 text-gray-600 dark:text-gray-400">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="inline-block rounded-md bg-gray-900 px-6 py-2.5 font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
      >
        Back to home
      </Link>
    </div>
  );
}
