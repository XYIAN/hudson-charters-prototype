import React from 'react';
import ReactDOM from 'react-dom/client';
import './themes/root/index.css';
import { Routes, Route, BrowserRouter, Navigate } from 'react-router-dom';
import reportWebVitals from './reportWebVitals';

//Pages & Screens: 
import HomeIndex from './Screens/Home/HomeIndex';
import UserListContainer from './Screens/UserPortal/UserListContainer';
import ErrorPage from './Screens/404/ErrorPage';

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
                <Route path='/DealerPortal' element={<UserListContainer />} />
            </Routes>
            {/* <Footer /> */}
        </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
