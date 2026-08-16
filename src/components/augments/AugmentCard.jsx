import { Link } from 'react-router-dom'
import PlaceholderIcon from '../common/PlaceholderIcon'

export default function AugmentCard({ augment }) {
  return <Link className="entity-card compact" to={`/augments/${encodeURIComponent(augment.apiName || augment.id)}`}>
    <PlaceholderIcon label={augment.name || augment.apiName} />
    <div className="entity-card-body"><div className="entity-name">{augment.name || augment.en_name || augment.apiName}</div><div className="entity-meta line-clamp">{augment.desc || 'N/A'}</div></div>
  </Link>
}
