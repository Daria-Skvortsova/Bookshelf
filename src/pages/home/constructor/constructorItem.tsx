import React from 'react'
import './constructorItem.css'

type ConstructorItemProps ={
  assetId:string

}

function ConstructorItem({assetId}:ConstructorItemProps) {
  return (
    <div draggable
    onDragStart={(event) => {
    event.dataTransfer.setData('text/plain', assetId)
}}
    >
      <img src='/logo/logo_3.svg' draggable={false}/>
      <p>Название</p>
    </div>
  )
}

export default ConstructorItem