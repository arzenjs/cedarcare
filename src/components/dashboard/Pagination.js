import Link from "next/link";

export default function Pagination({ page, pages, hrefFor }) {
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-6 flex items-center justify-between text-sm">
      {page > 1 ? <Link className="btn btn-secondary !py-1.5" href={hrefFor(page - 1)}>Previous</Link> : <span />}
      <span className="text-muted">Page {page} of {pages}</span>
      {page < pages ? <Link className="btn btn-secondary !py-1.5" href={hrefFor(page + 1)}>Next</Link> : <span />}
    </nav>
  );
}
