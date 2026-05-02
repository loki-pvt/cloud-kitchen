import { useNavigate } from "react-router-dom";

function Hero () {
    const navigate = useNavigate();
    return(
        <div className="hero-container">
            <video autoPlay loop muted className="hero-video">
                <source src="/biryani1.mp4" type="video/mp4"/>
            </video>
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="display-5 fw-bold text-white">Cloud Kitchen</h1>
                <p className="text-light">Delicious food, delivered fast</p>
                <button onClick={()=>navigate("/menu")}className="btn btn-danger" >Order Now</button>
            </div>
            <div class="position-absolute bottom-0 start-50 translate-middle-x text-center mb-2">
                <div class="jump-text">
                    <h1 class="fs-6 text-light m-0">Scroll down</h1>
                </div>
            </div>
        </div>
    )
}

export default Hero;