from config import conexion, cursor
import bcrypt
import mysql.connector
import json

from flask_jwt_extended import create_access_token

class Usuario:
    def __init__(self, nombre, email, contraseña, tipo_usuario,id_rol):
        self.nombre = nombre
        self.email = email
        self.contraseña = self.encriptar_contraseña(contraseña)
        self.tipo_usuario = tipo_usuario
        self.id_rol = id_rol

    def encriptar_contraseña(self, contraseña):
        salt = bcrypt.gensalt()
        return bcrypt.hashpw(contraseña.encode("utf-8"), salt).decode("utf-8")

    # ------------------------------
    # MÉTODO PARA CREAR UN USUARIO
    # ------------------------------
    def guardar(self):
        try:
            conexion = mysql.connector.connect(
                host="localhost",
                user="root",
                password="Daniel199706*",
                database="digital_solution"
            )
            cursor = conexion.cursor()

            sql = """INSERT INTO usuarios 
                    (nombre, email, contraseña, tipo_usuario,id_rol) 
                    VALUES (%s, %s, %s, %s,%s)"""

            valores = (self.nombre, self.email, self.contraseña, self.tipo_usuario,self.id_rol)

            print("INSERTANDO:", valores)  # 👈 PARA VER QUE LLEGA BIEN

            cursor.execute(sql, valores)
            conexion.commit()

            cursor.close()
            conexion.close()
            return True

        except Exception as e:
            print("🔥 ERROR REAL:", e)   # 👈 ESTE ES EL QUE NECESITO VER
            return False

    # ------------------------------
    # ACTUALIZAR USUARIO
    # ------------------------------
    @staticmethod
    def actualizar(id_usuarios, datos):
        try:
            conexion = mysql.connector.connect(
                host="localhost",
                user="root",
                password="Daniel199706*",
                database="digital_solution"
            )
            cursor = conexion.cursor()

            sql = """UPDATE usuarios 
                     SET nombre=%s, email=%s, contraseña=%s, tipo_usuario=%s 
                     WHERE id_usuarios=%s"""

            valores = (
                datos["nombre"],
                datos["email"],
                bcrypt.hashpw(datos["contraseña"].encode("utf-8"), bcrypt.gensalt()).decode("utf-8"),
                datos["tipo_usuario"],
                id_usuarios
            )

            cursor.execute(sql, valores)
            conexion.commit()

            cursor.close()
            conexion.close()

            return {"mensaje": "Usuario actualizado correctamente"}
        except Exception as e:
            print("Error al actualizar usuario:", e)
            return {"error": "No se pudo actualizar el usuario"}

    # ------------------------------
    # ELIMINAR USUARIO
    # ------------------------------
    @staticmethod
    def eliminar(id_usuario):
        try:
            conexion = mysql.connector.connect(
                host="localhost",
                user="root",
                password="Daniel199706*",
                database="digital_solution"
            )
            cursor = conexion.cursor()

            sql = "DELETE FROM usuarios WHERE id_usuarios=%s"
            cursor.execute(sql, (id_usuario,))
            conexion.commit()

            cursor.close()
            conexion.close()

            return {"mensaje": "Usuario eliminado correctamente"}
        except Exception as e:
            print("Error al eliminar usuario:", e)
            return {"error": "No se pudo eliminar el usuario"}

    # ------------------------------
    # OBTENER TODOS
    # ------------------------------
    @staticmethod
    def obtener_todos():
        conexion = mysql.connector.connect(
            host="localhost",
            user="root",
            password="Daniel199706*",
            database="digital_solution"
        )
        cursor = conexion.cursor()

        cursor.execute("SELECT id_usuarios, nombre, email, contraseña, tipo_usuario, id_rol FROM usuarios")
        usuarios = cursor.fetchall()

        cursor.close()
        conexion.close()

        return [
            {
                "id_usuarios": usuario[0],
                "nombre": usuario[1],
                "email": usuario[2],
                "contraseña": usuario[3],
                "tipo_usuario": usuario[4],
                "id_rol": usuario[5]
            }
            for usuario in usuarios
        ]

    # ------------------------------
    # BUSCAR POR EMAIL
    # ------------------------------
    @staticmethod
    def obtener_por_email(email):
        conexion = mysql.connector.connect(
            host="localhost",
            user="root",
            password="Daniel199706*",
            database="digital_solution"
        )
        cursor = conexion.cursor(dictionary=True)

        cursor.execute("SELECT * FROM usuarios WHERE email=%s", (email,))
        usuario = cursor.fetchone()

        cursor.close()
        conexion.close()

        return usuario

class Producto:

     def __init__(self, nombre_producto, descripcion, precio, stock,id_proveedor):
        self.nombre_producto = nombre_producto
        self.descripcion = descripcion
        self.precio = precio
        self.stock = stock
        self.id_proveedor = id_proveedor
    
     def guardar(self):
        try:
            sql = "INSERT INTO productos (nombre_producto, descripcion, precio, stock,id_proveedor) VALUES(%s,%s,%s,%s,%s)"
            valores = (self.nombre_producto, self.descripcion, self.precio, self.stock,self.id_proveedor)
            cursor.execute(sql, valores)
            conexion.commit()
            print("Producto guardado en la base de datos.")  
            return True        
        except Exception as e:
            print("Error en guardar el producto:", str(e))  # <-- Muestra el error exacto
            return {"error": "No se pudo actualizar el producto"}
        
    
     @staticmethod
     def obtener_por_id(id_producto):
        try:
            cursor.execute("""
                SELECT p.id_producto, p.nombre_producto, p.descripcion, p.precio, p.stock,
                    pr.id_proveedor, pr.nombre_empresa, pr.contacto, pr.email
                FROM productos p
                JOIN proveedores pr ON p.id_proveedor = pr.id_proveedor
                WHERE p.id_producto = %s
            """, (id_producto,))
            producto = cursor.fetchone()
            return producto if producto else None
        except Exception as e:
            print("Error al obtener el producto:", str(e))
            return {"error": "No se pudo obtener el producto"}
        
     def obtener_todos():
        try:
            cursor.execute("SELECT id_producto, nombre_producto, descripcion, precio, stock, id_proveedor FROM productos")
            producto = cursor.fetchall()
            lista_productos = []
            for prod in producto:
                producto_dic = {

                         "id_producto": prod[0],               
                        "nombre_producto": prod[1],
                        "descripcion": prod[2],
                        "precio": float(prod[3]),
                        "stock": int(prod[4]),
                        "id_proveedor": int(prod[5])
                 }      
                
                lista_productos.append(producto_dic)
            print("diciconario",lista_productos) 
            return lista_productos
        except Exception as e:
            print("Error al obtener los productos:", str(e))
            return {"error": "No se pudo obtener la lista de productos"}

        

     def actualizar(id_producto, datos):
            
            try:

                cursor.execute("SELECT * FROM productos WHERE id_producto = %s", (id_producto,))
                usuario = cursor.fetchone()

                if not usuario:
                    return {"error": "producto no encontrado"}

                # Construimos la consulta de actualización dinámicamente
                sql = "UPDATE productos SET nombre_producto = %s, descripcion = %s, precio = %s, stock = %s, id_proveedor = %s WHERE id_producto = %s"
                valores = (
                    datos["nombre_producto"],
                    datos["descripcion"],
                    datos["precio"],
                    datos["stock"],
                    datos["id_proveedor"],
                    id_producto
                )
                cursor.execute(sql, valores)
                conexion.commit()
                return {"mensaje": "Producto actualizado correctamente"}
            except Exception as e:
                print("Error al actualizar producto:", e)
                return {"error": "No se pudo actualizar el producto"}
            
     @staticmethod
     def eliminar(id_producto):
        try:
            # Verificar si el producto existe
            cursor.execute("SELECT * FROM productos WHERE id_producto = %s", (id_producto,))
            producto = cursor.fetchone()
            
            if not producto:
                return {"error": "Producto no encontrado"}

            # Si existe, eliminamos el producto
            sql = "DELETE FROM productos WHERE id_producto = %s"
            cursor.execute(sql, (id_producto,))
            conexion.commit()

            return {"mensaje": "Producto eliminado correctamente"} if cursor.rowcount > 0 else {"error": "No se pudo eliminar"}
        
        except Exception as e:
            print("Error al eliminar producto:", e)
            return {"error": "No se pudo eliminar el producto"}
        

     @staticmethod
     def filtrar_productos(nombre=None, precio_min=None, precio_max=None, stock_min=None):

        

        # Construcción dinámica de la consulta SQL
        query = "SELECT * FROM productos WHERE 1=1"
        params = []

        if nombre:
            query += " AND nombre_producto LIKE %s"
            params.append(f"%{nombre}%")
        if precio_min is not None:
            query += " AND precio >= %s"
            params.append(precio_min)
        if precio_max is not None:
            query += " AND precio <= %s"
            params.append(precio_max)
        if stock_min is not None:
            query += " AND stock >= %s"
            params.append(stock_min)
        print("Consulta SQL:", query)  # Depuración
        print("Parámetros:", params)  # Depuración

        cursor.execute(query, params)
        productos = cursor.fetchall()
        print("Resultados obtenidos:", productos)  # Depuración


        # Convertir los productos a un formato JSON serializable
        productos_lista = [
            {
                "id_producto": p[0],
                "nombre_producto": p[1],
                "descripcion": p[2],
                "precio": p[3],
                "stock": p[4],
                "id_proveedor": p[5],
            }
            for p in productos
        ]
        return productos_lista
     @staticmethod
     def actualizar_stock(id_producto, cantidad):

            try:

                sql = """
                UPDATE productos
                SET stock = stock - %s
                WHERE id_producto = %s
                """

                cursor.execute(sql, (cantidad, id_producto))
                conexion.commit()

                return True

            except Exception as e:
                print("Error actualizando stock:", e)
                return False

class Proveedores:
    def __init__(self,nombre_empresa,contacto,email):
        self.nombre_empresa = nombre_empresa
        self.contacto = contacto
        self.email = email

    def guardar(self):
        try:                  
            sql = "INSERT INTO proveedores (nombre_empresa, contacto, email) VALUES (%s, %s, %s)"  # <-- Cambié VALUE a VALUES
            valores = (self.nombre_empresa, self.contacto, self.email)
            cursor.execute(sql, valores)
            conexion.commit()
            print("Proveedor guardado en la base de datos.")
            return True
        except Exception as e:        
            print("Error en guardar el proveedor:", str(e))  
            return {"error": "No se pudo guardar el proveedor"}

        
    @staticmethod
    def obtener_todos():
        try:
            cursor.execute("SELECT * FROM proveedores")
            proveedores = cursor.fetchall()
            return proveedores
        except Exception as e:
            print("Error al obtener los proveedores:", str(e))
            return {"error": "No se pudo obtener la lista de proveedores"}
        

    def actualizar(id_proveedor, datos):
            
            try:

                cursor.execute("SELECT * FROM proveedores WHERE id_proveedor = %s", (id_proveedor,))
                proveedor = cursor.fetchone()

                if not proveedor:
                    return {"error": "proveedor no encontrado"}

                # Construimos la consulta de actualización dinámicamente
                sql = "UPDATE proveedores SET nombre_empresa = %s, contacto = %s, email = %s WHERE id_proveedor = %s"
                valores = (
                    datos["nombre_empresa"],
                    datos["contacto"],
                    datos["email"],                                     
                    id_proveedor
                )
                cursor.execute(sql, valores)
                conexion.commit()
                return {"mensaje": "proveedores actualizado correctamente"}
            except Exception as e:
                print("Error al actualizar proveedores:", e)
                return {"error": "No se pudo actualizar el proveedores"}
            
    @staticmethod
    def eliminar(id_proveedor):
        try:
            # Verificar si el proveedor existe
            cursor.execute("SELECT * FROM proveedores WHERE id_proveedor = %s", (id_proveedor,))
            proveedor = cursor.fetchone()
            
            if not proveedor:
                return {"error": "proveedores no encontrado"}

            # Si existe, eliminamos el proveedor
            sql = "DELETE FROM proveedores WHERE id_proveedor = %s"
            cursor.execute(sql, (id_proveedor,))
            conexion.commit()

            return {"mensaje": "proveedor eliminado correctamente"} if cursor.rowcount > 0 else {"error": "No se pudo eliminar"}
        
        except Exception as e:
            print("Error al eliminar proveedor:", e)
            return {"error": "No se pudo eliminar el proveedor"}

class Clientes:

    def __init__(self, id_usuarios,direccion,telefono):
        self.id_usuarios = id_usuarios
        self.direccion = direccion
        self.telefono= telefono

    def guardar(self):

        try:
            sql ="INSERT INTO clientes (id_usuarios, direccion, telefono) VALUES (%s,%s,%s)"
            valores = (self.id_usuarios,self.direccion, self.telefono)
            cursor.execute(sql,valores)
            conexion.commit()
            print("Clientes Guardado Correctamente")
            return True
        except Exception as e:
            print("Error en guardar el proveedor:", str(e))  
            return {"error": "No se pudo guardar el proveedor"}
        
    @staticmethod
    def obtener_todos():
        try:
            cursor.execute("SELECT * FROM clientes")
            clientes = cursor.fetchall()
            return clientes
        except Exception as e:
            print("Error al obtener los clientes:", str(e))
            return {"error": "No se pudo obtener la lista de clientes"}
        
    def actualizar(id_clientes, datos):
            
            try:

                cursor.execute("SELECT * FROM clientes WHERE id_clientes = %s", (id_clientes,))
                cliente = cursor.fetchone()

                if not cliente:
                    return {"error": "cliente no encontrado"}

                # Construimos la consulta de actualización dinámicamente
                sql = "UPDATE clientes SET id_usuarios = %s, direccion = %s, telefono = %s WHERE id_clientes = %s"
                valores = (
                    datos["id_usuarios"],
                    datos["direccion"],
                    datos["telefono"],                                     
                    id_clientes
                )
                cursor.execute(sql, valores)
                conexion.commit()
                return {"mensaje": "clientes actualizado correctamente"}
            except Exception as e:
                print("Error al actualizar clientes:", e)
                return {"error": "No se pudo actualizar el clientes"}
            
    @staticmethod
    def eliminar(id_clientes):
        try:
            # Verificar si el cliente existe
            cursor.execute("SELECT * FROM clientes WHERE id_clientes = %s", (id_clientes,))
            cliente = cursor.fetchone()
            
            if not cliente:
                return {"error": "clientes no encontrado"}

            # Si existe, eliminamos el cliente
            sql = "DELETE FROM clientes WHERE id_clientes = %s"
            cursor.execute(sql, (id_clientes,))
            conexion.commit()

            return {"mensaje": "cliente eliminado correctamente"} if cursor.rowcount > 0 else {"error": "No se pudo eliminar"}
        
        except Exception as e:
            print("Error al eliminar cliente:", e)
            return {"error": "No se pudo eliminar el cliente"}
        
class Ventas:

    def __init__(self, fecha_venta, id_clientes, total, metodo_pago, id_usuarios):
        self.fecha_venta = fecha_venta
        self.id_clientes = id_clientes
        self.total = total
        self.metodo_pago = metodo_pago
        self.id_usuarios = id_usuarios

    def guardar(self):


        try:

            sql = """
            INSERT INTO ventas
            (fecha_venta, id_clientes, total, metodo_pago, id_usuarios)
            VALUES (%s,%s,%s,%s,%s)
            """

            valores = (
                self.fecha_venta,
                self.id_clientes,
                self.total,
                self.metodo_pago,
                self.id_usuarios
            )

            cursor.execute(sql, valores)
            conexion.commit()

            print("La venta fue guardada correctamente")

            # Devuelve el id de la venta creada
            return cursor.lastrowid

        except Exception as e:

            print("Error al guardar venta:", e)

            # Devuelve None cuando falle
            return None
    @staticmethod
    def obtener_todas():

        try:

            cursor.execute("""
                SELECT
                    id_venta,
                    fecha_venta,
                    id_clientes,
                    total,
                    metodo_pago,
                    id_usuarios
                FROM ventas
                ORDER BY id_venta DESC
            """)

            ventas = cursor.fetchall()

            lista = []

            for venta in ventas:

                lista.append({

                    "id_venta": venta[0],
                    "fecha_venta": str(venta[1]),
                    "id_clientes": venta[2],
                    "total": float(venta[3]),
                    "metodo_pago": venta[4],
                    "id_usuarios": venta[5]

                })

            return lista

        except Exception as e:

            print(e)
            return []

class DetalleVenta:

    def __init__(self,id_venta,id_producto,cantidad,precio,subtotal):

        self.id_venta = id_venta
        self.id_producto = id_producto
        self.cantidad = cantidad
        self.precio = precio
        self.subtotal = subtotal


    def guardar(self):

        try:

            sql = """
            INSERT INTO detalle_ventas
            (id_venta,id_producto,cantidad,precio,subtotal)
            VALUES(%s,%s,%s,%s,%s)
            """

            valores = (
                self.id_venta,
                self.id_producto,
                self.cantidad,
                self.precio,
                self.subtotal
            )

            cursor.execute(sql,valores)
            conexion.commit()

            return True

        except Exception as e:

            print(e)
            return False      


        
        

    

            

    








