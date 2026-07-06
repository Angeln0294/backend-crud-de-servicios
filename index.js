import router from "./src/routes/index.routes.js";
import Server from "./src/server/config.js"

//Instanciar la clase server
const server = new Server()
//Agregar rutas
//http://localhost:3000/api/servicios/test
server.app.use("/api", router)
//Escuchar el puerto correspondiente
server.listen();