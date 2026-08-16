import { useMemo,useState } from 'react'
import { useTftData } from '../services/dataLoader'
import { createTftRepository } from '../services/tftRepository'
import SearchBar from '../components/common/SearchBar'
import ItemCard from '../components/items/ItemCard'
import Loading from '../components/common/Loading'
import ErrorState from '../components/common/ErrorState'
export default function ItemsPage(){const{data,error}=useTftData();const[q,setQ]=useState('');if(error)return <ErrorState/>;if(!data)return <Loading/>;const repo=createTftRepository(data);const items=useMemo(()=>repo.getItems().filter(i=>`${i.name} ${i.apiName} ${i.desc||''}`.toLowerCase().includes(q.toLowerCase())),[data,q]);return <><section className="page-head"><div><div className="eyebrow">SET 18</div><h1>Items</h1><p>{items.length} items from Set18.json.</p></div></section><div className="toolbar"><SearchBar value={q} onChange={setQ} placeholder="Search item..."/></div><div className="entity-grid">{items.map(i=><ItemCard key={i.apiName||i.id} item={i}/>)}</div></>}
