import React from 'react'
import './constructorItem.css'

type ConstructorItemProps ={
  assetId:string

}

function ConstructorItem({assetId}:ConstructorItemProps) {
  return (
    <div className='item-card'
    draggable={false}
    onDragStart={(event) => {
    event.dataTransfer.setData('text/plain', assetId)
}}
    >
      <img src={assetId}/>
      <p>Название</p>
    </div>
  )
}

export default ConstructorItem