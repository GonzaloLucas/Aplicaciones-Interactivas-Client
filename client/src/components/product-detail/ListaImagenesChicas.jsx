import React from 'react'
import ImagenChica from './ImagenChica'

export default function ListaImagenesChicas({ imagenes }) {
  return (
   <>
      {
        imagenes.map((imagen)=>(
            <ImagenChica 
            file={imagen.file}
            key={imagen.id}/>
        ))
      }
    </>
  )
}
