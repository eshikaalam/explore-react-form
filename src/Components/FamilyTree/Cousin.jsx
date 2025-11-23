import React from 'react'
import Special from './Special'
import Friend from './Friend'

function Cousin({name, asset}) {
  return (
    <div>
        <h3>{name}</h3>
        {
          name === 'TomTom' && <Special  asset= {asset}></Special>
        }
        {
          name === 'JoJo Jo' && <Friend></Friend>
        }
    </div>
  )
}

export default Cousin