import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/meta";

export default function NotFound() {
  usePageMeta("Página no encontrada", "Esta página no existe.", true);
  return (
    <section className="container-x flex flex-col items-center py-24 text-center">
      <p className="bg-gradient-to-r from-volt to-violet bg-clip-text font-display text-8xl font-extrabold text-transparent sm:text-9xl">404</p>
      <h1 className="mt-4 text-3xl sm:text-4xl">Esta zona está fuera de la tormenta</h1>
      <p className="mt-3 max-w-md text-muted">La página que buscas no existe o se ha movido. Vuelve a un sitio seguro.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn btn-primary">Ir al inicio</Link>
        <Link to="/vod-reviews" className="btn btn-ghost">Ver VOD Reviews</Link>
      </div>
    </section>
  );
}
