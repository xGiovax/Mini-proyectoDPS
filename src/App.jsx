import { useState, useRef, useEffect } from "react";

/*
  Componente principal de la aplicación.
  Este componente demuestra buenas prácticas de accesibilidad en React,
  utilizando HTML semántico, atributos ARIA y manejo correcto del foco.
*/
function App() {

  // Estado que controla si el modal está abierto o cerrado
  const [open, setOpen] = useState(false);

  // Estado que almacena el mensaje dinámico del formulario
  const [mensaje, setMensaje] = useState("");

  // Referencia al modal para poder manipular el foco manualmente
  const modalRef = useRef(null);

  /*
    useEffect que se ejecuta cada vez que cambia el estado "open".
    Cuando el modal se abre, se mueve automáticamente el foco hacia él.
    Esto es una buena práctica de accesibilidad, ya que los usuarios
    que navegan con teclado o lector de pantalla sabrán que apareció
    un nuevo contenido interactivo.
  */
  useEffect(() => {
    if (open && modalRef.current) {
      modalRef.current.focus();
    }
  }, [open]);

  return (
    <div className="container">

      {/* Título principal de la aplicación */}
      <h1>SuperWeb Inclusiva</h1>

      {/* Descripción del propósito del proyecto */}
      <p>
        Este proyecto demuestra cómo React puede ayudar a mejorar la
        accesibilidad usando etiquetas ARIA y buenas prácticas.
      </p>

      {/* 
        Botón accesible:
        - Es un botón real (no un div).
        - Incluye aria-label para describir su función claramente
          a lectores de pantalla.
      */}
      <button
        aria-label="Abrir ventana de información"
        onClick={() => setOpen(true)}
      >
        Abrir Información
      </button>

      {/* 
        Modal accesible:
        Solo se renderiza cuando "open" es true.
        Incluye atributos ARIA importantes:
        - role="dialog": indica que es un cuadro de diálogo.
        - aria-modal="true": indica que es una ventana modal.
        - aria-labelledby: conecta el título con el diálogo.
        - tabIndex="-1": permite que el elemento reciba foco.
        - ref={modalRef}: permite mover el foco automáticamente.
      */}
      {open && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tituloModal"
          tabIndex="-1"
          ref={modalRef}
        >
          {/* 
            El id se conecta con aria-labelledby
            para que el lector de pantalla anuncie el título del diálogo.
          */}
          <h2 id="tituloModal">Información Importante</h2>

          <p>
            React permite usar atributos ARIA fácilmente para ayudar a lectores
            de pantalla.
          </p>

          {/* Botón real para cerrar el modal */}
          <button
            aria-label="Cerrar ventana"
            onClick={() => setOpen(false)}
          >
            Cerrar
          </button>
        </div>
      )}

      {/* 
        Formulario accesible:
        - Usa label asociado con htmlFor.
        - El input tiene id correspondiente.
        - aria-required indica que es obligatorio.
        - required activa validación nativa del navegador.
      */}
      <form
        onSubmit={(e) => {
          e.preventDefault(); // Evita recargar la página
          setMensaje("Formulario enviado correctamente"); // Actualiza mensaje dinámico
        }}
      >
        {/* 
          label correctamente asociado al input mediante htmlFor.
          Esto permite que el lector de pantalla anuncie
          correctamente el nombre del campo.
        */}
        <label htmlFor="nombre">Nombre:</label>

        <input
          id="nombre"
          type="text"
          aria-required="true"
          required
        />

        {/* Botón semántico para enviar formulario */}
        <button type="submit">
          Enviar
        </button>
      </form>

      {/* 
        Región aria-live:
        - aria-live="polite" indica que el lector de pantalla
          debe anunciar cambios en este contenido.
        - Se usa para notificar dinámicamente cuando el formulario
          fue enviado correctamente.
      */}
      <div aria-live="polite" className="mensaje">
        {mensaje}
      </div>

    </div>
  );
}

export default App;