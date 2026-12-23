import { Link, type ErrorComponentProps } from "@tanstack/react-router";

export function MissingPage() {
  return (
    <div className="mx-auto max-w-[68ch] px-5 py-24 sm:px-8">
      <h1 className="font-sans text-3xl font-semibold text-heading">This page isn't in the book</h1>
      <p className="mt-4">Go back to the shelf and pick a book or a chapter.</p>
      <Link to="/" className="mt-6 inline-block font-sans text-sm font-semibold text-primary">
        Back to all books
      </Link>
    </div>
  );
}

export function PageError({ error }: ErrorComponentProps) {
  return (
    <div className="mx-auto max-w-[68ch] px-5 py-24 sm:px-8">
      <h1 className="font-sans text-3xl font-semibold text-heading">This page didn't load</h1>
      <p className="mt-4 text-muted-foreground">
        {error instanceof Error ? error.message : "Something went wrong."}
      </p>
      <Link to="/" className="mt-6 inline-block font-sans text-sm font-semibold text-primary">
        Back to all books
      </Link>
    </div>
  );
}
