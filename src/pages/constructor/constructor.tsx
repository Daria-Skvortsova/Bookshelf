import React, { useState } from 'react'
import Navigation from '../../components/navigation/navigation'
import Button from '../../components/button/button'
import '../constructor/constructor.css'
import ConstructorCategory from '../../components/category/constructorCategory'
import RoomCanvas from '../../components/roomCanvas/roomCanvas'
import  { type CanvasSize, type RoomItem} from '../../types/room'
import { useNavigate } from 'react-router-dom'

function Constructor() {
const [items, setItems] = useState<RoomItem[]>([])
const [canvasSize, setCanvasSize] = useState<CanvasSize | null>(null)

const navigate = useNavigate()
const categories = [
  { title: 'Шкафы', iconTitle: 'bookshelves' },
  { title: 'Кресла', iconTitle: 'armchair' },
  { title: 'Стены', iconTitle: 'walls' },
  { title: 'Пол', iconTitle: 'floor' },
  { title: 'Окна', iconTitle: 'windows' },
  { title: 'Свет', iconTitle: 'light' },
  { title: 'Растения', iconTitle: 'plants' },
  { title: 'Декор', iconTitle: 'decor' },
]
function updateItem(updatedItem: RoomItem) {
  setItems(previous =>
    previous.map(item =>
      item.id === updatedItem.id ? updatedItem : item
    )
  )
}

function addItem(assetId: string, x: number, y: number){
  const category = assetId.split('/')[2]
  let layer: RoomItem['layer'] = 'furniture'
  if (
    category === 'walls' ||
    category === 'floor' ||
    category === 'decor'
  ) {
    layer = category
  }

  const newItem ={
    id:crypto.randomUUID(),
    assetId,
    x,
    y,
    layer,
    width: layer === 'decor' ? 60 : 100,
    height: layer === 'decor' ? 60 : 100,
  }

  setItems(previous => [...previous,newItem] )
}

function deleteItem(delId:string){
  setItems(previous => previous.filter(item => item.id !== delId))
}

function saveRoom(furniture: RoomItem[]){
  navigate('/account',{
    state: {furniture, canvasSize},
  })
}
  return (
    <div className='constructor-page'>
      <Navigation></Navigation>
      <div className='constructor-actions'>
        <Button disabled>Шаблон</Button>
        <Button disabled>Сбросить</Button>
        <Button onClick={() => {saveRoom(items)}}>Сохранить</Button>
      </div>
      <div className='constructor-content'>
        <div className='room-customization-panel'>
          <h3>Конструктор полки</h3>
          <hr />
          {categories.map(category =>(
            <ConstructorCategory 
            key={category.iconTitle}
            title={category.title} 
            iconTitle={category.iconTitle}/>
          ))}
        </div>
        <div className='personal-room'>
          <RoomCanvas items={items}
            isDraggable={true}
            onAddItem={addItem}
            onUpdateItem={updateItem}
            onDeleteItem={deleteItem}
            originalSize={canvasSize}
            onSizeChange={setCanvasSize}/>
        </div>
      </div>
    </div>
  )
}

export default Constructor