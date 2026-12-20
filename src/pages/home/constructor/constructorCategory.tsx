import React, { useState } from 'react'
import ConstructorItem from './constructorItem'
import './constructorCategory.css'


type ConstructorCategoryProps = {
    title: string,
    iconTitle: string;
}

function ConstructorCategory({ title, iconTitle }: ConstructorCategoryProps) {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className='constructor-category'
            onClick={() => setIsOpen(previous => !previous)}
            aria-expanded={isOpen}>
            <img src={`/icons/furniture/${iconTitle}.svg`} alt={iconTitle} />
            <button type='button'
            >
                {title}
            </button>
            {isOpen && (
                <div className="category-content">
                    <ConstructorItem assetId='test'></ConstructorItem>
                    <ConstructorItem assetId='test'></ConstructorItem>
                    <ConstructorItem assetId='test'></ConstructorItem>
                    <ConstructorItem assetId='test'></ConstructorItem>
                </div>
            )}
        </div>
    )
}

export default ConstructorCategory