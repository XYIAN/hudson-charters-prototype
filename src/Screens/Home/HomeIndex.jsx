import React from 'react';
import { MainWrapper } from '../../themes/common/wrappers';
import './_homeIndex.scss';
import img1 from '../../assets/images/KXD-Logo2.png';
import img2 from '../../assets/images/setup.png';
// import img2 from '../../assests/images/boat2.jpg';
const HomeIndex = () => {
    //animation
    const [isActive, setIsActive] = React.useState(false);

    React.useEffect(() => {
        setIsActive(true);
    }, []);
    return (
        <MainWrapper className="home">
            {/* <video className="fullscreen-video" autoPlay muted loop>
                <source src={topvid} type="video/mp4" />
            </video> */}
            <div
                className={
                    isActive
                        ? 'slide-in active home-index'
                        : 'slide-in home-index'
                }
            >
                <div className="home-index__content">
                    <h1 className="home-index__title">React Prototype</h1>
                    <h3 className="home-index__description">
                        Welcome, this is a SPA / basic React web app using:
                    </h3>
                </div>
                <ul className="home-index__list">
                    <li key="1">Reactjs 18</li>
                    <li key="2">Node.js 18</li>
                    <li key="3">Yarn</li>
                    <li key="4">Styled-Components</li>
                    <li key="5">Redux</li>
                    <li key="6">Ajax</li>
                    <li key="7">SCSS</li>
                    <li key="8">JS & JSX</li>
                </ul>

                <div className="home-index__images">
                    <span className="left-img">
                        <a
                            href="https://www.kyledilbeck.com"
                            alt="kyles website, from image"
                        >
                            <img src={img1} alt="left card example" />
                        </a>
                        <h4>
                            <a
                                href="https://www.kyledilbeck.com"
                                alt="kyles website"
                            >
                                KyleDilbeck.com
                            </a>
                        </h4>
                    </span>
                    <span className="right-img">
                        <a
                            href="https://github.com/SoftwareKyle"
                            alt="personal github from img"
                        >
                            <img src={img2} alt="right card example" />
                        </a>
                        <h4>
                            <a href="github.com/XYIAN" alt="personal github">
                                GitHub
                            </a>
                        </h4>
                    </span>
                </div>
                <div></div>
            </div>

            <div className="home-center-section">
                <h2>
                    <a href="/DealerPortal" alt="booking link, book now">
                        Let's Get Started!
                    </a>
                </h2>
            </div>
        </MainWrapper>
    );
};

export default HomeIndex;
