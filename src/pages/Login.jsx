import { useState } from 'react'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'
import SenaLogo from '../components/common/SenaLogo.jsx'

function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/')
  }

  return (
    <main className="min-h-screen bg-white px-6 text-[#333]">
      <section className="mx-auto flex w-full max-w-[445px] flex-col items-center pt-[clamp(88px,18vh,194px)]">
        <SenaLogo className="h-[205px] w-[210px]" />

        <h1 className="mt-[42px] text-center font-inter text-[30px] font-extrabold uppercase leading-9 tracking-[-0.4px] text-[#27313a]">
          Inicio de sesión
        </h1>
        <p className="mt-[13px] max-w-[390px] text-center font-inter text-sm font-semibold capitalize leading-[17px] text-[#a6a6a6]">
          Introduce Tu Correo Electrónico Y Contraseña Para Iniciar Sesión.
        </p>

        <form className="mt-[91px] w-full" onSubmit={handleSubmit}>
          <label className="block">
            <span className="font-inter text-base font-extrabold leading-none text-[#333]">
              Correo Electrónico
            </span>
            <input
              autoComplete="email"
              className="mt-2 h-[49px] w-full rounded-md border border-[#dddddd] bg-white px-3 font-inter text-xs font-medium text-[#333] outline-none transition-colors placeholder:text-[#c8c8c8] focus:border-[#39a900]"
              placeholder="nombre@ejemplo.com"
              type="email"
            />
          </label>

          <label className="mt-[24px] block">
            <span className="font-inter text-base font-extrabold leading-none text-[#333]">
              Contraseña
            </span>
            <span className="mt-2 flex h-[49px] w-full items-center rounded-md border border-[#dddddd] bg-white px-3 transition-colors focus-within:border-[#39a900]">
              <input
                autoComplete="current-password"
                className="h-full flex-1 bg-transparent font-inter text-xs font-medium text-[#333] outline-none placeholder:text-[#c8c8c8]"
                placeholder="********"
                type={showPassword ? 'text' : 'password'}
              />
              <button
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                className="ml-3 grid size-6 place-items-center text-[#9d9d9d] transition-colors hover:text-[#39a900]"
                onClick={() => setShowPassword((currentValue) => !currentValue)}
                type="button"
              >
                {showPassword ? (
                  <MdVisibilityOff className="size-5" />
                ) : (
                  <MdVisibility className="size-5" />
                )}
              </button>
            </span>
          </label>

          <button
            className="mx-auto mt-[23px] block font-inter text-[13px] font-extrabold leading-none text-[#6aa01a] transition-colors hover:text-[#39a900]"
            type="button"
          >
            ¿Olvidaste Tu Contraseña?
          </button>

          <button
            className="mt-[29px] h-[50px] w-full rounded-md bg-[#5ea516] font-inter text-sm font-extrabold leading-none text-white transition-colors hover:bg-[#519111]"
            type="submit"
          >
            Iniciar sesión
          </button>
        </form>
      </section>
    </main>
  )
}

export default Login
