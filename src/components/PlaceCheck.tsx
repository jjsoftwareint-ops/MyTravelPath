import { placeCheckKey, placeName, togglePlaceCheck, usePlaceChecks } from '../placeChecks'

// The checkbox at the right end of a location line on a path page. What a tick means (been there, want to go)
// is up to the visitor; locations can be ticked in any order.
export default function PlaceCheck({ cityId, pathId, line }: { cityId: string; pathId: string; line: string }) {
  const key = placeCheckKey(cityId, pathId, line)
  const on = usePlaceChecks().includes(key)
  return (
    <label className="place-check">
      <input type="checkbox" checked={on} onChange={() => togglePlaceCheck(key)} aria-label={`Tick ${placeName(line)}`} />
    </label>
  )
}
