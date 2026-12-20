import { useEffect, useRef, useState } from 'react'
import { Stage, Rect, Layer } from 'react-konva'
import Konva from 'konva'
import { type RoomItem } from '../../types/room'
import RoomObject from '../roomObject'

type RoomCanvasProps = {
    items: RoomItem[]
    onAddItem: (assetId: string, x: number, y: number) => void
}

const assetImages: Record<string, string> = {
    test: '/logo/logo_3.svg',
}

function RoomCanvas({ items, onAddItem }: RoomCanvasProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const stageRef = useRef<Konva.Stage>(null)
    const [size, setSize] = useState({ width: 0, height: 0 })

    useEffect(() => {
        const element = containerRef.current
        if (!element) return

        const observer = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect
            setSize({ width, height })
        })

        observer.observe(element)

        return () => observer.disconnect()
    }, [])

    return (
        <div ref={containerRef} style={{ width: '100%', height: '100%' }}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
                event.preventDefault()
                const assetId = event.dataTransfer.getData('text/plain')
                console.log(assetId)
                const stage = stageRef.current

                if (!stage || !assetId) return

                stage.setPointersPositions(event.nativeEvent)
                const point = stage.getPointerPosition()
                if (!point) return
                onAddItem(assetId, point.x, point.y)
            }}
        >
            <Stage width={size.width} height={size.height} ref={stageRef}>
                <Layer>
                    {
                        items.map(item => (
                            <RoomObject key={item.id} item={item} />
                        ))
                        }
                </Layer>

            </Stage>
        </div>
    )
}

export default RoomCanvas