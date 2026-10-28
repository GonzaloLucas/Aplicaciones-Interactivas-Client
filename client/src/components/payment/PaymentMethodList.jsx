import React from 'react'
import PaymentMethod from './PaymentMethod';

export default function PaymentMethodList({ onClick }) {
  return (
    <div>
        <h2>Añade tu información de pago</h2>
      <PaymentMethod method="Tarjeta de Crédito" icon="💳" onClick={() => onClick('card')} />
      <PaymentMethod method="Mercado Pago" icon="🏦" onClick={() => onClick('mp')} />
    </div>
  )
}
