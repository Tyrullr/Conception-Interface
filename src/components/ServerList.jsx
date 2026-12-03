import { useState } from 'react'

function ServerList({ equipements }) {
  const [recherche, setRecherche] = useState('')

  const resultats = [...equipements]
    .sort((a, b) => a.id - b.id)
    .filter((equipement) =>
      equipement.nom.toLowerCase().includes(recherche.toLowerCase())
    )
    .slice(0, 5)

  return (
    <div className="server-list">
      <input
        type="search"
        className="search"
        placeholder="Rechercher un serveur..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {resultats.length === 0 && <p>Aucun serveur trouvé.</p>}

      <ul>
        {resultats.map((equipement) => (
          <li key={equipement.id} className="server-card">
            <h3>#{equipement.id} {equipement.nom}</h3>
            <p>Type : {equipement.type}</p>
            <p className={equipement.online ? "online" : "offline"}>
              État : {equipement.online ? "En ligne" : "Hors ligne"}
            </p>
            <p>Température : {equipement.temperature === null ? "—" : `${equipement.temperature} °C`}</p>
            <p>Utilisation : {equipement.usage} %</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ServerList
