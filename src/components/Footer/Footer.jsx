import "./Footer.css";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
  { label: "LeetCode", href: "https://leetcode.com/" },
  { label: "Email", href: "mailto:jaswitha.athipatla@example.com" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__brand-mark">JA</span>
          <p>
            Built with 💜 &amp; a lot of ☕ by Jaswitha Athipatla
          </p>
        </div>

        <ul className="footer__socials">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="footer__copy">© {year} Jaswitha Athipatla. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
