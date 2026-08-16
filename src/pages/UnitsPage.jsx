import { useMemo, useState } from 'react'
import { useTftData } from '../services/dataLoader'
import { createTftRepository } from '../services/tftRepository'
import SearchBar from '../components/common/SearchBar'
import UnitCard from '../components/units/UnitCard'
import Loading from '../components/common/Loading'
import ErrorState from '../components/common/ErrorState'

export default function UnitsPage(){const{data,error}=useTftData();const[q,setQ]=useState('');const[cost,setCost]=useState('all');if(error)return <ErrorState/>;if(!data)return <Loading/>;const repo=createTftRepository(data);const costs=[...new Set(repo.getUnits().map(u=>u.cost).filter(x=>typeof x==='number'))].sort((a,b)=>a-b);const units=useMemo(()=>repo.getUnits().filter(u=>(!q||`${u.name} ${u.apiName} ${(u.traits||[]).join(' ')}`.toLowerCase().includes(q.toLowerCase()))&&(cost==='all'||String(u.cost)===cost)),[data,q,cost]);return <><section className="page-head"><div><div className="eyebrow">SET 18</div><h1>Units</h1><p>{units.length} units from Set18.json.</p></div></section><div className="toolbar"><SearchBar value={q} onChange={setQ} placeholder="Search unit..."/><select value={cost} onChange={e=>setCost(e.target.value)}><option value="all">All costs</option>{costs.map(c=><option key={c} value={c}>{c}-cost</option>)}</select></div><div className="entity-grid">{units.map(u=><UnitCard key={u.apiName} unit={u}/>)}</div></>}
