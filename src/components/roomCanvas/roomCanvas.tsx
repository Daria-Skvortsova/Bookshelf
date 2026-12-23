import { useEffect, useRef, useState } from 'react'
import { Stage, Rect, Layer, Transformer } from 'react-konva'
import Konva from 'konva'
import { type CanvasSize, type RoomAppearance, type RoomItem } from '../../types/room'
import RoomObject from '../roomObject/roomObject'
import RoomBackground from '../roomBackground/roomBackground'

type RoomCanvasProps = {
    items: RoomItem[]
    isDraggable: boolean
    originalSize?: CanvasSize | null
    roomAppearance: RoomAppearance
    onSizeChange?: (size: CanvasSize) => void
    onAddItem: (assetId: string, x: number, y: number) => void
    onUpdateItem: (item: RoomItem) => void
    onDeleteItem: (delId: string) => void
}


function RoomCanvas({ items, isDraggable, originalSize, roomAppearance, onSizeChange, onAddItem, onUpdateItem, onDeleteItem }: RoomCanvasProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const stageRef = useRef<Konva.Stage>(null)
    const [size, setSize] = useState({ width: 0, height: 0 })
    const [selectedId, setSelectedId] = useState<string | null>(null)
    const transformerRef = useRef<Konva.Transformer>(null)


    useEffect(() => {
        const node = selectedId
            ? stageRef.current?.findOne(`#${selectedId}`)
            : null

        transformerRef.current?.nodes(node ? [node] : [])
    }, [selectedId, items])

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
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Delete' || event.key === 'Backspace') {
                if (selectedId !== null) {
                    onDeleteItem(selectedId)
                    setSelectedId(null)
                }
            }
        }
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        }
    }, [selectedId])

    useEffect(() => {
        if (!originalSize && size.width > 0 && size.height > 0) {
            onSizeChange?.(size)
        }
    }, [originalSize, size, onSizeChange])
    function renderItems(layer: RoomItem['layer']) {
        return items
            .filter(item => item.layer === layer)
            .map(item => (
                <RoomObject
                    key={item.id}
                    item={item}
                    canvasSize={sceneSize}
                    onSelect={() => setSelectedId(item.id)}
                    onChange={onUpdateItem}
                />
            ))
    }

    const sceneSize = originalSize ?? size

    const scale = sceneSize.width > 0 && sceneSize.height > 0 ? Math.min(
        size.width / sceneSize.width,
        size.height / sceneSize.height
    ) : 1
    return (
        <div ref={containerRef} style={{ width: '100%', height: '100%', display: 'flex',
    justifyContent: 'center',
    alignItems: 'center', }}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
                event.preventDefault()
                const assetId = event.dataTransfer.getData('text/plain')
                const stage = stageRef.current

                if (!stage || !assetId) return

                stage.setPointersPositions(event.nativeEvent)
                const point = stage.getRelativePointerPosition()
                if (!point) return
                onAddItem(assetId, point.x, point.y)
            }}

        >
            <Stage width={sceneSize.width * scale}
                height={sceneSize.height * scale} ref={stageRef} scaleX={scale}
                scaleY={scale}
                onPointerDown={event => {
                    if (event.target === event.target.getStage()) {
                        setSelectedId(null)
                    }
                }}
            >
                <Layer listening={false}>
                    {sceneSize &&
                    <RoomBackground canvasSize={sceneSize} roomAppearance={roomAppearance}></RoomBackground>}
                </Layer>
                <Layer listening={isDraggable}>
                    {renderItems('furniture')}
                    {renderItems('decor')}

                    <Transformer
                        ref={transformerRef}
                        rotateEnabled={false}
                        flipEnabled={false}
                        boundBoxFunc={(oldBox, newBox) => {
                            if (newBox.width < 20 || newBox.height < 20) {
                                return oldBox
                            }

                            return newBox
                        }}
                    />
                </Layer>

            </Stage>
        </div>
    )
}

export default RoomCanvas