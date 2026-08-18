import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-xl font-bold">
          API Posts
        </h1>

        <div className="flex gap-4">
          <Link
            href="/"
            className="rounded px-3 py-2 hover:bg-blue-700"
          >
            SSR
          </Link>

          <Link
            href="/client-posts"
            className="rounded px-3 py-2 hover:bg-blue-700"
          >
            CSR
          </Link>
        </div>
      </div>
    </nav>
  );
}