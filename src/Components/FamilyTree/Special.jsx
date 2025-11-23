import React, { useContext } from 'react'
import { AssetContext } from './FamilyTree'

function Special({name, asset}) {

  const newAsset = useContext(AssetContext);

  console.log('new asset', newAsset);
  return (
    <div>
        <h3>Special:{name}</h3>
        <p>Asset: {asset}</p>
        <p>New Asset: {newAsset}</p>
    </div>
  )
}

export default Special