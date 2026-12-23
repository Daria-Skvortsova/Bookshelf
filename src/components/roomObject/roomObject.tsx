import React from 'react'
import type { RoomItem } from '../../types/room'
import { Image } from 'react-konva'
import useImage from 'use-image'

type RoomObjectProps = {
    item: RoomItem
    canvasSize: { width: number; height: number }
    onSelect: () => void
    onChange: (item: RoomItem) => void
}

function RoomObject({ item, canvasSize, onSelect, onChange }: RoomObjectProps) {
    const [image] = useImage(item.assetId)
    const wallHeight = canvasSize.height * 0.7
    

    const layouts = {
        walls: {
            x: 0,
            y: 0,
            width: canvasSize.width,
            height: wallHeight,
        },
        ceiling:{
          x: 0,
            y: 0,
            width: canvasSize.width,
            height: wallHeight,
        },
        floor: {
            x: 0,
            y: wallHeight,
            width: canvasSize.width,
            height: canvasSize.height - wallHeight,
        },
        furniture: {
            x: item.x,
            y: item.y,
            width: item.width,
            height: item.height,
        },
        decor: {
            x: item.x,
            y: item.y,
            width: item.width,
            height: item.height,
        },
    }

    if (!image) return null

    return (
        <Image
  id={item.id}
  image={image}
  {...layouts[item.layer]}
  draggable={
    item.layer === 'furniture' || item.layer === 'decor'
  }
  onClick={onSelect}
  onTap={onSelect}
  onDragStart={onSelect}
  onDragEnd={event => {
    onChange({
      ...item,
      x: event.target.x(),
      y: event.target.y(),
    })
  }}
  onTransformEnd={event => {
    const node = event.target

    const width = Math.max(20, node.width() * node.scaleX())
    const height = Math.max(20, node.height() * node.scaleY())

    node.scaleX(1)
    node.scaleY(1)

    onChange({
      ...item,
      x: node.x(),
      y: node.y(),
      width,
      height,
    })
  }}
/>
    )
}

export default RoomObject