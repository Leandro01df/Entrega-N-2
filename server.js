import express from "express";
import { engine } from "express-handlebars";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";
import productsRouter from "./src/routes/products.router.js";
import ProductsManager from "./src/managers/ProductsManager.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Handlebars
app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "src/views"));


// Static
app.use(express.static(path.join(__dirname, "src/public")));


// Product Manager
export const productManager = new ProductsManager();


// ROUTES
app.use("/api/products", productsRouter);

app.get("/", async (req, res) => {
const products = await productManager.getAll();
res.render("home", { title: "Pro Electronic", products });
});


app.get("/realtimeproducts", async (req, res) => {
const products = await productManager.getAll();
res.render("realTimeProducts", { title: "Pro Electronic", products });
});


// Server + Socket
const httpServer = app.listen(8080, () => console.log("Servidor 8080"));
export const io = new Server(httpServer);


io.on("connection", socket => {
console.log("Cliente conectado");


socket.on("newProduct", async data => {
await productManager.add(data);
io.emit("updateProducts", await productManager.getAll());
});


socket.on("deleteProduct", async id => {
await productManager.delete(id);
io.emit("updateProducts", await productManager.getAll());
});
});