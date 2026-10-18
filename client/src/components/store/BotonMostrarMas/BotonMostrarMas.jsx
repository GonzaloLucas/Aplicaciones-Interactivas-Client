import React from 'react'
import './BotonMostrarMas.css'

export default function BotonMostrarMas({ mostrarMas, setMostrarMas }) {
  return (
      <button type="button" className="product-explorer-mainpage-boton" onClick={setMostrarMas}>
        {mostrarMas ? 'Mostrar menos' : 'Mostrar más'}
      </button>
  )
}
