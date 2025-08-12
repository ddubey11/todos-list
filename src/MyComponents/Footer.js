import React from 'react'
/*import './footer.css'*/

export const Footer = () => {

    let footerstyle = {
        position: "relative",
        width: "100%",
        top: "20vh",
        border: "1.75px solid red",
    }
    return (
        <footer className='bg-dark text-light' style={footerstyle}>
            <p className='text-center my-3'>
                Copyright &copy; MyTodoslist.com
            </p>
        </footer>
    )
}
