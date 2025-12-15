const socket = io();


// AGREGAR PRODUCTO
const addForm = document.getElementById("addForm");
addForm.addEventListener("submit", e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(addForm));
    if (!data.title || !data.price) return;
    addForm.reset();
});


// ELIMINAR PRODUCTO
const delForm = document.getElementById("delForm");
delForm.addEventListener("submit", e => {
    e.preventDefault();
    const { id } = Object.fromEntries(new FormData(delForm));
    socket.emit("deleteProduct", id);
    delForm.reset();
});


// ACTUALIZAR LISTA EN TIEMPO REAL

socket.on("updateProducts", products => {
    const list = document.getElementById("productsList");
    list.innerHTML = "";

    products.forEach(p => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${p.title}</strong> — $${p.price}`;
        list.appendChild(li);
    });
});
