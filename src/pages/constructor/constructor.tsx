import React, { useEffect, useState } from 'react'
import Navigation from '../../components/navigation/navigation'
import Button from '../../components/button/button'
import '../constructor/constructor.css'
import RoomCanvas from '../../components/roomCanvas/roomCanvas'
import { type RoomAppearance, type CanvasSize, type CategoryAsset, type RoomItem } from '../../types/room'
import { useNavigate } from 'react-router-dom'
import ConstructorItem from '../../components/object/constructorItem'
import Category from '../../components/category/category'

function Constructor() {
  const [items, setItems] = useState<RoomItem[]>([])
  const [canvasSize, setCanvasSize] = useState<CanvasSize | null>(null)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [categoryItems, setCategoryItems] = useState<CategoryAsset[]>([])
  const [roomAppearance, setRoomAppearance] = useState<RoomAppearance>({
    wallSrc: '',
    floorSrc: '',
    ceilingSrc: ''
  })

  const navigate = useNavigate()
  const categories = [
    { title: 'Шкафы', iconTitle: 'bookshelves' },
    { title: 'Кресла', iconTitle: 'armchair' },
    { title: 'Стены', iconTitle: 'walls' },
    { title: 'Потолок', iconTitle: 'ceiling' },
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

  function addItem(assetId: string, x: number, y: number) {
    const category = assetId.split('/')[2]
    let layer: RoomItem['layer'] = 'furniture'
    if (
      category === 'walls' ||
      category === 'floor' ||
      category === 'ceiling' ||
      category === 'decor'
    ) {
      layer = category
    }

    const newItem = {
      id: crypto.randomUUID(),
      assetId,
      x,
      y,
      layer,
      width: layer === 'decor' ? 60 : 100,
      height: layer === 'decor' ? 60 : 100,
    }
    if (category === 'walls') {
      setRoomAppearance(previous => ({
        ...previous,
        wallSrc: assetId,
      }))
    }
    else if (category === 'floor') {
      setRoomAppearance(previous => ({
        ...previous,
        floorSrc: assetId,
      }))
    }
    else if (category === 'ceiling') {
      setRoomAppearance(previous => ({
        ...previous,
        ceilingSrc: assetId
      }))
    }
    else { setItems(previous => [...previous, newItem]) }
  }

  function deleteItem(delId: string) {
    setItems(previous => previous.filter(item => item.id !== delId))
  }

  function saveRoom(furniture: RoomItem[]) {
    navigate('/account', {
      state: { furniture, canvasSize },
    })
  }

  useEffect(() => {
    if (activeCategory === null) {
      setCategoryItems([])
      return
    }

    const paths = Object.keys(
      import.meta.glob('/public/furniture/*/*.{webp,png,jpg,jpeg,svg}')
    )
    const selectedItems = paths.filter(path => path.startsWith(`/public/furniture/${activeCategory}/`)
    ).map(path => ({
      id: path,
      src: path.replace(/^\/public/, ''),
    }))

    setCategoryItems(selectedItems)

  }, [activeCategory])
  return (
    <div className='constructor-page'>
      <Navigation></Navigation>
      <div className='constructor-actions'>
        <Button disabled>Шаблон</Button>
        <Button disabled>Сбросить</Button>
        <Button variant='secondary' onClick={() => { saveRoom(items) }}>Сохранить</Button>
      </div>
      <div className='constructor-content'>
        <div className='room-customization-panel'>
          {categories.map(category => (
            <Category
              key={category.iconTitle}
              title={category.title}
              iconTitle={category.iconTitle}
              isOpen={activeCategory === category.iconTitle}
              onClick={() => setActiveCategory(previous => previous === category.iconTitle ? null : category.iconTitle)} />
          ))}
        </div>
        <div className='personal-room'>
          <RoomCanvas items={items}
            roomAppearance={roomAppearance}
            isDraggable={true}
            onAddItem={addItem}
            onUpdateItem={updateItem}
            onDeleteItem={deleteItem}
            originalSize={canvasSize}
            onSizeChange={setCanvasSize} />
        </div>
        <div className='room-setting-panel'>

        </div>
      </div>
      {activeCategory &&
        <div className="category-content">
          {
            categoryItems && categoryItems.map(item => (
              <ConstructorItem key={item.id} assetId={item.src} />
            ))
          }
        </div>
      }
    </div>
  )
}

export default Constructor