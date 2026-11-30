import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-24">
      <p className="meta">404</p>
      <h1 className="mt-2 text-2xl font-medium tracking-tight">Page not found</h1>
      <Link href="/" className="mt-6 inline-block border-b border-fg pb-0.5 text-sm">
        Home
      </Link>
    </div>
  );
}
