import { Router } from "express";
import { productManager } from "../../server.js";
import { io } from "../../server.js";


const router = Router();


router.post("/", async (req, res) => {
const newProd = await productManager.add(req.body);


io.emit("updateProducts", await productManager.getAll());


res.json({ status: "success", newProd });
});


router.delete("/:pid", async (req, res) => {
await productManager.delete(req.params.pid);


io.emit("updateProducts", await productManager.getAll());


res.json({ status: "deleted" });
});


export default router;