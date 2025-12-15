export default class ProductsManager {
constructor() {
this.products = [
{ id: 1, title: "Auriculares Bluetooth JBL", price: 39999 },
{ id: 2, title: "Mouse Gamer Logitech G203", price: 24999 },
{ id: 3, title: "Teclado Mecánico Redragon", price: 54999 },
{ id: 4, title: "Monitor Samsung 24''", price: 165000 },
{ id: 5, title: "Smartphone Samsung A34", price: 350000 },
{ id: 6, title: "Tablet Lenovo M10", price: 210000 },
{ id: 7, title: "Notebook Asus i5", price: 730000 },
{ id: 8, title: "Cámara Web Logitech C270", price: 45000 },
{ id: 9, title: "Parlante Bluetooth Sony", price: 120000 },
{ id: 10, title: "Cargador Rápido Motorola 30W", price: 24000 }
];
}


async getAll() {
return this.products;
}


async add(product) {
const id = this.products.length ? this.products[this.products.length - 1].id + 1 : 1;
const newProduct = { id, ...product };
this.products.push(newProduct);
return newProduct;
}


async delete(id) {
this.products = this.products.filter(p => p.id !== Number(id));
}
}