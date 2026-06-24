import { useState } from 'react'

const tabs = [
  'Radicación de Entrada',
  'Radicación de Salida',
  'Radicación Interna',
  'PQRS',
]

function Hero() {
  const [activeTab, setActiveTab] = useState('Radicación de Salida')

  return (
    <section className="flex w-full flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col">
        <h2 className="max-w-[330px] font-inter text-[30px] font-bold uppercase leading-[1.08] tracking-normal text-[#333]">
          Módulo de Radicación
        </h2>
        <p className="-mt-1 font-roboto text-base font-bold leading-none text-[rgba(51,51,51,0.6)]">
          Gestión institucional de documentos SENA
        </p>
      </div>

      <div className="flex w-full overflow-x-auto border-b border-[rgba(190,202,188,0.35)] lg:max-w-[796px]">
        {tabs.map((tab) => {
          const isActive = tab === activeTab

          return (
            <button
              className={`h-[47px] shrink-0 border-b-2 px-6 font-inter text-sm leading-5 transition-colors ${
                isActive
                  ? 'rounded-t-lg border-odin-dark bg-[rgba(0,95,43,0.05)] font-semibold text-odin-dark'
                  : 'border-transparent font-medium text-[#3f493f] hover:bg-slate-50'
              }`}
              key={tab}
              onClick={() => setActiveTab(tab)}
              type="button"
            >
              {tab}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default Hero
