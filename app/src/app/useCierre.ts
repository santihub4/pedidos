import { useRef, type RefObject } from 'react'

export const iguales = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

/**
 * Cierre de un formulario en <dialog>: si hay cambios sin guardar, pregunta antes.
 * Tocar afuera solo cuenta si el toque también empezó afuera, así seleccionar
 * texto y soltar el mouse fuera del formulario no lo cierra.
 */
export function useCierre(dialogo: RefObject<HTMLDialogElement | null>, hayCambios: boolean) {
  const empezoAfuera = useRef(false)

  /** Cierra sin preguntar: después de guardar o borrar. */
  const cerrar = () => {
    const d = dialogo.current
    if (!d?.open || d.hasAttribute('inert')) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return d.close()
    // Baja antes de cerrarse; inert evita que un segundo toque guarde dos veces.
    d.setAttribute('inert', '')
    d.classList.add('cerrando')
    setTimeout(() => d.close(), 160)
  }
  /** Cierra a pedido del usuario. */
  const pedirCierre = () => {
    if (!hayCambios || confirm('Hay cambios sin guardar. ¿Salir igual?')) cerrar()
  }

  const eventos = {
    onPointerDown: (e: React.PointerEvent) => { empezoAfuera.current = e.target === dialogo.current },
    onClick: (e: React.MouseEvent) => {
      if (empezoAfuera.current && e.target === dialogo.current) pedirCierre()
      empezoAfuera.current = false
    },
    // Tecla Escape y botón "atrás" de Android.
    onCancel: (e: React.SyntheticEvent) => {
      if (e.target !== dialogo.current) return
      e.preventDefault()
      pedirCierre()
    },
  }
  return { cerrar, pedirCierre, eventos }
}
