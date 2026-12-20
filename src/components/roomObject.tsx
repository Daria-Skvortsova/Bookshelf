import React from 'react'
import type { RoomItem } from '../types/room'
import { Image } from 'react-konva'
import useImage from 'use-image'

type RoomObjectProps = {
    item: RoomItem
}

const assetImages: Record<string, string> = {
    test: '/logo/logo_3.svg',
}

function RoomObject({ item }: RoomObjectProps) {
    const src = assetImages[item.assetId] ?? ''
    const [image] = useImage(src)

    if (!image) return null
    return (
        <Image
            image={image}
            x={item.x}
            y={item.y}
            width={100}
            height={100}
            draggable
        />
    )
}

export default RoomObject