import { useMemo, useState } from 'react'
import { useTftData } from '../services/dataLoader'
import { createTftRepository } from '../services/tftRepository'
import SearchBar from '../components/common/SearchBar'
import CompRow from '../components/comps/CompRow'
import Loading from '../components/common/Loading'
import ErrorState from '../components/common/ErrorState'

export default function CompsPage() {
  const { data, error } = useTftData(); const [query,setQuery]=useState(''); const [sort,setSort]=useState('avg')
  if(error) return <ErrorState />; if(!data) return <Loading />
  const repo=createTftRepository(data)
  const comps=useMemo(()=>repo.getComps().filter(c=>`${c.name_string||''} ${c.units_string||''} ${c.traits_string||''}`.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>sort==='avg'?(a.overall?.avg??99)-(b.overall?.avg??99):(b.overall?.count??0)-(a.overall?.count??0)),[data,query,sort])
  return <><section className="page-head"><div><div className="eyebrow">SET 18</div><h1>Comps</h1><p>{comps.length} compositions available from the supplied dataset.</p></div></section><div className="toolbar"><SearchBar value={query} onChange={setQuery} placeholder="Search comp, unit or trait..."/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="avg">Best average place</option><option value="games">Most games</option></select></div><div className="comp-list">{comps.map(c=><CompRow key={c.Cluster} comp={c} repo={repo}/>)}</div></>
}
