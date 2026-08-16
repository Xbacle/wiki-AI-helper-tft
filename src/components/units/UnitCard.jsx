import { Link } from 'react-router-dom'
import PlaceholderIcon from '../common/PlaceholderIcon'
import Chip from '../common/Chip'

export default function UnitCard({ unit }) {
  return <Link className="entity-card" to={`/units/${encodeURIComponent(unit.apiName)}`}>
    <PlaceholderIcon label={unit.name || unit.apiName} />
    <div className="entity-card-body">
      <div className="entity-name">{unit.name || unit.en_name || unit.apiName}</div>
      <div className="entity-meta">Cost: {unit.cost ?? 'N/A'}</div>
      <div className="chip-row">{(unit.traits || []).slice(0, 3).map((t) => <Chip key={t}>{t}</Chip>)}</div>
    </div>
  </Link>
}
