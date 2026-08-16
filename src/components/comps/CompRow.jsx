import { Link } from 'react-router-dom'
import Chip from '../common/Chip'
import PlaceholderIcon from '../common/PlaceholderIcon'
import { number, percent } from '../../utils/format'

export default function CompRow({ comp, repo }) {
  const unitIds = (comp.units_string || '').split(',').map((x) => x.trim()).filter(Boolean)
  const traitIds = (comp.traits_string || '').split(',').map((x) => x.trim()).filter(Boolean)
  const units = unitIds.map((id) => repo.getUnit(id)).filter(Boolean)
  const traits = traitIds.map((id) => repo.getTrait(id)).filter(Boolean)
  const items = Object.keys(comp.build_items || {}).map((id) => repo.getItem(id)).filter(Boolean).slice(0, 3)
  const title = units.length ? `${units[units.length - 1].name || units[units.length - 1].en_name} Core` : `Comp #${comp.Cluster}`
  return <Link className="comp-row" to={`/comps/${comp.Cluster}`}>
    <div className="comp-main">
      <div className="comp-title">{title}</div>
      <div className="chip-row">{traits.slice(0, 4).map((t) => <Chip key={t.apiName}>{t.name}</Chip>)}</div>
      <div className="unit-strip">{units.slice(0, 8).map((u) => <PlaceholderIcon key={u.apiName} label={u.name || u.apiName} size="sm" />)}</div>
    </div>
    <div className="comp-items">{items.map((i) => <div className="mini-item" key={i.apiName}><PlaceholderIcon label={i.name || i.apiName} size="xs" /></div>)}</div>
    <div className="comp-stats"><span>Avg <b>{number(comp.overall?.avg)}</b></span><span>Games <b>{comp.overall?.count ?? 'N/A'}</b></span><span>Pick <b>{percent(comp.trends?.at(-1)?.pick)}</b></span></div>
  </Link>
}
