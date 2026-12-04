// import styles from './Footer.module.css';
import styles from "styled-components";

export const FooterJS = styles.footer`
text-align: center;
  padding: 16px;
  color: #7a736b;
  font-size: 13px;
`;

export function Footer() {
  return (
    <FooterJS>
      <p>🥡 QR Code Food Ordering System v4</p>
    </FooterJS>
  );
}

// export function Footer() {
// return (
// <footer className={styles.footer}>
// <p>🥡 QR Code Food Ordering System v1</p>
// </footer>
// );
// }
