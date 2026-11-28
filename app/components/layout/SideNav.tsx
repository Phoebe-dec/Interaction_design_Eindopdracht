import { Bell, ChartNoAxesColumn, FileCheck, GraduationCap, NotebookText } from 'lucide-react'
import { Link } from 'react-router'
import { Icon } from '../ui/Icon'
import { Avatar } from '../ui/Avatar'
import { NavItem } from './NavItem'

type SideNavProps = {
  unreadCount?: number
}

/** Verticale navigatiebalk links. Figma: "Navigatie". */
export function SideNav({ unreadCount = 0 }: SideNavProps) {
  return (
    <nav className="side-nav" aria-label="Hoofdnavigatie">
      <Link to="/" className="side-nav__logo" aria-label="Home">
        <Icon icon={GraduationCap} size="xl" />
      </Link>

      <div className="side-nav__items">
        <NavItem to="/courses" icon={NotebookText} label="Courses" />
        <NavItem to="/deadlines" icon={FileCheck} label="Deadlines" />
        <NavItem to="/studietijd" icon={ChartNoAxesColumn} label="Studietijd" />
        <NavItem to="/inbox" icon={Bell} label="Inbox" count={unreadCount} />
      </div>

      <Link to="/profiel" className="side-nav__profile" aria-label="Profiel">
        <Avatar src="/images/avatar.jpg" alt="" />
      </Link>
    </nav>
  )
}
