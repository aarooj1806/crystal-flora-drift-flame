import { PageHeader } from "../components/ui";

export function NotFoundPage() {
  return (
    <article className="stack">
      <PageHeader
        kicker="404"
        title="This page is not part of Campus Connect."
        description="The address does not match the customer, student courier, or admin views in this prototype."
      />
      <p>
        <a href="/">Back to the overview</a>
      </p>
    </article>
  );
}
