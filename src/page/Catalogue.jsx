import { useState } from 'react';
import { Link } from 'react-router-dom';

const formaterPrix = (prix) =>
  `${new Intl.NumberFormat('fr-FR').format(prix)} FCFA`;

export default function Catalogue({ articles }) {
  const [articleOuvert, setArticleOuvert] = useState(null);

  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-slate-900">Notre Catalogue</h1>
        <Link
          to="/nouvel-article"
          className="rounded-lg bg-emerald-500 px-4 py-3 font-semibold text-white hover:bg-emerald-600"
        >
          + Nouvel article
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-emerald-600">
              {article.category}
            </p>
            <h2 className="mb-2 text-lg font-bold text-slate-900">
              {article.name}
            </h2>
            <p className="mb-5 text-slate-700">{formaterPrix(article.price)}</p>
            <button
              type="button"
              onClick={() =>
                setArticleOuvert((id) => id === article.id ? null : article.id)
              }
              aria-expanded={articleOuvert === article.id}
              className="w-full rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-700"
            >
              {articleOuvert === article.id ? 'Masquer les détails' : 'Voir les détails'}
            </button>
            {articleOuvert === article.id && (
              <p className="mt-4 text-sm text-slate-600">{article.description}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}