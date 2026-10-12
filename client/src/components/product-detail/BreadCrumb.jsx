import React from 'react'

export default function BreadCrumb({ category, productName }) {
  return (
    <div>{category} - {productName}</div>
  )
}
