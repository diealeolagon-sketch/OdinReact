import {
  MdOutlineAdminPanelSettings,
  MdKeyboardArrowRight,
  MdOutlineAssessment,
  MdOutlineAssignmentTurnedIn,
  MdOutlineBusiness,
  MdOutlineCorporateFare,
  MdOutlineFactCheck,
  MdOutlineManageSearch,
  MdOutlineSettings,
  MdOutlineSpaceDashboard,
  MdOutlineSupervisorAccount,
} from 'react-icons/md'
import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Inicio', icon: MdOutlineSpaceDashboard, path: '/' },
  { label: 'Usuarios', icon: MdOutlineSupervisorAccount, path: '/usuarios' },
  { label: 'Sedes', icon: MdOutlineCorporateFare, path: '/sedes' },
  { label: 'Dependencias', icon: MdOutlineBusiness, path: '/dependencias' },
  { label: 'Seguridad', icon: MdOutlineAdminPanelSettings },
  { label: 'Radicación', icon: MdOutlineAssignmentTurnedIn, path: '/radicacion' },
  { label: 'Consulta y seguimiento', icon: MdOutlineManageSearch },
  { label: 'Gestión de trámites', icon: MdOutlineFactCheck, path: '/tramites' },
  { label: 'Estados', icon: MdOutlineFactCheck, path: '/estados' },
  { label: 'Reportes', icon: MdOutlineAssessment },
]

function Sidebar() {
  return (
    <aside className="flex w-full flex-col justify-between bg-[#f8f8f8] px-[20px] py-[18px] lg:h-[852px] lg:w-[317px] lg:shrink-0">
      <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-[7px] lg:overflow-visible">
        {navItems.map(({ hasChevron, icon: Icon, isFocused, label, path }) => (
          path ? (
            <NavLink
              className={({ isActive }) => `flex h-[43px] min-w-max items-center gap-[14px] px-[11px] text-left font-inter text-[17px] font-medium leading-none tracking-[0.2px] transition-colors lg:w-full ${
                isActive ? 'rounded-lg bg-[#cfe8c3] text-[#39a900]' : 'text-black hover:bg-white'
              } ${isFocused ? 'border border-black' : 'border border-transparent'}`}
              end={path === '/'}
              key={label}
              to={path}
            >
              {({ isActive }) => <><Icon className={`size-6 shrink-0 ${isActive ? 'text-[#39a900]' : 'text-black'}`} /><span className="flex-1 whitespace-nowrap">{label}</span>{hasChevron && <MdKeyboardArrowRight className="size-5 shrink-0" />}</>}
            </NavLink>
          ) : (
            <button className="flex h-[43px] min-w-max items-center gap-[14px] border border-transparent px-[11px] text-left font-inter text-[17px] font-medium leading-none tracking-[0.2px] text-black lg:w-full" key={label} type="button">
              <Icon className="size-6 shrink-0" /><span className="flex-1 whitespace-nowrap">{label}</span>{hasChevron && <MdKeyboardArrowRight className="size-5 shrink-0" />}
            </button>
          )
        ))}
      </nav>
      <button
        className="hidden h-[43px] items-center gap-[14px] px-[11px] text-left font-inter text-[17px] font-medium leading-none tracking-[0.2px] text-black lg:flex"
        type="button"
      >
        <MdOutlineSettings className="size-6 shrink-0 text-black" />
        <span>Configuración</span>
      </button>
    </aside>
  )
}

export default Sidebar
