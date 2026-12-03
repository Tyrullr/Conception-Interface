function UsageRanking({ equipements }) {
  const classement = [...equipements]
    .sort((a, b) => b.usage - a.usage)
    .slice(0, 10)

  return (
    <ol className="ranking">
      {classement.map((equipement) => (
        <li key={equipement.id}>
          {equipement.nom} : {equipement.usage} %
          <div className="usage-bar">
            <div className="usage-fill" style={{ width: `${equipement.usage}%` }}></div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default UsageRanking
