import React from 'react'

export default function PaymentMethod({ method, icon, onClick }) {
  return (
    <button onClick={onClick}>
        <h3>{method}</h3>
        <p>{icon}</p>
    </button>
  )
}
