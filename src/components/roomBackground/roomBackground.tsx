import React from 'react'
import { Group, Line, Rect, Image } from 'react-konva';
import type { CanvasSize, RoomAppearance } from '../../types/room';
import useImage from 'use-image';


type RoomBackgroundProps = {
    canvasSize: CanvasSize
    roomAppearance: RoomAppearance

}

function RoomBackground({ canvasSize, roomAppearance }: RoomBackgroundProps) {
    const backWallHeight = canvasSize.height * 0.65
    const backWallWidth = canvasSize.width * 0.83
    const backWallTopY = canvasSize.height * 0.12
    const backWallBottomY = backWallTopY + backWallHeight
    const backWallLeftX = 0
    const backWallRightX = backWallLeftX + backWallWidth

    const [wallImage] = useImage(roomAppearance.wallSrc)
    const [ceilingImage] = useImage(roomAppearance.ceilingSrc)
    const [floorImage] = useImage(roomAppearance.floorSrc)
    const [sideWallImage] = useImage(roomAppearance.wallSrc.replace('/walls/', '/sideWall/'))


    return (
        <Group>
            <Image
                x={backWallLeftX}
                y={backWallTopY}
                width={backWallWidth}
                height={backWallHeight}
                image={wallImage} />
            <Line
                points={[0, 0, canvasSize.width, 0, backWallRightX, backWallTopY, 0, backWallTopY]}
                fillPatternImage={ceilingImage}
                closed />
            <Line
                points={[backWallLeftX, backWallBottomY, backWallRightX, backWallBottomY, canvasSize.width, canvasSize.height, 0, canvasSize.height]}
                fillPatternImage={floorImage}
                closed />

            <Group 
            clipFunc={(obj) =>{
                obj.beginPath();
                obj.moveTo(backWallRightX,backWallTopY);
                obj.lineTo(canvasSize.width,0);
                obj.lineTo(canvasSize.width, canvasSize.height)
                obj.lineTo(backWallRightX,backWallBottomY)
                obj.closePath()

            }}>
                <Image
                x={backWallRightX}
                y={0}
                width={canvasSize.width-backWallRightX}
                height={canvasSize.height}
                image={sideWallImage}/>
            </Group>

        </Group>
    )
}

export default RoomBackground