import styles from './Footer.module.scss';
export default function Footer(){
    return(
        <div className={styles.footer}>
            <div className={styles.FooterLinks}>
                <a href="#">Contact</a>
                <a href="#">About</a>
                <a href="#">Home</a>
            </div>
            <p>© 2023 Your Company. All rights reserved.</p>
        </div>
    )
}