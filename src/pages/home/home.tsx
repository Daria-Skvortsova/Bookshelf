import '../home/home.css'
import Button from '../../components/button/button' 
import { useNavigate } from 'react-router-dom'

function Home() {
    const navigate = useNavigate()
    return (
        <div className='home-page'>
            <img
                className='background'
                src='/background/background1.png'
                alt='background photo'
                style={{ width: '100vw', height: '100vh', }}
            />
            <div className='home-page-content'>
            <div className='home-page-title'>
                <h1>Книжная полка</h1>
                <h2>Твой собственный книжный мир</h2>
                <h4>Читай, коллекционируй, создавай библиотеку своей мечты, находи единомышленников и становись ближе к любимым авторам</h4>
            </div>
            <div className='home-page-logo'>
                <hr/>
                <img src="/logo/logo_5.svg" alt='logo' width='98' height='98'/>
                <hr/>
            </div>
            <div className='home-page-btn-account'>
                <Button size='medium' onClick={()=>navigate("/constructor")}>Перейти в личный кабинет</Button>
            </div>
            </div>
        </div>
    )
}

export default Home
