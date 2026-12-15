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
        // Intentional: flip to "active" after the first paint so the CSS slide-in transition runs.
        // eslint-disable-next-line react-hooks/set-state-in-effect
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
                    <h1 className="home-index__title">Hudson Charters</h1>
                    <h3 className="home-index__description">
                        Welcome, this is a SPA serverless prototype
                    </h3>
                </div>
                <ul className="home-index__list">
                    <li key="1">Serverless = no database & less costs</li>
                    <li key="2">dynamic content - looks good on all devices</li>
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
                                Example Link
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
                    <a href="/Inquire" alt="booking link, book now">
                        Let's Get Started!
                    </a>
                </h2>
            </div>
        </MainWrapper>
    );
};

export default HomeIndex;
