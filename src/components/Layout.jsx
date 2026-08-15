import { Outlet } from 'react-router-dom'
import Header from './common/Header'
import Aside from './common/Aside'

export default function Layout() {    
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className={"flex"}>
                <Aside/>
                <div className="flex items-center justify-center w-full">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
