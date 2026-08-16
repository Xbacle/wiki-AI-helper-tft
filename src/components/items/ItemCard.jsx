import { Link } from 'react-router-dom'
import PlaceholderIcon from '../common/PlaceholderIcon'

export default function ItemCard({ item }) {
  return <Link className="entity-card compact" to={`/items/${encodeURIComponent(item.apiName || item.id)}`}>
    <PlaceholderIcon label={item.name || item.apiName} />
    <div className="entity-card-body"><div className="entity-name">{item.name || item.en_name || item.apiName}</div><div className="entity-meta line-clamp">{item.desc || 'N/A'}</div></div>
  </Link>
}
