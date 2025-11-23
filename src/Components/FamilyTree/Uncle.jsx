import React from 'react'
import Cousin from './Cousin'

function Uncle() {
  return (
    <div>
        <h3>Uncle</h3>
        <section className='flex'>
           <Cousin name='Rafsan'></Cousin> 
           <Cousin name='Japsha'></Cousin>
        </section>
    </div>
  )
}

export default Uncle    