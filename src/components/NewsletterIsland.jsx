import { useState } from "react";

export default function NewsletterIsland() {
  const [email, setEmail] = useState("");
  const [inscrit, setInscrit] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = email.trim();
    if (!clean) return;
    setInscrit(clean);
    setEmail("");
  };

  return (
    <div className="p-6 bg-white border border-slate-200 rounded-xl">
      <h2 className="text-lg font-semibold text-slate-800 mb-2">
        Restez informé des nouveautés
      </h2>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Votre adresse email..."
          className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-sky-700 text-white text-sm font-medium rounded-lg hover:bg-sky-800"
        >
          S'inscrire
        </button>
      </form>
      {inscrit && (
        <p className="mt-2 text-sm text-emerald-700 font-medium">
          Inscription confirmée pour : {inscrit}
        </p>
      )}
    </div>
  );
}
