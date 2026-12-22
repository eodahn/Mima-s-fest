import { Link } from 'react-router-dom'
import { useActiveCampaign } from '../../campaigns/campaigns'

export function AnnouncementBar() {
  const { announcement: a } = useActiveCampaign()
  return (
    <div className="bg-deep-space px-4 py-2 text-center text-sm text-lunar">
      <span>{a.text}</span>
      {a.cta && (
        <Link to={a.cta.to} className="ml-2 font-semibold text-solar underline underline-offset-4">{a.cta.label}</Link>
      )}
    </div>
  )
}
