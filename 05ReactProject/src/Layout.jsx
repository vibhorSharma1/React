import { Outlet } from "react-router-dom";
import Footer from "./Component/Footer/Footer";
import Header from "./Component/Header/Header";
import React from "react";

function Layout(){
    return(
        <>
            <Header/>
            <Outlet />
            <Footer/>
        </>
    )
}

export default Layout;