import ChoicePill from './ChoicePill.jsx'

export const ACHIEVE_LAYOUTS = [
  { id: 'selector', label: 'Selector' },
  { id: 'original', label: 'Original' },
]
export const ACHIEVE_IDS = ACHIEVE_LAYOUTS.map((o) => o.id)

// What We Help You Achieve layout switch
export default function LayoutPills({ achieve, setAchieve }) {
  return (
    <ChoicePill className="aud-layout" label="Achieve" aria="What We Help You Achieve layout" options={ACHIEVE_LAYOUTS} value={achieve} onChange={setAchieve} />
  )
}
