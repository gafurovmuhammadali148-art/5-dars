import './Section.css';

import section1img from '../../assets/section1img.png'

function Section1() {
    return (
        <div>

            <div className="container">

                <div className="card">
                    <h1 className='text'>
                        Bridging the gap between ideas and reality
                    </h1>

                    <img src={section1img} alt="" />
                </div>
                
            </div>

        </div>
    )
}

export default Section1