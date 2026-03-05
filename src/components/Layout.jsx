import { Outlet, useLocation } from 'react-router-dom'
import Header from './common/Header'
import Footer from './common/Footer'

export default function Layout() {
    const location = useLocation();
    const isAI = location.pathname === '/ai';
    
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className={`flex-1 w-full ${isAI ? '' : 'max-w-7xl mx-auto px-4'}`}>
                <Outlet />
            </main>
            {!isAI && <Footer />}
        </div>
    )
}
