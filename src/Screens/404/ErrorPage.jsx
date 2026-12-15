/*
Kyle Dilbeck
Apr. 6, 2023
v 1.0.0 
This page will serve as the 404 view, all routes that do not have a page will point here. 
*/

import React from 'react';
import styled from 'styled-components';
import './_err.scss';
const ErrorPage = () => {
    const ErrorWrapper = styled.div`
        box-shadow: 0 1rem 3rem rgba(182, 237, 200, 0.3);
        text-align: center;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        top: 3;
        .slide-in {
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.5s ease;
        }

        .slide-in.active {
            opacity: 1;
            transform: translateX(0);
        }
    `;
    const Padding = styled.div`
        padding: 0.5rem 2rem;
    `;

    const [isActive, setIsActive] = React.useState(false);

    React.useEffect(() => {
        // Intentional: flip to "active" after the first paint so the CSS slide-in transition runs.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsActive(true);
    }, []);
    return (
        <ErrorWrapper
            className={isActive ? 'slide-in active four' : 'slide-in four'}
        >
            <Padding className="four-top">
                <p>
                    Placeholder 404 page, this link is not in production. Please
                    return to home via menu.
                </p>
            </Padding>
            <Padding className="four-bottom">
                <a href="/" alt="return to home">
                    Return to Home
                </a>
            </Padding>
        </ErrorWrapper>
    );
};

export default ErrorPage;
