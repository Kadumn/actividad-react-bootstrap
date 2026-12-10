
function SobreMi() {
  const apartados = [
    {
      titulo: "Descripción personal",
      icono: "bi-person-fill",
      texto: "Soy una persona responsable, creativa y comprometida con mi formación profesional. Me gusta aprender nuevas tecnologías y enfrentar retos.",
    },
    {
      titulo: "Objetivos profesionales",
      icono: "bi-bullseye",
      texto: "Desarrollar mis conocimientos en programación, participar en proyectos tecnológicos y crecer profesionalmente en el área del software.",
    },
    {
      titulo: "Intereses",
      icono: "bi-code-slash",
      texto: "Programación, videojuegos, tecnología, diseño web e innovación digital.",
    },
    {
      titulo: "Fortalezas",
      icono: "bi-star-fill",
      texto: "Responsabilidad, trabajo en equipo, pensamiento lógico, creatividad y aprendizaje continuo.",
    },
  ];

  return (
    <section id="sobre-mi" className="container-fluid py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Sobre mí</h2>

        <div className="text-center mb-5">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000"
            alt="Espacio de trabajo de programación"
            className="img-fluid rounded-4 shadow"
            style={{ maxHeight: "280px", width: "100%", objectFit: "cover" }}
          />
        </div>

        <div className="row g-4">
          {apartados.map((item, index) => (
            <div className="col-md-6" key={index}>
              <div className="card h-100">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <i className={`bi ${item.icono} fs-3 text-primary`}></i>
                    <h4 className="mb-0">{item.titulo}</h4>
                  </div>
                  <p className="mb-0">{item.texto}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SobreMi;
