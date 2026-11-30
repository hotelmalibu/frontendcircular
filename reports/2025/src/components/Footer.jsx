const social = [
  { href: 'https://www.facebook.com/VisionCircularANDI/', icon: 'fa-facebook-f' },
  { href: 'https://co.linkedin.com/company/visioncircularandi', icon: 'fa-linkedin' },
  { href: 'https://www.instagram.com/visioncircularandi/', icon: 'fa-instagram' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-3">
            <img className="img-fit" src="assets/img/logo-footer.png" alt="logo" />
            <p className="tx-short mt-4">Copyright © 2026</p>
          </div>
          <div className="col-md-3 mt-3"></div>
          <div className="col-md-3 mt-3"></div>
          <div className="col-md-3 mt-3">
            <ul className="social">
              {social.map((s) => (
                <li key={s.icon}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    <i className={`fa-brands ${s.icon}`}></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

