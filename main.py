from db import conectar

class main():
    

    def insertar_usuarios(nombre,email,contraseña,tipo_usuario):
        conexion = conectar()
        if conexion:
            try:
                cursor = conexion.cursor()
                sql = ("INSERT INTO usuarios(nombre,email,contraseña,tipo_usuario) VALUES (%s,%s,%s,%s)")

                valores = (nombre, email, contraseña, tipo_usuario)
                cursor.execute(sql, valores)
                conexion.commit()
                print("Usuario insertado correctamente")
                cursor.close()
                conexion.close()
            except Exception as e:
                print("Error al insertar usuario:", e)

    def consultar_usuario():
        conexion = conectar()
        if conexion:
            cursor = conexion.cursor()
            cursor.execute("SELECT * FROM usuarios")
            usuarios = cursor.fetchall()
            for user in usuarios:
                print(user)
            cursor.close()
            conexion.close()

    def insertar_productos(nombre_producto,descripcion,precio,stock,id_proveedor):
        conexion =conectar()
        if conexion:
            try:
                cursor= conexion.cursor()
                sql = ("INSERT INTO productos (nombre_producto,descripcion,precio,stock,id_proveedor) VALUES (%s,%s,%s,%s,%s) ")
                valores = (nombre_producto,descripcion,precio,stock,id_proveedor)
                cursor.execute(sql,valores)
                conexion.commit()
                print("Productos insertados corectamente")
                cursor.close()
                conexion.close()
            except Exception as e:
                    print("Error al insertar usuario:", e)
    def consultar_productos():
        conexion = conectar()
        if conexion:
            cursor = conexion.cursor()
            sql = "SELECT * FROM productos"
            cursor.execute(sql)
            productos = cursor.fetchall()
            for producto in productos:
                print(producto)
            cursor.close()
            conexion.close()

    ##insertar_usuarios("Armando Huertas", "daniel@example.com", "1234", "admin")
    #insertar_usuarios("Camila Huertas", "camila@example.com", "Clave123","cliente")
        
    #consultar_usuario()
    def insertar_clientes(id_usuario, direccion,telefono):
         conexion = conectar()

         if conexion:
             
             try:

                cursor = conexion.cursor()
                sql = ("INSERT INTO clientes (id_usuario, direccion,telefono)VALUES (%s,%s,%s)")
                valores=(id_usuario, direccion,telefono)
                cursor.execute(sql,valores)
                conexion.commit()
                print("Clientes insertados correctamente")
                cursor.close()
                conexion.close()
             except Exception as e:
         
                print("Error al insertar CLientes")



    def realizar_pedido(nombre, email, contraseña, tipo_usuario, productos_pedido):
        conexion = conectar()
        if conexion:
            cursor = conexion.cursor()

            # 1. Insertar usuario si no existe
            cursor.execute("SELECT id_usuarios FROM usuarios WHERE email = %s", (email,))
            usuario = cursor.fetchone()
            
            if usuario:
                id_usuario = usuario[0]
            else:
                query_usuario = "INSERT INTO usuarios(nombre, email, contraseña, tipo_usuario) VALUES(%s, %s, %s, %s)"
                cursor.execute(query_usuario, (nombre, email, contraseña, tipo_usuario))
                id_usuario = cursor.lastrowid  # Obtener el ID del usuario insertado

            # 2. Insertar pedido en la tabla pedidos
            query_pedido = "INSERT INTO pedidos(id_usuarios, fecha_pedido, estado) VALUES(%s, NOW(), 'Pendiente')"
            cursor.execute(query_pedido, (id_usuario,))
            
            # Obtener el ID del pedido insertado
            cursor.execute("SELECT LAST_INSERT_ID()")
            id_pedido = cursor.fetchone()[0]

            # 3. Insertar productos en la tabla detalles_pedido
            query_detalle = "INSERT INTO detallespedido(id_pedido, id_producto, cantidad, precio_unitario) VALUES(%s, %s, %s, %s)"
            
            for producto in productos_pedido:  # productos_pedido debe ser una lista de tuplas [(id_producto, cantidad, precio), ...]
                cursor.execute(query_detalle, (id_pedido, producto[0], producto[1], producto[2]))

            # Guardar cambios
            conexion.commit()
            cursor.close()
            conexion.close()

            print("Pedido realizado con éxito.")

        else:
            print("No se pudo conectar a la base de datos.")

    def obtener_pedidos():
        conexion= conectar()
        cursor = conexion.cursor()
        sql = """
        SELECT
            pedidos.id_pedido,
            usuarios.nombre,
            pedidos.fecha_pedido,
            pedidos.estado,
            productos.nombre_producto,
            detallespedido.cantidad,
            detallespedido.precio_unitario,
            (detallespedido.cantidad * detallespedido.precio_unitario) AS total
        FROM pedidos
        JOIN usuarios ON pedidos.id_usuarios = usuarios.id_usuarios
        JOIN detallespedido ON pedidos.id_pedido = detallespedido.id_pedido
        JOIN productos ON detallespedido.id_producto = productos.id_producto
        ORDER BY pedidos.id_pedido DESC;
        """
        cursor.execute(sql)

        #obtener los resultados
        pedidos = cursor.fetchall()
        cursor.close()
        conexion.close()
        return pedidos
    # 2️⃣ **Ejecutar la función y mostrar los datos**
    pedidos = obtener_pedidos()

    # 3️⃣ **Imprimir en formato de tabla**
    print("ID | Cliente | Fecha | Estado | Producto | Cantidad | Precio Unitario | Total")
    print("-" * 90)
    for pedido in pedidos:
        print(f"{pedido[0]} | {pedido[1]} | {pedido[2]} | {pedido[3]} | {pedido[4]} | {pedido[5]} | {pedido[6]} | {pedido[7]}")


    # Llamada a la función
   # productos_pedido = [
   #     (1, 2, 15000),  # id_producto, cantidad, precio_unitario
    #    (3, 1, 30000)
    #]

    #realizar_pedido("Felipe Rofriguez", "Felipe@example.com", "1234567", "Cliente", productos_pedido)





    #def mostrar_pedidos():
     ##   conexion = conectar()
     #   if conexion:
      #      cursor = conexion.cursor()
       #     sql = "SELECT * FROM pedidos"
        #    cursor.execute(sql)
         #   pedidos = cursor.fetchall()
          #  for pedido in pedidos:
           #     print(pedido)
          #  cursor.close()
         #   conexion.close()"""

    
   


        




    

