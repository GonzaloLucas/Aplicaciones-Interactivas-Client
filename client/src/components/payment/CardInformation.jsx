import React from 'react'

export default function CardInformation() {
  return (
    <div>
        <h2>Información de la tarjeta</h2>
        <input type="text" placeholder="Número de tarjeta" />
        <input type="text" placeholder="Nombre del titular" />
        <input type="text" placeholder="Fecha de vencimiento (MM/AA)" />
        <input type="text" placeholder="CVV" />
    </div>
  )
}
