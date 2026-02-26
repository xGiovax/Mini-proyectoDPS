import { useState } from "react";

/*
  Componente principal en su versión NO accesible.
  Este ejemplo demuestra malas prácticas comunes que causan
  problemas a lectores de pantalla y usuarios que navegan con teclado.
*/
function App() {

  // Estado que controla si el modal está abierto
  const [open, setOpen] = useState(false);

  // Estado que almacena el mensaje dinámico
  const [mensaje, setMensaje] = useState("");

  return (
    <div className="container">

      {/* Título principal */}
      <h1>SuperWeb Inclusiva</h1>

      {/* Descripción del proyecto */}
      <p>
        Este proyecto demuestra cómo React puede ayudar a mejorar la
        accesibilidad usando etiquetas ARIA y buenas prácticas.
      </p>

      {/* 
         ERROR 1: Uso incorrecto de un div como botón.
        - No es un elemento semántico.
        - El lector de pantalla no lo anuncia como botón.
        - No es accesible con teclado (TAB no lo detecta).
        - No tiene role="button".
      */}
      <div
        onClick={() => setOpen(true)}
        style={{
          background: "#007bff",
          color: "white",
          padding: "10px",
          margin: "10px",
          cursor: "pointer"
        }}
      >
        Abrir Información
      </div>

      {/* 
         ERROR 2: Modal sin atributos ARIA.
        - No tiene role="dialog".
        - No tiene aria-modal.
        - No tiene aria-labelledby.
        - No hay manejo del foco.
        - El lector de pantalla no sabe que apareció una ventana nueva.
      */}
      {open && (
        <div
          className="modal"
          style={{
            border: "2px solid black",
            padding: "20px",
            marginTop: "20px"
          }}
        >
          <h2>Información Importante</h2>

          <p>
            React permite usar atributos ARIA fácilmente para ayudar a lectores
            de pantalla.
          </p>

          {/* 
             ERROR 3: Otro div usado como botón.
            - No es navegable con teclado.
            - No tiene rol semántico.
            - No tiene aria-label.
          */}
          <div
            onClick={() => setOpen(false)}
            style={{
              background: "red",
              color: "white",
              padding: "10px",
              marginTop: "10px",
              cursor: "pointer"
            }}
          >
            Cerrar
          </div>
        </div>
      )}

      {/* 
         ERROR 4: Formulario mal estructurado.
        - No se usa <label> correctamente.
        - No hay asociación entre texto e input.
        - El lector de pantalla no sabe qué representa el campo.
      */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setMensaje("Formulario enviado correctamente");
        }}
      >
        {/* 
           ERROR 5: Texto plano en lugar de label.
          No está asociado al input.
        */}
        <p>Nombre:</p>

        {/* 
           ERROR 6: Input sin id ni relación con un label.
          El lector lo anunciará solo como "campo de texto".
        */}
        <input type="text" />

        {/* 
          ERROR 7: Botón falso con div.
          - No responde a Enter.
          - No es detectable por lector de pantalla.
        */}
        <div
          onClick={() => setMensaje("Formulario enviado correctamente")}
          style={{
            background: "green",
            color: "white",
            padding: "10px",
            marginTop: "10px",
            cursor: "pointer"
          }}
        >
          Enviar
        </div>
      </form>

      {/* 
         ERROR 8: No se usa aria-live.
        - Cuando cambia el mensaje, el lector de pantalla
          no lo anuncia automáticamente.
        - El usuario con discapacidad visual no sabrá
          que ocurrió una acción.
      */}
      <div className="mensaje">
        {mensaje}
      </div>

    </div>
  );
}

export default App;