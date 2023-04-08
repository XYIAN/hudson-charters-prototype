import styled from "styled-components";

export const MainWrapper = styled.div`
    margin-top: 10%;
    display: flex;
    flex-direction: column;
    justify-content: left;
    align-items: center;
    padding: 3rem 2.5rem;
    min-height: 500px;
    margin-bottom: 3rem;

    @media (min-width: 768px) {
        padding: 0rem 6rem;
        margin-top: 5%;
    }

    @media (min-width: 1080px) {
        //padding: 0rem 0rem;
        justify-content: center !important;
    }
    @media (min-width: 1440px) {
        padding: 0rem 10rem;
    }
`;