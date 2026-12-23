import React, { useEffect, useState } from 'react'
import ConstructorItem from '../object/constructorItem'
import './category.css'
import type { CategoryAsset } from '../../types/room';


type ConstructorCategoryProps = {
    title: string,
    iconTitle: string;
    isOpen:boolean;
    onClick: () => void;
}



function Category({ title, iconTitle, isOpen, onClick }: ConstructorCategoryProps) {
    return (
        <div className='constructor-category'
            aria-expanded={isOpen}
            onClick={onClick}>
            <button type='button'
            
            >
                {title}
            </button>
        </div>
    )
}

export default Category