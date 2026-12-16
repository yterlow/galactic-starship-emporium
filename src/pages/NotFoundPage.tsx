import { Link, useLocation } from "react-router";
import { getNotFoundImageUrl } from "../utils/itemUtils";

interface NotFoundPageProps {
  title?: string;
}

function NotFoundPage({ title = "Page not found" }: NotFoundPageProps) {
  const location = useLocation();

  return (
    <>
      <title>{`${title} | Galactic Starship Emporium`}</title>
      <section className="not-found">
        <img
          src={getNotFoundImageUrl()}
          alt="Wireframe of the Death Star floating alone in space"
          width="160"
          height="160"
        />
        <h2>{title}</h2>
        <p>
          This isn't the page you're looking for. Nothing was found at{" "}
          <code>{location.pathname}</code>, it may be lost in hyperspace.
        </p>
        <Link to="/" className="link-button">
          Back to Catalog
        </Link>
      </section>
    </>
  );
}

export default NotFoundPage;
