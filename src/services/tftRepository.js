function clean(value) {
  return String(value ?? '').trim()
}

function normalizeId(value) {
  return clean(value).toLowerCase().replace(/[^a-z0-9]+/g, '')
}

function resolveDa18ToTft18(value) {
  const id = clean(value)
  if (id.startsWith('DA_18_')) return `TFT18_${id.slice('DA_18_'.length)}`
  return id
}

function resolveTft18ToDa18(value) {
  const id = clean(value)
  if (id.startsWith('TFT18_')) return `DA_18_${id.slice('TFT18_'.length)}`
  return id
}

function findEntity(list, id) {
  if (!Array.isArray(list)) return null
  const target = normalizeId(id)
  return list.find((entity) => {
    const candidates = [
      entity.apiName,
      entity.id,
      entity.name,
      entity.en_name,
      entity.characterName,
      ...(entity.assetNames || []),
      ...(entity.traitApiNames || []),
    ]
    return candidates.some((candidate) => normalizeId(candidate) === target)
      || candidates.some((candidate) => normalizeId(candidate) === normalizeId(resolveDa18ToTft18(id)))
      || candidates.some((candidate) => normalizeId(candidate) === normalizeId(resolveTft18ToDa18(id)))
  }) || null
}

function toMaps(list) {
  const map = new Map()
  for (const entity of list || []) {
    const candidates = [entity.apiName, entity.id, entity.name, entity.en_name, entity.characterName, ...(entity.assetNames || [])]
    for (const candidate of candidates) if (candidate) map.set(normalizeId(candidate), entity)
  }
  return map
}

export function createTftRepository(data) {
  const { set18, comps, processed } = data
  const units = set18.units || []
  const traits = set18.traits || []
  const items = set18.items || []
  const augments = set18.augments || []
  const unitMap = toMaps(units)
  const traitMap = toMaps(traits)
  const itemMap = toMaps(items)
  const augmentMap = toMaps(augments)

  const processedUnits = processed?.units || {}
  const processedItems = processed?.itemNames || {}
  const clusterDetails = comps?.results?.data?.cluster_details || {}

  const getUnit = (id) => unitMap.get(normalizeId(id))
    || unitMap.get(normalizeId(resolveDa18ToTft18(id)))
    || unitMap.get(normalizeId(resolveTft18ToDa18(id)))
    || null

  const getTrait = (id) => traitMap.get(normalizeId(id))
    || traitMap.get(normalizeId(resolveDa18ToTft18(id)))
    || null

  const getItem = (id) => itemMap.get(normalizeId(id)) || itemMap.get(normalizeId(resolveDa18ToTft18(id))) || null
  const getAugment = (id) => augmentMap.get(normalizeId(id)) || null

  const getUnitStats = (unit) => {
    if (!unit) return null
    const ids = [unit.apiName, ...(unit.assetNames || []), resolveTft18ToDa18(unit.apiName)]
    return ids.map((id) => processedUnits[id]).find(Boolean) || null
  }

  const getItemStats = (item) => {
    if (!item) return null
    const ids = [item.apiName, item.id, resolveTft18ToDa18(item.apiName)]
    return ids.map((id) => processedItems[id]).find(Boolean) || null
  }

  const getComps = () => Object.values(clusterDetails)
  const getComp = (id) => clusterDetails[String(id)] || null

  const getRelatedCompsForUnit = (unit) => getComps().filter((comp) =>
    (comp.units_string || '').split(',').map((x) => x.trim()).some((id) => getUnit(id)?.apiName === unit?.apiName),
  )

  const getRelatedCompsForItem = (item) => getComps().filter((comp) =>
    Object.keys(comp.build_items || {}).some((id) => getItem(id)?.apiName === item?.apiName),
  )

  const getRelatedUnitsForTrait = (trait) => (trait?.units || []).map((id) => getUnit(id)).filter(Boolean)

  const getRelatedUnitsForItem = (item) => {
    const stats = getItemStats(item)
    const ids = stats?.units?.map((x) => x.unit) || []
    return ids.map((id) => getUnit(id)).filter(Boolean)
  }

  return {
    getUnits: () => units,
    getUnit,
    getUnitStats,
    getItems: () => items,
    getItem,
    getItemStats,
    getTraits: () => traits,
    getTrait,
    getAugments: () => augments,
    getAugment,
    getComps,
    getComp,
    getRelatedCompsForUnit,
    getRelatedCompsForItem,
    getRelatedUnitsForTrait,
    getRelatedUnitsForItem,
    getDataSummary: () => ({ units: units.length, traits: traits.length, items: items.length, augments: augments.length }),
  }
}

export { normalizeId }
