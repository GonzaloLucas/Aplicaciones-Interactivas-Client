import React from 'react'
import { base64ToImageSrc } from '../../utils/imagen.js';

export default function ImagenChica({ file }) {

    const imagen = base64ToImageSrc(file);

  return (
    <button>
      <img src={imagen} alt="ImagenChica" />
    </button>
  )
}
