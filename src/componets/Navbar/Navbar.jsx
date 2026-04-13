import './Navbar.css';  
import logo from '../../assets/logo.png'

function Navbar() {
    return (
        <div>

            <div className="container">

                <div className="perent">

                    <img src={logo} alt="" />

                    <div className="perent_card">

                        <a href="#">About</a>
                        <a href="#">IT Services</a>
                        <a href="#">Portfolio</a>

                        <button className='btn'>
                            Contact Us
                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Navbar