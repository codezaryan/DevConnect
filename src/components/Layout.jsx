import { Outlet } from 'react-router-dom'
import Header from './common/Header'
import Footer from './common/Footer'

export default function Layout() {
    return (
        <>
            <Header />
            <div className="min-h-[88vh]">
            <Outlet />
            </div>
            <Footer />
        </>
    )
}
