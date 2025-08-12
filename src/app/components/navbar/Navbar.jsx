import React from "react";
import styles from "./Navbar.module.css";
import Navbar from  "./Navbar";

const Navbar = () => {
return (
    <div className={styles.container}>
    <div className={styles.social}>
    <img src="/faceboook.png" alt="facebook" with ={24} height={24} />
    
    <img src="/instagram.png" alt="instagram" with ={24} height={24} />
    
    <img src="/tiktok.png" alt="tiktok" with ={24} height={24} />
    
    <img src="/youtube.png" alt="youtube" with ={24} height={24} />
    
    <img src="/linkedin.png" alt="linkedin" with ={24} height={24} />
    </div>
    <div className={styles.logo}>lamablog</div>
    <div className={styles.links}>
        <ThemeToggle />
        <Link href="/">Homepage</Link>
        <Link href="/">Contact</Link>
        <Link href="/">About</Link> 
        <Authlinks />
    </div>
    <div className={styles.dasdas}></div>
    </div>
)
}

export default Navbar;