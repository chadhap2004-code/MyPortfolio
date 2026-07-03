import { Link, useRouteError } from 'react-router-dom';

function NotFound() {
  const error = useRouteError();

  return (
    <div className="page-content not-found-page">
      <h1 className="not-found-num">{error?.status || '404'}</h1>
      <h2>Page not found</h2>
      <p>{error?.statusText || "This page doesn't exist or was moved."}</p>
      <Link to="/" className="btn primary">← Go home</Link>
    </div>
  );
}

export default NotFound;