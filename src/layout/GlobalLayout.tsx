import { Outlet } from 'react-router'
import { Nav } from '../components/Nav'

export const GlobalLayout = () => {
  return (
    <div >
        <Nav />
        <div className='min-h-screen flex justify-center items-center'>
            <Outlet />
        </div>      
    </div>
  )
}
