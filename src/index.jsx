import React from 'react';
import ReactDOM from 'react-dom/client';
import './themes/root/index.css';
import { Routes, Route, BrowserRouter, Navigate } from 'react-router-dom';

//Pages & Screens:
import HomeIndex from './Screens/Home/HomeIndex';
import ErrorPage from './Screens/404/ErrorPage';
import BookNowIndex from './Screens/BookNow/BookNowIndex';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <BrowserRouter>
            {/* <HeaderIndex /> */}
            <Routes>
                {/* Main Pages / Screens */}
                <Route path="/" element={<HomeIndex />} />
                <Route path="/404" element={<ErrorPage />} />
                <Route path="*" element={<Navigate to="/404" />} />
                <Route path="/Inquire" element={<BookNowIndex />} />
            </Routes>
            {/* <Footer /> */}
        </BrowserRouter>
    </React.StrictMode>
);
