import React from 'react'
import RoomCanvas from '../../components/roomCanvas/roomCanvas'
import type { CanvasSize, RoomItem } from '../../types/room'
import { useLocation } from 'react-router-dom'
import Navigation from '../../components/navigation/navigation'
import './ personalAccount.css'
import Button from '../../components/button/button'

function updateItem(updatedItem: RoomItem) {
}

function addItem(assetId: string, x: number, y: number) {

}

function deleteItem(delId: string) {
}

function PersonalAccount() {
    const location = useLocation()
    const state = location.state as {
        furniture?: RoomItem[]
        canvasSize?:CanvasSize
    } | null

    const furniture = state?.furniture ?? []
    const canvasSize = state?.canvasSize ?? null

    console.log(furniture)
    return (
        <div className='personal-account'>
            <div className='personal-account-header'>
                <Navigation></Navigation>
            </div>
            <div className='personl-account-actions'>
                <h1>Моя библиотека</h1>
                <h4>555</h4>
                <div className='btn-action'>
                    <Button>Добавить книгу</Button>
                    <Button>Редактировать комнату</Button>
                </div>

            </div>
            <div className='personl-account-content'>
                <div className='personal-account-library-sidebar'>

                </div>
                <div className='personal-account-room'>
                    <RoomCanvas items={furniture}
                    isDraggable={false}
                    onAddItem={addItem}
                    onUpdateItem={updateItem}
                    onDeleteItem={deleteItem}
                    originalSize={state?.canvasSize}
                    ></RoomCanvas>
                </div>
            </div>
            <div className='personal-account-legend'>

            </div>

        </div>
    )
}

export default PersonalAccount