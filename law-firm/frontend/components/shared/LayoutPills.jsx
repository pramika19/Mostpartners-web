import ChoicePill from './ChoicePill.jsx'

export const ACHIEVE_LAYOUTS = [
  { id: 'matrix', label: 'Matrix' },
  { id: 'selector', label: 'Selector' },
  { id: 'original', label: 'Original' },
]
export const WORK_LAYOUTS = [
  { id: 'split', label: 'Split' },
  { id: 'curve', label: 'Curve' },
]
export const ACHIEVE_IDS = ACHIEVE_LAYOUTS.map((o) => o.id)
export const WORK_IDS = WORK_LAYOUTS.map((o) => o.id)

// Section layout switches
export default function LayoutPills({ achieve, setAchieve, work, setWork }) {
  return (
    <>
      <ChoicePill className="aud-layout" label="Achieve" aria="What We Help You Achieve layout" options={ACHIEVE_LAYOUTS} value={achieve} onChange={setAchieve} />
      <ChoicePill className="aud-layout" label="How we work" aria="How We Work layout" options={WORK_LAYOUTS} value={work} onChange={setWork} />
    </>
  )
}
