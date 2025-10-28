import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = ({ cartItemCount }) => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarContainer}>
        <Link to="/" className={styles.navbarLogo}>
          Vibe
        </Link>
        <ul className={styles.navMenu}>
          <li className={styles.navItem}>
            <Link to="/" className={styles.navLinks}>
              Products
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link to="/cart" className={styles.cartLink}>
              Cart ({cartItemCount})
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;