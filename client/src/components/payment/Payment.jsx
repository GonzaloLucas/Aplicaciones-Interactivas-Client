import React from 'react'
import PaymentMethodList from './PaymentMethodList';
import BillingAddress from './BillingAddress';
import CardInformation from './CardInformation';
import {useState} from 'react';

export default function Payment() {
    const [selectedMethod, setSelectedMethod] = useState(null);

  return (
    <div>
        <PaymentMethodList/>
        <BillingAddress/>
        <CardInformation/>
    </div>
  )
}
