import { useMemo,useState } from 'react'
import { useTftData } from '../services/dataLoader'
import { createTftRepository } from '../services/tftRepository'
import SearchBar from '../components/common/SearchBar'
import TraitCard from '../components/traits/TraitCard'
import Loading from '../components/common/Loading'
import ErrorState from '../components/common/ErrorState'
export default function TraitsPage(){const{data,error}=useTftData();const[q,setQ]=useState('');if(error)return <ErrorState/>;if(!data)return <Loading/>;const repo=createTftRepository(data);const traits=useMemo(()=>repo.getTraits().filter(t=>`${t.name} ${t.apiName} ${t.desc||''}`.toLowerCase().includes(q.toLowerCase())),[data,q]);return <><section className="page-head"><div><div className="eyebrow">SET 18</div><h1>Traits</h1><p>{traits.length} traits from Set18.json.</p></div></section><div className="toolbar"><SearchBar value={q} onChange={setQ} placeholder="Search trait..."/></div><div className="entity-grid">{traits.map(t=><TraitCard key={t.apiName} trait={t}/>)}</div></>}
