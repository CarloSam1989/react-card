import imagenProfesional from "../images/logo.png"
export default function Header() {
  return (
    <header className="header">
        <img className="card-img" src={imagenProfesional} alt="Imagen Profesional" />
        <div className="card-header">
            <h1 >Carlos Luis Guzmán Hidalgo</h1>
            <h3 >Full Stack</h3>
        </div>
        <button className="email-btn">
            ✉ Email
        </button>
    </header>
  )
}