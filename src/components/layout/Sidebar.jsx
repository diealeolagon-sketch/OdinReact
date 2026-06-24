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

const navItems = [
  { label: 'Inicio', icon: MdOutlineSpaceDashboard },
  { label: 'Usuarios', icon: MdOutlineSupervisorAccount, hasChevron: true },
  { label: 'Sedes', icon: MdOutlineCorporateFare, isFocused: true },
  { label: 'Dependencias', icon: MdOutlineBusiness },
  { label: 'Seguridad', icon: MdOutlineAdminPanelSettings },
  { label: 'Radicación', icon: MdOutlineAssignmentTurnedIn, isActive: true },
  { label: 'Consulta y seguimiento', icon: MdOutlineManageSearch },
  { label: 'Gestión de trámies', icon: MdOutlineFactCheck },
  { label: 'Reportes', icon: MdOutlineAssessment },
]

function Sidebar() {
  return (
    <aside className="flex w-full flex-col justify-between bg-[#f8f8f8] px-[20px] py-[18px] lg:h-[852px] lg:w-[317px] lg:shrink-0">
      <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-[7px] lg:overflow-visible">
        {navItems.map(({ hasChevron, icon: Icon, isActive, isFocused, label }) => (
          <button
            className={`flex h-[43px] min-w-max items-center gap-[14px] px-[11px] text-left font-inter text-[17px] font-medium leading-none tracking-[0.2px] transition-colors lg:w-full ${
              isActive
                ? 'rounded-lg bg-[#cfe8c3] text-[#39a900]'
                : 'text-black hover:bg-white'
            } ${isFocused ? 'border border-black' : 'border border-transparent'}`}
            key={label}
            type="button"
          >
            <Icon className={`size-6 shrink-0 ${isActive ? 'text-[#39a900]' : 'text-black'}`} />
            <span className="flex-1 whitespace-nowrap">{label}</span>
            {hasChevron && <MdKeyboardArrowRight className="size-5 shrink-0" />}
          </button>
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
