import React from 'react'

export default function PaymentMethod({ method, icon }) {
  return (
    <button>
        <h3>{method}</h3>
        <p>{icon}</p>
    </button>
  )
}
