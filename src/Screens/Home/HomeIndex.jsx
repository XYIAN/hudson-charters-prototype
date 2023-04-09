import React from 'react';
import { MainWrapper } from '../../themes/common/wrappers';
import './_homeIndex.scss';

// import img2 from '../../assests/images/boat2.jpg';
const HomeIndex = () => {
    //animation
    const [isActive, setIsActive] = React.useState(false);

    React.useEffect(() => {
        setIsActive(true);
    }, []);
    return (
        <MainWrapper className='home'>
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
                        Relax and revel in every moment of your experience,
                        assured that the particulars are taken care of by us.
                        Leave the minutiae to our expert team and bask in the
                        unbridled joy of your journey, unencumbered by any
                        concerns.
                    </h3>
                </div>

                <div className="home-index__images">
                    <span className="left-img">
                        {/* <img src={img1} alt=" boat one left" /> */}
                        <h4> Bachelor Parties</h4>
                    </span>
                    <span className="right-img">
                        {/* <img src={img1} alt=" boat two right" /> */}
                        <h4> Personal Events</h4>
                    </span>
                </div>
                <div></div>
            </div>

            <div className="home-center-section">
                <h2>
                    <a href="/Booking" alt="booking link, book now">
                        Let's Get Started!
                    </a>
                </h2>
            </div>
        </MainWrapper>
    );
};

export default HomeIndex;
