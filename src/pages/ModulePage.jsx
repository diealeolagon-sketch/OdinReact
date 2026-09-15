import { useEffect, useState } from 'react'
import { MdAdd, MdDeleteOutline, MdEdit, MdSearch } from 'react-icons/md'
import { useParams } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar.jsx'

const moduleConfig = {
  usuarios: {
    title: 'Usuarios',
    subtitle: 'Administra usuarios, roles, dependencias y estado de acceso.',
    storageKey: 'odin-usuarios',
    emptyLabel: 'No hay usuarios registrados.',
    fields: [
      { name: 'name', label: 'Nombre completo', placeholder: 'Ej. Ana Rodríguez' },
      { name: 'email', label: 'Correo electrónico', placeholder: 'usuario@sena.edu.co', type: 'email' },
      { name: 'role', label: 'Rol', type: 'select', options: ['Administrador', 'Radicador', 'Gestor', 'Consulta'] },
      { name: 'dependency', label: 'Dependencia', placeholder: 'Ej. Dirección General' },
      { name: 'active', label: 'Estado', type: 'select', options: ['Activo', 'Inactivo'] },
    ],
    columns: [['name', 'Usuario'], ['email', 'Correo'], ['role', 'Rol'], ['dependency', 'Dependencia'], ['active', 'Estado']],
    initial: [
      { id: 1, name: 'Ana Rodríguez', email: 'ana.rodriguez@sena.edu.co', role: 'Administrador', dependency: 'Dirección General', active: 'Activo' },
      { id: 2, name: 'Carlos Méndez', email: 'carlos.mendez@sena.edu.co', role: 'Gestor', dependency: 'Talento Humano', active: 'Activo' },
    ],
  },
  sedes: {
    title: 'Sedes',
    subtitle: 'Registra las sedes institucionales y su disponibilidad operativa.',
    storageKey: 'odin-sedes',
    emptyLabel: 'No hay sedes registradas.',
    fields: [
      { name: 'name', label: 'Nombre de la sede', placeholder: 'Ej. Sede Central' },
      { name: 'city', label: 'Ciudad', placeholder: 'Ej. Bogotá' },
      { name: 'address', label: 'Dirección', placeholder: 'Dirección de la sede' },
      { name: 'active', label: 'Estado', type: 'select', options: ['Activa', 'Inactiva'] },
    ],
    columns: [['name', 'Sede'], ['city', 'Ciudad'], ['address', 'Dirección'], ['active', 'Estado']],
    initial: [
      { id: 1, name: 'Sede Central', city: 'Bogotá', address: 'Calle 57 # 8-69', active: 'Activa' },
      { id: 2, name: 'Centro de Servicios Financieros', city: 'Bogotá', address: 'Carrera 13 # 65-10', active: 'Activa' },
    ],
  },
  tramites: {
    title: 'Gestión de trámites',
    subtitle: 'Administra los trámites, responsables y estados del expediente.',
    storageKey: 'odin-tramites',
    emptyLabel: 'No hay trámites registrados.',
    fields: [
      { name: 'name', label: 'Nombre del trámite', placeholder: 'Ej. Solicitud de certificado' },
      { name: 'radicado', label: 'Radicado asociado', placeholder: 'Ej. 2026-001234' },
      { name: 'responsible', label: 'Responsable', placeholder: 'Nombre del responsable' },
      { name: 'status', label: 'Estado', type: 'select', options: ['Recibido', 'En proceso', 'Cerrado'] },
    ],
    columns: [
      ['name', 'Trámite'],
      ['radicado', 'Radicado'],
      ['responsible', 'Responsable'],
      ['status', 'Estado'],
    ],
    initial: [
      { id: 1, name: 'Solicitud de información', radicado: '2026-00087', responsible: 'Mesa de ayuda', status: 'En proceso' },
      { id: 2, name: 'Certificación laboral', radicado: '2026-00091', responsible: 'Talento Humano', status: 'Recibido' },
    ],
  },
  estados: {
    title: 'Estados',
    subtitle: 'Define los estados disponibles para el ciclo de vida de un radicado.',
    storageKey: 'odin-estados',
    emptyLabel: 'No hay estados registrados.',
    fields: [
      { name: 'name', label: 'Nombre del estado', placeholder: 'Ej. En revisión' },
      { name: 'description', label: 'Descripción', placeholder: 'Describe cuándo se utiliza' },
      { name: 'active', label: 'Disponibilidad', type: 'select', options: ['Activo', 'Inactivo'] },
    ],
    columns: [['name', 'Estado'], ['description', 'Descripción'], ['active', 'Disponibilidad']],
    initial: [
      { id: 1, name: 'Recibido', description: 'Radicado creado y pendiente de gestión.', active: 'Activo' },
      { id: 2, name: 'En proceso', description: 'La dependencia está gestionando la solicitud.', active: 'Activo' },
      { id: 3, name: 'Cerrado', description: 'La respuesta fue emitida.', active: 'Activo' },
    ],
  },
  dependencias: {
    title: 'Dependencias',
    subtitle: 'Gestiona las áreas responsables de recibir y atender radicados.',
    storageKey: 'odin-dependencias',
    emptyLabel: 'No hay dependencias registradas.',
    fields: [
      { name: 'name', label: 'Nombre de la dependencia', placeholder: 'Ej. Dirección General' },
      { name: 'code', label: 'Código', placeholder: 'Ej. DG' },
      { name: 'email', label: 'Correo de contacto', placeholder: 'dependencia@sena.edu.co', type: 'email' },
      { name: 'active', label: 'Estado', type: 'select', options: ['Activa', 'Inactiva'] },
    ],
    columns: [['name', 'Dependencia'], ['code', 'Código'], ['email', 'Correo'], ['active', 'Estado']],
    initial: [
      { id: 1, name: 'Dirección General', code: 'DG', email: 'direccion@sena.edu.co', active: 'Activa' },
      { id: 2, name: 'Talento Humano', code: 'TH', email: 'talento@sena.edu.co', active: 'Activa' },
      { id: 3, name: 'Formación Profesional', code: 'FP', email: 'formacion@sena.edu.co', active: 'Activa' },
    ],
  },
}

function getInitialForm(fields) {
  return fields.reduce((values, field) => ({ ...values, [field.name]: field.options?.[0] ?? '' }), {})
}

function ModulePage({ moduleKey }) {
  const { module: routeModule } = useParams()
  const module = moduleKey ?? routeModule
  const config = moduleConfig[module] ?? moduleConfig.tramites
  const [items, setItems] = useState(() => {
    const storedItems = window.localStorage.getItem(config.storageKey)
    return storedItems ? JSON.parse(storedItems) : config.initial
  })
  const [formData, setFormData] = useState(() => getInitialForm(config.fields))
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    window.localStorage.setItem(config.storageKey, JSON.stringify(items))
  }, [config.storageKey, items])

  const visibleItems = items.filter((item) =>
    Object.values(item).some((value) => String(value).toLowerCase().includes(search.toLowerCase())),
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!Object.values(formData).every(Boolean)) {
      setMessage('Completa todos los campos para guardar el registro.')
      return
    }

    if (editingId) {
      setItems((currentItems) => currentItems.map((item) => (item.id === editingId ? { ...item, ...formData } : item)))
      setMessage('Registro actualizado correctamente.')
    } else {
      setItems((currentItems) => [...currentItems, { ...formData, id: Date.now() }])
      setMessage('Registro creado correctamente.')
    }
    setFormData(getInitialForm(config.fields))
    setEditingId(null)
  }

  const handleEdit = (item) => {
    setFormData(config.fields.reduce((values, field) => ({ ...values, [field.name]: item[field.name] }), {}))
    setEditingId(item.id)
    setMessage('')
  }

  const handleDelete = (id) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id))
    if (editingId === id) {
      setFormData(getInitialForm(config.fields))
      setEditingId(null)
    }
    setMessage('Registro eliminado.')
  }

  return (
    <div className="flex w-full flex-col lg:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 bg-[#fbfcfb] px-5 py-8 md:px-10 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[1240px]">
          <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-work text-xs font-bold uppercase tracking-[1.5px] text-odin-accent">Administración</p>
              <h1 className="mt-2 font-inter text-3xl font-extrabold capitalize text-[#27313a]">{config.title}</h1>
              <p className="mt-2 max-w-2xl font-inter text-sm text-[#6f7772]">{config.subtitle}</p>
            </div>
            <div className="rounded-xl border border-[#dce8dc] bg-white px-4 py-3 text-right shadow-sm">
              <p className="font-work text-xs uppercase tracking-wider text-[#7c8780]">Registros activos</p>
              <p className="mt-1 font-inter text-2xl font-extrabold text-odin-dark">{items.length}</p>
            </div>
          </header>

          <div className="grid gap-6 xl:grid-cols-[minmax(300px,370px)_1fr]">
            <section className="rounded-2xl border border-[#dce8dc] bg-white p-6 shadow-[0_8px_24px_rgba(0,95,43,0.05)]">
              <div className="flex items-center justify-between">
                <h2 className="font-inter text-lg font-extrabold text-[#27313a]">{editingId ? 'Editar registro' : 'Nuevo registro'}</h2>
                {editingId && <button className="font-inter text-xs font-bold text-odin-accent hover:underline" onClick={() => { setEditingId(null); setFormData(getInitialForm(config.fields)) }} type="button">Cancelar</button>}
              </div>
              <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
                {config.fields.map((field) => (
                  <label className="block" key={field.name}>
                    <span className="font-work text-xs font-bold uppercase tracking-wide text-[#68746c]">{field.label}</span>
                    {field.type === 'select' ? (
                      <select className="mt-2 h-11 w-full rounded-lg border border-[#d9e1da] bg-[#f8faf8] px-3 font-inter text-sm outline-none focus:border-odin-accent focus:ring-2 focus:ring-odin-accent/20" name={field.name} onChange={(event) => setFormData({ ...formData, [field.name]: event.target.value })} value={formData[field.name]}>
                        {field.options.map((option) => <option key={option}>{option}</option>)}
                      </select>
                    ) : (
                      <input className="mt-2 h-11 w-full rounded-lg border border-[#d9e1da] bg-[#f8faf8] px-3 font-inter text-sm outline-none placeholder:text-[#a3aaa5] focus:border-odin-accent focus:ring-2 focus:ring-odin-accent/20" name={field.name} onChange={(event) => setFormData({ ...formData, [field.name]: event.target.value })} placeholder={field.placeholder} type={field.type ?? 'text'} value={formData[field.name]} />
                    )}
                  </label>
                ))}
                <button className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-odin-green font-inter text-sm font-bold text-white transition-colors hover:bg-odin-dark" type="submit">
                  <MdAdd className="size-5" />{editingId ? 'Guardar cambios' : 'Crear registro'}
                </button>
                {message && <p className="font-inter text-xs font-semibold text-odin-dark" role="status">{message}</p>}
              </form>
            </section>

            <section className="min-w-0 rounded-2xl border border-[#dce8dc] bg-white shadow-[0_8px_24px_rgba(0,95,43,0.05)]">
              <div className="flex flex-col gap-4 border-b border-[#edf1ed] p-6 md:flex-row md:items-center md:justify-between">
                <div><h2 className="font-inter text-lg font-extrabold text-[#27313a]">Listado</h2><p className="mt-1 font-inter text-xs text-[#7b857d]">Consulta y administra los registros guardados.</p></div>
                <label className="flex h-10 items-center rounded-lg border border-[#d9e1da] bg-[#f8faf8] px-3 md:w-64"><MdSearch className="size-5 text-[#89948c]" /><input aria-label="Buscar registros" className="min-w-0 flex-1 bg-transparent pl-2 font-inter text-sm outline-none placeholder:text-[#9ba59e]" onChange={(event) => setSearch(event.target.value)} placeholder="Buscar..." value={search} /></label>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] text-left">
                  <thead><tr className="bg-[#f7faf7]">{config.columns.map(([, label]) => <th className="px-6 py-3 font-work text-[11px] font-bold uppercase tracking-wide text-[#77827a]" key={label}>{label}</th>)}<th className="px-6 py-3 text-right font-work text-[11px] font-bold uppercase tracking-wide text-[#77827a]">Acciones</th></tr></thead>
                  <tbody>{visibleItems.map((item) => <tr className="border-t border-[#edf1ed]" key={item.id}>{config.columns.map(([key]) => <td className="max-w-[230px] truncate px-6 py-4 font-inter text-sm text-[#39443d]" key={key}>{item[key]}</td>)}<td className="px-6 py-4"><div className="flex justify-end gap-1"><button aria-label={`Editar ${item.name}`} className="grid size-8 place-items-center rounded-lg text-[#5d7564] hover:bg-[#eef7ed] hover:text-odin-green" onClick={() => handleEdit(item)} type="button"><MdEdit className="size-5" /></button><button aria-label={`Eliminar ${item.name}`} className="grid size-8 place-items-center rounded-lg text-[#8a6969] hover:bg-red-50 hover:text-red-600" onClick={() => handleDelete(item.id)} type="button"><MdDeleteOutline className="size-5" /></button></div></td></tr>)}</tbody>
                </table>
                {visibleItems.length === 0 && <p className="px-6 py-12 text-center font-inter text-sm text-[#7b857d]">{config.emptyLabel}</p>}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ModulePage
