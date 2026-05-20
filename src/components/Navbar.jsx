import {Link} from "react-router-dom";
import styles from '../style/Navbar.module.css';

function Navbar(){
    return(
        <nav>
            <Link className={styles.a} to="/" >首页</Link>
            <Link className={styles.a} to="/about" >关于我</Link>
            <Link className={styles.a} to="/footer" >版权所有</Link>
        </nav>
    )
}

export default Navbar;