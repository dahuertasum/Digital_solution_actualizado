ROLES = {
    1: "Administrador",
    2: "Empleado",
    3: "Cliente"
}

PERMISOS = {
    "crear_producto": [1],  # Solo el Admin puede crear productos
    "ver_producto": [1, 2, 3],  # Todos pueden ver productos
    "editar_producto": [1],  # Solo Admin edita
    "eliminar_producto": [1]  # Solo Admin elimina
}