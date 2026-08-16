import { useMemo,useState } from 'react'
import { useTftData } from '../services/dataLoader'
import { createTftRepository } from '../services/tftRepository'
import SearchBar from '../components/common/SearchBar'
import AugmentCard from '../components/augments/AugmentCard'
import Loading from '../components/common/Loading'
import ErrorState from '../components/common/ErrorState'
export default function AugmentsPage(){const{data,error}=useTftData();const[q,setQ]=useState('');if(error)return <ErrorState/>;if(!data)return <Loading/>;const repo=createTftRepository(data);const augments=useMemo(()=>repo.getAugments().filter(a=>`${a.name} ${a.apiName} ${a.desc||''}`.toLowerCase().includes(q.toLowerCase())),[data,q]);return <><section className="page-head"><div><div className="eyebrow">SET 18</div><h1>Augments</h1><p>{augments.length} augments from Set18.json.</p></div></section><div className="toolbar"><SearchBar value={q} onChange={setQ} placeholder="Search augment..."/></div><div className="entity-grid">{augments.map(a=><AugmentCard key={a.apiName||a.id} augment={a}/>)}</div></>}
