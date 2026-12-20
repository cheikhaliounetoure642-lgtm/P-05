import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NouvelArticle({ onSave }) {
  const [nom, setNom] = useState('');
  const [categorie, setCategorie] = useState('Informatique');
  const [prix, setPrix] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    onSave({
      name: nom.trim(),
      category: categorie,
      price: Number(prix),
      description: description.trim(),
    });
    navigate('/catalogue');
  }

  return (
    <section className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        Ajouter un nouvel article
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nom" className="mb-1 block text-sm font-medium text-slate-700">
            Nom de l'article
          </label>
          <input
            id="nom"
            name="nom"
            value={nom}
            onChange={(event) => setNom(event.target.value)}
            placeholder="Ex : Souris"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        <div>
          <label htmlFor="categorie" className="mb-1 block text-sm font-medium text-slate-700">
            Catégorie
          </label>
          <select
            id="categorie"
            name="categorie"
            value={categorie}
            onChange={(event) => setCategorie(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          >
            <option>Informatique</option>
            <option>Périphériques</option>
            <option>Accessoires</option>
          </select>
        </div>

        <div>
          <label htmlFor="prix" className="mb-1 block text-sm font-medium text-slate-700">
            Prix (en FCFA)
          </label>
          <input
            id="prix"
            name="prix"
            type="number"
            min="1"
            step="1"
            value={prix}
            onChange={(event) => setPrix(event.target.value)}
            placeholder="Ex : 15000"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        <div>
          <label htmlFor="description" className="mb-1 block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Caractéristiques principales..."
            rows="4"
            className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Link
            to="/catalogue"
            className="rounded-lg px-4 py-2 font-medium text-slate-600 hover:bg-slate-100"
          >
            Annuler
          </Link>
          <button
            type="submit"
            className="rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-white hover:bg-emerald-600"
          >
            Enregistrer l'article
          </button>
        </div>
      </form>
    </section>
  );
}
