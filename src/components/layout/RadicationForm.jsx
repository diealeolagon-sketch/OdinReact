import { useId, useState } from 'react'
import {
  MdClose,
  MdContentCopy,
  MdOutlineCloudUpload,
  MdOutlineDescription,
  MdOutlineFilePresent,
  MdOutlinePerson,
  MdSend,
} from 'react-icons/md'
import FormCard from '../common/FormCard.jsx'
import FormField from '../common/FormField.jsx'

const maxFileSize = 10 * 1024 * 1024

const initialFormData = {
  address: '',
  contact: '',
  dependency: 'Dirección General',
  documentDate: '',
  documentType: 'Oficio',
  identification: '',
  receptionChannel: 'Digital',
  senderName: '',
  subject: '',
}

const documentTypeOptions = ['Oficio', 'Memorando', 'Solicitud', 'Informe', 'Circular']
const receptionChannelOptions = ['Digital', 'Físico', 'Correo electrónico', 'Ventanilla']
const dependencyOptions = [
  'Dirección General',
  'Administrativa',
  'Formación Profesional',
  'Talento Humano',
]

function formatFileSize(fileSize) {
  if (fileSize < 1024 * 1024) {
    return `${Math.max(1, Math.round(fileSize / 1024))} KB`
  }

  return `${(fileSize / (1024 * 1024)).toFixed(1)} MB`
}

function SenderInfoCard({ formData, onFieldChange }) {
  return (
    <FormCard
      className="h-auto p-8 lg:h-[286px] lg:w-[654px]"
      icon={MdOutlinePerson}
      title="Información del Remitente"
    >
      <div className="grid gap-x-6 gap-y-6 md:grid-cols-2">
        <FormField
          autoComplete="name"
          label="Nombre / Razón Social"
          name="senderName"
          onChange={onFieldChange}
          placeholder="Ingrese el nombre completo"
          required
          value={formData.senderName}
        />
        <FormField
          inputMode="numeric"
          label="Número de Identificación"
          name="identification"
          onChange={onFieldChange}
          placeholder="NIT o Cédula"
          required
          uppercase
          value={formData.identification}
        />
        <FormField
          autoComplete="email"
          label="Contacto"
          name="contact"
          onChange={onFieldChange}
          placeholder="Email o Teléfono"
          value={formData.contact}
        />
        <FormField
          autoComplete="street-address"
          label="Dirección"
          name="address"
          onChange={onFieldChange}
          placeholder="Dirección física"
          value={formData.address}
        />
      </div>
    </FormCard>
  )
}

function DocumentDetailsCard({ formData, onFieldChange }) {
  return (
    <FormCard
      className="h-auto p-8 lg:h-[359px] lg:w-[654px]"
      icon={MdOutlineDescription}
      title="Detalles del Documento"
    >
      <div className="grid gap-x-6 gap-y-6 md:grid-cols-2">
        <FormField
          className="md:col-span-2"
          label="Asunto / Referencia"
          name="subject"
          onChange={onFieldChange}
          placeholder="Resumen del documento"
          required
          value={formData.subject}
        />
        <FormField
          label="Tipo de Documento"
          name="documentType"
          onChange={onFieldChange}
          options={documentTypeOptions}
          uppercase
          value={formData.documentType}
        />
        <FormField
          label="Fecha del Documento"
          name="documentDate"
          onChange={onFieldChange}
          placeholder="mm / dd / yyyy"
          type="date"
          value={formData.documentDate}
        />
        <FormField
          label="Canal de Recepción"
          name="receptionChannel"
          onChange={onFieldChange}
          options={receptionChannelOptions}
          uppercase
          value={formData.receptionChannel}
        />
        <FormField
          label="Dependencia Asignada"
          name="dependency"
          onChange={onFieldChange}
          options={dependencyOptions}
          value={formData.dependency}
        />
      </div>
    </FormCard>
  )
}

function AttachmentsCard({ files, onFileChange, onRemoveFile, uploadError }) {
  const fileInputId = useId()
  const hasFiles = files.length > 0

  return (
    <FormCard
      className="flex h-auto flex-col p-8 lg:h-[650px] lg:w-[548px]"
      icon={MdOutlineFilePresent}
      title="Archivos Adjuntos"
    >
      <label
        className="grid h-[226px] cursor-pointer place-items-center rounded-2xl border border-dashed border-[#d0d0d0] bg-[#f7f7f7] transition-colors hover:border-[#39a900] hover:bg-[#f3faef]"
        htmlFor={fileInputId}
      >
        <input
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="sr-only"
          id={fileInputId}
          multiple
          onChange={onFileChange}
          type="file"
        />
        <span className="flex flex-col items-center text-center">
          <MdOutlineCloudUpload className="size-9 text-[#a8adb4]" />
          <span className="mt-4 font-roboto text-base font-bold leading-none text-[rgba(51,51,51,0.6)]">
            Subir Archivos
          </span>
          <span className="mt-2 font-inter text-[10px] font-medium leading-none text-[#9ca3af]">
            PDF, DOCX (Max 10MB)
          </span>
        </span>
      </label>

      {uploadError && (
        <p className="mt-3 font-inter text-xs font-semibold text-red-600">{uploadError}</p>
      )}

      <div className="mt-6 flex flex-col gap-3">
        {hasFiles ? (
          files.map((file) => (
            <div
              className="flex h-[43px] items-center rounded-xl border border-[#e0e0e0] bg-[#f2f2f2] px-4"
              key={`${file.name}-${file.lastModified}`}
            >
              <MdOutlineDescription className="size-5 shrink-0 text-black" />
              <span className="ml-5 min-w-0 flex-1 truncate font-public-sans text-[10px] font-bold text-[#333]">
                {file.name}
              </span>
              <span className="ml-3 shrink-0 font-public-sans text-[10px] font-bold text-[#9ca3af]">
                {formatFileSize(file.size)}
              </span>
              <button
                aria-label={`Quitar ${file.name}`}
                className="ml-3 grid size-6 shrink-0 place-items-center text-[#9ca3af] transition-colors hover:text-red-500"
                onClick={() => onRemoveFile(file)}
                type="button"
              >
                <MdClose className="size-5" />
              </button>
            </div>
          ))
        ) : (
          <div className="flex h-[43px] items-center rounded-xl border border-[#e0e0e0] bg-[#f2f2f2] px-4">
            <MdOutlineDescription className="size-5 text-black" />
            <span className="ml-5 font-public-sans text-[10px] font-bold text-[#9ca3af]">
              Sin archivos seleccionados
            </span>
          </div>
        )}
      </div>

      <div className="mt-auto hidden w-[238px] border-t border-[#e0e0e0] pt-6 lg:block">
        <p className="font-roboto text-base font-bold leading-none text-[rgba(51,51,51,0.6)]">
          Código Único de Radicación
        </p>
        <div className="mt-4 flex h-[52px] items-center rounded-xl bg-[#f7f7f7] px-4">
          <span className="font-mono text-sm font-bold tracking-[2px] text-black">
            2024-07-SENA-001234-E
          </span>
          <MdContentCopy className="ml-auto size-5 text-[#9ca3af]" />
        </div>
      </div>
    </FormCard>
  )
}

function RadicationActions({ onClear, statusMessage, statusType }) {
  return (
    <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[654px_548px] lg:items-center lg:gap-[30px]">
      <div className="hidden items-center justify-center gap-16 border-t border-[#e0e0e0] pt-3 font-inter text-xs font-medium text-[#b1b1b1] lg:flex">
        <span>Servidor Activo</span>
        <span>Última conexión: 14:32:01</span>
      </div>
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
          <button
            className="h-12 rounded-xl border border-[#39a900] px-9 font-inter text-sm font-medium text-[#39a900] transition-colors hover:bg-[#f3faef]"
            onClick={onClear}
            type="button"
          >
            Limpiar Formulario
          </button>
          <button
            className="flex h-12 items-center justify-center gap-3 rounded-xl bg-[#26a900] px-8 font-inter text-sm font-medium text-white shadow-[0_14px_22px_rgba(245,132,38,0.24)] transition-colors hover:bg-[#1f9300]"
            type="submit"
          >
            <MdSend className="size-5" />
            Radicar Documento
          </button>
        </div>
        {statusMessage && (
          <p
            className={`mt-3 text-right font-inter text-xs font-semibold ${
              statusType === 'error' ? 'text-red-600' : 'text-[#39a900]'
            }`}
            role="status"
          >
            {statusMessage}
          </p>
        )}
      </div>
    </div>
  )
}

function RadicationForm() {
  const [formData, setFormData] = useState(initialFormData)
  const [statusMessage, setStatusMessage] = useState('')
  const [statusType, setStatusType] = useState('success')
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [uploadError, setUploadError] = useState('')

  const handleFieldChange = (event) => {
    const { name, value } = event.target

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }))
    setStatusMessage('')
  }

  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files ?? [])
    const validFiles = selectedFiles.filter((file) => file.size <= maxFileSize)

    setUploadError(
      validFiles.length === selectedFiles.length
        ? ''
        : 'Algunos archivos superan el máximo permitido de 10MB.',
    )
    setUploadedFiles((currentFiles) => [...currentFiles, ...validFiles])
    setStatusMessage('')
    event.target.value = ''
  }

  const handleRemoveFile = (fileToRemove) => {
    setUploadedFiles((currentFiles) =>
      currentFiles.filter((currentFile) => currentFile !== fileToRemove),
    )
    setStatusMessage('')
  }

  const handleClear = () => {
    setFormData({ ...initialFormData })
    setUploadedFiles([])
    setUploadError('')
    setStatusMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatusType('success')
    setStatusMessage(
      `Formulario capturado correctamente. Archivos adjuntos: ${uploadedFiles.length}.`,
    )
  }

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
      <div className="grid gap-[30px] lg:grid-cols-[654px_548px]">
        <div className="flex flex-col gap-[5px]">
          <SenderInfoCard formData={formData} onFieldChange={handleFieldChange} />
          <DocumentDetailsCard formData={formData} onFieldChange={handleFieldChange} />
        </div>
        <AttachmentsCard
          files={uploadedFiles}
          onFileChange={handleFileChange}
          onRemoveFile={handleRemoveFile}
          uploadError={uploadError}
        />
      </div>
      <RadicationActions
        onClear={handleClear}
        statusMessage={statusMessage}
        statusType={statusType}
      />
    </form>
  )
}

export default RadicationForm
