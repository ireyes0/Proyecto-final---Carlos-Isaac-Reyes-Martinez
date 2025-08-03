// PROYECTO FINAL - Carlos Isaac Reyes Martinez

import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { test } from "./backend/controlador/clean.controlador.js";

dotenv.config();

mongoose.connect(process.env.urlbd)
  .then(() => console.log("Conectado a la base en MongoDB"))
  .catch((error) => console.error("Error conectando a MongoDB:", error));

const app = express();
app.use(express.json());
app.use(cors());

app.listen(4000, () => {
  console.log("Servidor escuchando en el puerto 4000");

  // Escribimos el texto para analizarlo y se guarda en la base de datos
  const texto = `1. Me encantó la película, los efectos especiales fueron impresionantes.
2. El servicio en la tienda fue muy lento y desorganizado.
3. Este libro cambió mi perspectiva completamente, súper recomendado.
4. El producto llegó en buen estado, pero el empaque estaba roto.
5. Muy buena atención al cliente, resolvieron mi problema en minutos.
6. No me gustó el sabor, esperaba algo más natural.
7. Increíble la experiencia en el concierto, la banda sonó genial.
8. Compré esta mochila para mi hijo y está muy feliz con ella.
9. La aplicación tiene muchos errores, deberían actualizarla.
10. El restaurante tiene buena comida pero el ambiente es muy ruidoso.
11. Vi la serie completa en un fin de semana, es adictiva.
12. La cámara toma fotos muy nítidas incluso con poca luz.
13. Excelente atención médica, los doctores son muy profesionales.
14. No vale lo que cuesta, hay mejores opciones más baratas.
15. Me fascinó el videojuego, historia profunda y gráficos brutales.
16. Me llegó el paquete en menos de 24 horas, impresionante.
17. La tela de la ropa es muy suave y cómoda.
18. Es un curso muy completo, aprendí mucho en poco tiempo.
19. Fui al parque y todo estaba limpio y bien cuidado.
20. No recomendaría este hotel, el colchón era muy incómodo.
21. La película tiene un mensaje muy bonito sobre la amistad.
22. El teclado es ergonómico y muy cómodo para escribir todo el día.
23. El clima estuvo perfecto para la caminata en la montaña.
24. Me gusta el diseño del celular, pero se calienta mucho.
25. La batería dura casi todo el día con uso moderado.
26. El profesor explica muy bien, hace las clases entretenidas.
27. El sabor del café es intenso y tiene buena textura.
28. No entiendo por qué tanta fama, es una serie aburrida.
29. El evento fue muy organizado y con buena seguridad.
30. La interfaz del software es intuitiva y fácil de usar.`;

  test(texto);
});
