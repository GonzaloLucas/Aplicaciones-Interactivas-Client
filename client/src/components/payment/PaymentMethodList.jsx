import React from 'react'
import PaymentMethod from './PaymentMethod';

export default function PaymentMethodList() {
  return (
    <div>
        <h2>Añade tu información de pago</h2>
      <PaymentMethod method="Tarjeta de Crédito" icon="💳" />
      <PaymentMethod method="Mercado Pago" icon="🏦" />
    </div>
  )
}
