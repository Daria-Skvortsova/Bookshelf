import React, { useEffect, useState } from 'react'
import ConstructorItem from '../object/constructorItem'
import './constructorCategory.css'
import type { CategoryAsset } from '../../types/room';


type ConstructorCategoryProps = {
    title: string,
    iconTitle: string;
}



function ConstructorCategory({ title, iconTitle }: ConstructorCategoryProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [items,setItems] = useState<CategoryAsset[]>()

    useEffect(()=>{
        const paths = Object.keys(
            import.meta.glob('/public/furniture/*/*.{webp,png,jpg,jpeg,svg}')
        )

        const categoryItems = paths.filter(path => path.startsWith(`/public/furniture/${iconTitle}/`)
    ).map(path => ({
        id:path,
        src:path.replace(/^\/public/, ''),
    }))

    setItems(categoryItems)
    },[iconTitle])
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
                    {
                     items && items.map(item =>(
                        <ConstructorItem key={item.id} assetId={item.src}/>
                      ))  
                    }
                </div>
            )}
        </div>
    )
}

export default ConstructorCategory