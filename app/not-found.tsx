import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap page">
      <div className="page-intro">
        <p className="kicker">404</p>
        <h1>Page not found</h1>
        <p className="lede">
          This address doesn’t match a page in the portfolio.
        </p>
        <Link className="btn primary" href="/blog">
          Browse the learning journal
        </Link>
      </div>
    </div>
  );
}
