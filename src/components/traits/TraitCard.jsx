import { Link } from 'react-router-dom'
import PlaceholderIcon from '../common/PlaceholderIcon'

export default function TraitCard({ trait }) {
  return <Link className="entity-card compact" to={`/traits/${encodeURIComponent(trait.apiName || trait.name)}`}>
    <PlaceholderIcon label={trait.name || trait.apiName} />
    <div className="entity-card-body"><div className="entity-name">{trait.name || trait.en_name || trait.apiName}</div><div className="entity-meta line-clamp">{trait.desc || 'N/A'}</div></div>
  </Link>
}
