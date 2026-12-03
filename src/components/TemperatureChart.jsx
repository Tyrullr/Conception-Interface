const SEUIL = 80
const GRADUATIONS = [0, 20, 40, 60, 80, 100]

function TemperatureChart({ equipements }) {
  const top10 = equipements
    .filter((equipement) => equipement.temperature !== null)
    .sort((a, b) => b.temperature - a.temperature)
    .slice(0, 10)

  return (
    <div className="chart">
      {GRADUATIONS.map((valeur) => (
        <div key={valeur} className="tick" style={{ bottom: `${valeur}%` }}>
          <span className="tick-label">{valeur} °C</span>
        </div>
      ))}

      <div className="threshold" style={{ bottom: `${SEUIL}%` }}></div>

      {top10.map((equipement) => (
        <div
          key={equipement.id}
          className={equipement.temperature > SEUIL ? "bar bar-danger" : "bar"}
          style={{ height: `${equipement.temperature}%` }}
        >
          <span className="bar-value">{equipement.temperature} °C</span>
          <span className="bar-name">{equipement.nom}</span>
        </div>
      ))}
    </div>
  )
}

export default TemperatureChart
