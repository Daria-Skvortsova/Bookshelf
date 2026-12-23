import React from 'react'
import "../navigation/navigation.css"

function Navigation() {
    return (
        <div className='navigation-panel'>
            <div className='logo'>
                <img src="/logo/logo_3_color.svg" alt='logo' width='60' height='60' />
                <h3>Книжная полка</h3>
            </div>
            <div className='personal-account'>
                <img src='/icons/profile_icon.svg' alt='profile' width='50' height='50'/>
            </div>


        </div>
    )
}

export default Navigation