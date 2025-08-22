import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';


export default function Footer(){
    return(
        <div className={styles.footer}>
            <div className={styles.LogoName}>YAFATO</div>
            <div className={styles.FooterLinks}>
                <Link to="#">Contact</Link>
                <Link to="#">About</Link>
                <Link to="#">Home</Link>
            </div>
            <p>© 2023 Your Company. All rights reserved.</p>
        </div>
    )
}