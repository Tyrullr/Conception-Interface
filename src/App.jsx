import { useState } from 'react'
import TemperatureChart from './components/TemperatureChart.jsx'
import ServerList from './components/ServerList.jsx'
import StatusLists from './components/StatusLists.jsx'
import UsageRanking from './components/UsageRanking.jsx'

const donnée = [
  { id: 1, nom: "API-01", type: "Serveur", online: true, temperature: 42, usage: 65 },
  { id: 2, nom: "DB-01", type: "Base de données", online: false, temperature: null, usage: 0 },
  { id: 3, nom: "GPU-01", type: "Calcul", online: true, temperature: 78, usage: 92 },
  { id: 4, nom: "API-02", type: "Serveur", online: true, temperature: 54, usage: 37 },
  { id: 5, nom: "CACHE-01", type: "Cache", online: true, temperature: 38, usage: 24 },
  { id: 6, nom: "WORKER-01", type: "Traitement", online: false, temperature: null, usage: 0 },
  { id: 7, nom: "GPU-02", type: "Calcul", online: true, temperature: 65, usage: 88 },
  { id: 8, nom: "DB-02", type: "Base de données", online: true, temperature: 45, usage: 56 },
  { id: 9, nom: "GPU-03", type: "Calcul", online: true, temperature: 86, usage: 97 },
  { id: 10, nom: "STORAGE-01", type: "Stockage", online: true, temperature: 51, usage: 43 },
]

function App() {
  const [chargement, setChargement] = useState(false)

  function recharger() {
    setChargement(true)
    setTimeout(() => setChargement(false), 2000)
  }

  return (
    <main className="dashboard">
      <div className="header">
        <h1>Supervision des serveurs</h1>
        <button onClick={recharger} disabled={chargement}>
          {chargement ? "Chargement..." : "Recharger"}
        </button>
      </div>

      <div className="column">
        <section className="panel">
          <h2>Top 10 des températures</h2>
          {chargement ? <div className="skeleton"></div> : <TemperatureChart equipements={donnée} />}
        </section>

        <section className="panel">
          <h2>Classement par utilisation</h2>
          {chargement ? <div className="skeleton"></div> : <UsageRanking equipements={donnée} />}
        </section>
      </div>

      <div className="column">
        <section className="panel">
          <h2>Liste des serveurs</h2>
          {chargement ? <div className="skeleton"></div> : <ServerList equipements={donnée} />}
        </section>

        <section className="panel">
          <h2>État des machines</h2>
          {chargement ? <div className="skeleton"></div> : <StatusLists equipements={donnée} />}
        </section>
      </div>
    </main>
  )
}

export default App
