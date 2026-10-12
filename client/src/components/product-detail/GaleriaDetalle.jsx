import React from 'react'
import ImagenGrande from './ImagenGrande'
import ListaImagenesChicas from './ListaImagenesChicas'

export default function GaleriaDetalle({listaImagenes}) {
  return (
    <>
      <ImagenGrande/>
      <ListaImagenesChicas imagenes={listaImagenes} />
    </>
  )
}
