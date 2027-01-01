import { useEffect, useRef, type ReactNode } from 'react'
import { useCierre } from './useCierre'

type Props = {
  titulo: string
  hayCambios: boolean
  onCerrar: () => void
  onSubmit?: (cerrar: () => void) => void
  children: (cerrar: () => void) => ReactNode
}

/** Panel que sube desde abajo en el celular y aparece centrado en la compu. */
export function Hoja({ titulo, hayCambios, onCerrar, onSubmit, children }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialogo.current?.showModal() }, [])
  const { cerrar, pedirCierre, eventos } = useCierre(dialogo, hayCambios)

  return (
    <dialog ref={dialogo} className="hoja" onClose={onCerrar} {...eventos}>
      <form className="hoja-cuerpo" onSubmit={(e) => { e.preventDefault(); onSubmit?.(cerrar) }}>
        <header className="hoja-cabecera">
          <h2>{titulo}</h2>
          <button type="button" className="btn-icono" onClick={pedirCierre} aria-label="Cerrar">✕</button>
        </header>
        {children(cerrar)}
      </form>
    </dialog>
  )
}
