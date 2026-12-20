
import { useState } from 'react';
import Accueil from './page/Accueil';
import Catalogue from './page/Catalogue';
import Contact from './page/Contact';
import NouvelArticle from './page/NouvelArticle';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
//slate fait référence à la couleur grise et le nombre après au degré de fonçage de la couleur
// en react les liens doivent se trouver dans des balises link to
//react n'accepte pas qu'on crée une balise link sans que tout ce qu'on doit retourner ne soit englobé entre une balise BrowserRouter
//les "/catalogue" par exemple sont les identifiants de la balise
//dans le main on crée les différents routes dans une balise Routes englobant tous les liens et chaque lien se trouve dans une balise route
//on doit importer BrowserRouter,Link,Routes,Route
const articlesInitiaux = [
  {
    id: 'ordinateur-portable',
    name: 'Ordinateur Portable Pro 14',
    category: 'Informatique',
    price: 450000,
    description: 'Ordinateur portable professionnel de 14 pouces.',
  },
  {
    id: 'ecran-ips',
    name: 'Écran IPS 27 pouces',
    category: 'Périphériques',
    price: 135000,
    description: 'Écran IPS 27 pouces pour le travail et le divertissement.',
  },
  {
    id: 'clavier-mecanique',
    name: 'Clavier Mécanique Sans Fil',
    category: 'Accessoires',
    price: 45000,
    description: 'Clavier mécanique sans fil.',
  },
];

export default function App() {
  const [articles, setArticles] = useState(articlesInitiaux);

  function ajouterArticle(article) {
    setArticles((articlesActuels) => [
      ...articlesActuels,
      { ...article, id: crypto.randomUUID() },
    ]);
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="text-xl font-bold text-emerald-400">
              MonApp
            </Link>
            <div className="flex gap-6">
              <Link className="hover:text-emerald-400" to="/">Accueil</Link>
              <Link className="hover:text-emerald-400" to="/catalogue">Catalogue</Link>
              <Link className="hover:text-emerald-400" to="/contact">Contact</Link>
            </div>
          </div>
        </nav>
        <main className="max-w-5xl mx-auto px-5 py-10">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/catalogue" element={<Catalogue articles={articles} />} />
            <Route
              path="/nouvel-article"
              element={<NouvelArticle onSave={ajouterArticle} />}
            />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}