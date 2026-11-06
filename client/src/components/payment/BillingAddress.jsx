import React from 'react'

export default function BillingAddress() {
  return (
    <div>
        <h2>Dirección de facturación</h2>
        <input type="text" placeholder="Provincia" />
        <input type="text" placeholder="Ciudad" />
        <input type="text" placeholder="Código postal" />
    </div>
  )
}
