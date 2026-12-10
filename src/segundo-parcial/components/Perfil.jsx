
function Perfil() {
  return (
    <section id="perfil" className="profile-section">
      <div className="container py-5">
        <div className="row align-items-center min-vh-75">
          <div className="col-md-5 text-center mb-4 mb-md-0">
            <div className="profile-image-wrapper">
              <img
                src={`${import.meta.env.BASE_URL}perfil.png`}
                className="profile-image"
                alt="Fotografía de Jerónimo Larrotta León"
              />
            </div>
          </div>

          <div className="col-md-7 text-center text-md-start">
            <span className="profile-label">
              Estudiante de Ingeniería de Sistemas
            </span>

            <h1 className="profile-title mt-3">
              Jerónimo Larrotta León
            </h1>

            <h4 className="profile-subtitle">
              Ingeniería de Sistemas | UFPSO
            </h4>

            <p className="profile-description mt-4">
              Estudiante de Ingeniería de Sistemas interesado en la tecnología,
              la programación y el desarrollo de soluciones digitales.
            </p>

            <div className="profile-contact mt-4">
              <p>
                <i className="bi bi-geo-alt-fill"></i> Colombia
              </p>
              <p>
                <i className="bi bi-envelope-fill"></i>{" "}
                jlarrotal@ufpso.edu.co
              </p>
            </div>

            <a href="#contacto" className="btn btn-profile mt-3">
              Contáctame <i className="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Perfil;
