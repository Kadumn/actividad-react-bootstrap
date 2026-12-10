
import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contacto() {
  const [form, setForm] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });

  const [estado, setEstado] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setEstado("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setEstado("success");
      setForm({ from_name: "", from_email: "", message: "" });
    } catch (error) {
      console.error(error);
      setEstado("error");
    } finally {
      setCargando(false);
    }
  };

  return (
    <section id="contacto" className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h2 className="text-center mb-4">Contáctame</h2>

          <form onSubmit={handleSubmit} className="card shadow p-4">
            <div className="mb-3">
              <label className="form-label">Nombre</label>
              <input
                type="text"
                name="from_name"
                className="form-control"
                value={form.from_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Correo electrónico</label>
              <input
                type="email"
                name="from_email"
                className="form-control"
                value={form.from_email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Mensaje</label>
              <textarea
                name="message"
                className="form-control"
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={cargando}
            >
              {cargando ? "Enviando..." : "Enviar mensaje"}
            </button>

            {estado === "success" && (
              <div className="alert alert-success mt-3">
                ¡Mensaje enviado correctamente!
              </div>
            )}

            {estado === "error" && (
              <div className="alert alert-danger mt-3">
                No se pudo enviar el mensaje. Inténtalo nuevamente.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contacto;
