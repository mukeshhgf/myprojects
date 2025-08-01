import React from 'react'
import { Link } from 'react-router-dom'
import './App.css'

const Navbar = () => {
    return (
        <div className='navs'>
            <ul>
                <Link to="/abc">
                    <li onClick={() => { style = "color:'red'" }}>PRABHAS</li>

                </Link >
                <Link to="/xyz">
                    <li>MAHESH-BABU</li>

                </Link>
                <Link to="/xxx">
                    <li>RAJNIKANTH</li>

                </Link>
                <Link to="/yyy">
                    <li>PAWAN-KALYAN</li>

                </Link>
            </ul>
        </div>
    )
}

export default Navbar