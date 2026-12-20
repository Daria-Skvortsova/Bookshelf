import React, { useState } from 'react'
import Navigation from '../../../components/navigation/navigation'
import Button from '../../../components/button/button'
import '../constructor/constructor.css'
import ConstructorCategory from './constructorCategory'
import RoomCanvas from '../../../components/roomCanvas/roomCanvas'
import  { type RoomItem} from '../../../types/room'

function Constructor() {
const [items, setItems] = useState<RoomItem[]>([])


function addItem(assetId: string, x: number, y: number){
  const newItem ={
    id:crypto.randomUUID(),
    assetId,
    x,
    y,
  }

  setItems(previous => [...previous,newItem] )
}
  return (
    <div className='constructor-page'>
      <Navigation></Navigation>
      <div className='constructor-actions'>
        <Button>Сохранить</Button>
      </div>
      <div className='constructor-content'>

        <div className='room-customization-panel'>
          <h3>Конструктор полки</h3>
          <hr />
          <ConstructorCategory title="Шкафы" iconTitle='bookshelves'/>
          <ConstructorCategory title="Кресла" iconTitle='armchair'/>
          <ConstructorCategory title='Стены' iconTitle='walls'/>
          <ConstructorCategory title='Пол' iconTitle='floor'/>
          <ConstructorCategory title='Окна' iconTitle='windows'/>
          <ConstructorCategory title='Свет' iconTitle='light'/>
          <ConstructorCategory title='Растения' iconTitle='plants'/>
          <ConstructorCategory title='Декор' iconTitle='decor'/>
        </div>
        <div className='personal-room'>
          <RoomCanvas items={items} onAddItem={addItem}/>
        </div>
      </div>
    </div>
  )
}

export default Constructor