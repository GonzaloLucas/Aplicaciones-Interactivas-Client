import React from 'react'
import PaymentMethodList from './PaymentMethodList';
import BillingAddress from './BillingAddress';
import CardInformation from './CardInformation';
import {useState} from 'react';

export default function Payment() {
    const [selectedMethod, setSelectedMethod] = useState('card');

  return (
    <div>
        <PaymentMethodList onClick={setSelectedMethod}/>
        {selectedMethod === 'card' && <><BillingAddress/> <CardInformation/></>}
        {selectedMethod === 'mp' && <p>Mercado Pago conectado</p>}
        
    </div>
  )
}
