import { Link } from 'react-router-dom'
import { useTftData } from '../services/dataLoader'
import { createTftRepository } from '../services/tftRepository'
import Loading from '../components/common/Loading'
import ErrorState from '../components/common/ErrorState'

const links = [['Comps','/comps','Explore team compositions and statistics.'],['Augments','/augments','Browse augments from the supplied Set 18 data.'],['Units','/units','Search units, costs, traits and abilities.'],['Items','/items','Explore item descriptions and relationships.'],['Traits','/traits','See trait effects and related units.']]

export default function HomePage() {
  const { data, error } = useTftData()
  if (error) return <ErrorState />
  if (!data) return <Loading />
  const repo = createTftRepository(data)
  const counts = repo.getDataSummary()
  return <>
    <section className="hero">
      <div><div className="eyebrow">TFT SET 18</div><h1>TFT 18 <span>HELPER</span></h1><p>Set 18 Wiki & Helper — a small, data-focused learning project built from the supplied JSON datasets.</p></div>
      <div className="hero-mark">✦</div>
    </section>
    <section className="stats-grid">{Object.entries({ Units: counts.units, Traits: counts.traits, Items: counts.items, Augments: counts.augments }).map(([label,value]) => <div className="stat-card" key={label}><span>{label}</span><b>{value}</b></div>)}</section>
    <section><div className="section-heading"><div><div className="eyebrow">KNOWLEDGE BASE</div><h2>Browse Set 18</h2></div></div><div className="home-links">{links.map(([label,to,text]) => <Link className="home-link" to={to} key={to}><div><b>{label}</b><span>{text}</span></div><span>→</span></Link>)}</div></section>
  </>
}
