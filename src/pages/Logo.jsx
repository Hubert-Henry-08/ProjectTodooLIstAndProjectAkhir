import logo from "../assets/Logo.png";

export default function Logo() {
  return (
    <div className="page-inner">
      <header>
        <h1 className="page-title">Logo</h1>
      </header>

      <div className="logo-page">
        <div className="logo-box">
          <img src={logo} alt="Logo Website" className="logo-image" />
        </div>
      </div>
    </div>
  );
}
