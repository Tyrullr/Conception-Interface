function StatusLists({ equipements }) {
  const enLigne = equipements.filter((equipement) => equipement.online)
  const eteintes = equipements.filter((equipement) => !equipement.online)

  return (
    <div className="status-lists">
      <div>
        <h3 className="online">En ligne ({enLigne.length})</h3>
        <ul>
          {enLigne.map((equipement) => (
            <li key={equipement.id}>{equipement.nom}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="offline">Éteintes ({eteintes.length})</h3>
        <ul>
          {eteintes.map((equipement) => (
            <li key={equipement.id}>{equipement.nom}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default StatusLists
