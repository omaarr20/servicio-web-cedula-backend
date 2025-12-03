const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Función para validar cédula usando módulo 10
function validarCedula(cedula) {
  cedula = cedula.replace(/\D/g, "");

  if (cedula.length !== 11) {
    return false;
  }

  if (/^(\d)\1{10}$/.test(cedula)) {
    return false;
  }

  let suma = 0;
  for (let i = 0; i < 11; i++) {
    let digito = parseInt(cedula.charAt(i), 10);
    let multiplicador = (i % 2 === 0) ? 1 : 2;
    let producto = digito * multiplicador;

    if (producto >= 10) {
      producto = Math.floor(producto / 10) + (producto % 10);
    }

    suma += producto;
  }

  return (suma % 10 === 0);
}

// Ruta POST del servicio web
app.post("/api/validar-cedula", (req, res) => {
  const { cedula } = req.body;

  if (!cedula) {
    return res.status(400).json({
      error: 'Debe enviar el campo "cedula" en el cuerpo de la petición.'
    });
  }

  const esValida = validarCedula(cedula);

  res.json({
    cedula,
    valida: esValida
  });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
