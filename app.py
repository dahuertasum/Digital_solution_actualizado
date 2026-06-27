# Importaciones de módulos necesarios de Flask y otras librerías
from flask import Flask, jsonify, request
# Importa funciones para el manejo de JWT
from flask_jwt_extended import JWTManager, create_access_token, jwt_required
# Importa bcrypt para el manejo y comparación de contraseñas encriptadas
import bcrypt
# Importa el conector de MySQL para conectarse a la base de datos
import mysql.connector
# Importa los modelos definidos (Usuario, Producto, Proveedores, Clientes) de la carpeta models
from models.usuario import Usuario, Producto, Proveedores, Clientes, Ventas
# Importa el decorador personalizado para restricciones basadas en roles
from decoradores import requiere_rol
# Importa CORS para permitir solicitudes desde otros orígenes (por ejemplo, desde tu frontend en React)
from flask_cors import CORS
from models.usuario import Usuario, Producto, Ventas, DetalleVenta
# Importa json, si necesitas manipular datos en formato JSON
import json
import requests
SECRET_KEY_RECAPTCHA = "6Le_J5ErAAAAALLIx4DtWU9hKUoHi33CUNFBJbb5"


# Inicializa la aplicación Flask
app = Flask(__name__)
# Habilita CORS en la aplicación para permitir solicitudes desde otros dominios (ej: React en localhost:3000)
CORS(app)

# Configuración de la clave secreta para JWT (se utiliza para firmar los tokens)
app.config["JWT_SECRET_KEY"] = "Daniel-super-key"

# Inicializa el manejador de JWT en la aplicación
jwt = JWTManager(app)


conexion = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Daniel199706*",
    database="digital_solution"
)
cursor = conexion.cursor(dictionary=True)





# ------------------------------------------------------------------
# RUTAS PARA USUARIOS
# ------------------------------------------------------------------

@app.route("/crear-admin", methods=["GET"])
def crear_admin():
    password_plana = "admin123"

    # Encriptar con bcrypt (coherente con el login)
    password_hash = bcrypt.hashpw(
        password_plana.encode(),
        bcrypt.gensalt()
    ).decode()

    sql = """
    INSERT INTO usuarios (nombre, email, contraseña, id_rol)
    VALUES (%s, %s, %s, %s)
    """

    valores = (
        "Administradorr",
        "admin@adminn.com",
        password_hash,
        1  # 👈 ADMIN
    )

    cursor.execute(sql, valores)
    conexion.commit()

    return jsonify({
        "mensaje": "Administrador creado correctamente",
        "email": "admin@admin.com",
        "password": "admin123"
    })


        
# Endpoint para obtener la lista de usuarios (requiere que el usuario esté autenticado)
@app.route("/usuarios", methods=["GET"])
@jwt_required()  # Solo usuarios autenticados pueden ver la lista
def obtener_usuarios():
    # Llama al método estático del modelo Usuario para obtener todos los usuarios
    usuarios = Usuario.obtener_todos()
    # Retorna la lista de usuarios en formato JSON con código de estado 200 (OK)
    return jsonify(usuarios)


# Endpoint para el login (autenticación de usuario)
@app.route("/login", methods=["POST"])

def login():
    # Obtiene el JSON enviado en la solicitud POST
    data = request.get_json()
    # Extrae el email y la contraseña (asegúrate de que en el JSON la clave sea "contraseña")

    email = data.get("email")
    contraseña = data.get("contraseña")
    captcha_token = data.get("captcha_token")
    #Captchan---------------------------------------------------
    if not captcha_token:

        return jsonify({"error": "Falta el captcha"}), 400

    # Verificar el CAPTCHA con Google
    response = requests.post(
        'https://www.google.com/recaptcha/api/siteverify',
        data={
            'secret': SECRET_KEY_RECAPTCHA,
            'response': captcha_token
        }
    )

    result = response.json()
    print("Resultado reCAPTCHA:", result)

    if not result.get('success'):
        return jsonify({'error': 'Falló la verificación CAPTCHA'}), 400




    #------------------------------------------------------------------
    # Conecta a la base de datos MySQL usando las credenciales y la base de datos "digital_solution"
   
    # Crea un cursor que retorna diccionarios (para poder acceder a los campos por nombre)
    

    try: 
        # Ejecuta una consulta SQL para buscar al usuario según su email
        query = "SELECT id_usuarios, contraseña, id_rol, nombre  FROM usuarios WHERE email = %s"
        cursor.execute(query, (email,))
        # Obtiene la primera fila (si existe) con los datos del usuario
        usuario = cursor.fetchone()

        # Verifica que se haya encontrado el usuario y que la contraseña proporcionada coincida con la almacenada (usando bcrypt)
        if usuario and bcrypt.checkpw(contraseña.encode(), usuario["contraseña"].encode()):
            # Crea el token de acceso usando el ID del usuario (convertido a string) y agrega el rol como "additional_claims"
            token = create_access_token(
                identity=str(usuario["id_usuarios"]),  # El identity debe ser un string (por eso se usa str())
                additional_claims={"id_rol": usuario["id_rol"]}  # Guarda el id_rol en los claims del token
            )
            tipo_usuario = "Admin" if usuario["id_rol"] == 1 else "Cliente"
        
            # Retorna el token en formato JSON con código 200 (OK)
            return jsonify({"token": token,
                            "tipo_usuario": tipo_usuario,
                            "nombre": usuario["nombre"]}), 200
          
        else:
            # Si no se encuentra el usuario o la contraseña no coincide, retorna un error de credenciales incorrectas
            return jsonify({"error": "Credenciales incorrectas"}), 401
    except Exception as e:
        print("Error en login:", e)
        return jsonify({"error": "Ocurrió un error en el servidor"}), 500
          
            
    
    
# Endpoint para actualizar un usuario (PUT) basado en su id
@app.route("/usuarios/<int:id_usuarios>", methods=["PUT"])
def actualizar_usuario(id_usuarios):
    # Obtiene los datos JSON enviados en la solicitud
    datos = request.json
    # Llama al método actualizar del modelo Usuario, pasando el id y los datos
    resultado = Usuario.actualizar(id_usuarios, datos)

    # Si el resultado contiene "error", retorna ese error con código 400 (Bad Request)
    if "error" in resultado:
        return jsonify(resultado), 400
    # Si la actualización fue exitosa, retorna el resultado con código 200 (OK)
    return jsonify(resultado), 200

# Endpoint para eliminar un usuario basado en su id (DELETE)
@app.route("/usuarios/<int:id_usuarios>", methods=["DELETE"])
@jwt_required()  # Solo usuarios autenticados pueden eliminar
def eliminar_usuario(id_usuarios):
    # Llama al método eliminar del modelo Usuario, pasando el id del usuario
    resultado = Usuario.eliminar(id_usuarios)
    if resultado:
        return jsonify({"mensaje": "Usuario eliminado correctamente"}), 200
    else:
        return jsonify({"error": "No se pudo eliminar el usuario"}), 500


# Endpoint para crear un nuevo usuario (POST)
@app.route("/usuarios", methods=["POST"])
def crear_usuario():

    datos = request.json

    nuevo_usuario = Usuario(
        nombre=datos["nombre"],
        email=datos["email"],
        contraseña=datos["contraseña"],
        tipo_usuario="Admin",   # Se asigna automáticamente
        id_rol=2                  # 2 = Cliente
    )

    resultado = nuevo_usuario.guardar()

    if resultado:
        return jsonify({
            "mensaje": "Usuario creado correctamente"
        }), 201

    return jsonify({
        "error": "No se pudo crear el usuario"
    }), 500



    

# ------------------------------------------------------------------
# RUTAS PARA PRODUCTOS
# ------------------------------------------------------------------

# Endpoint para crear un producto (POST)
# Solo permiten crear productos aquellos usuarios que cumplan con el rol requerido (por ejemplo, rol 1)
@app.route("/productos", methods=["POST"])
@requiere_rol(1)
def crear_productos():
    # Obtiene los datos JSON enviados en la solicitud
    datos= request.json
    # Crea una instancia del modelo Producto usando los datos recibidos
    nuevo_producto = Producto(
        nombre_producto= datos["nombre_producto"],
        descripcion = datos["descripcion"],
        precio= datos["precio"],
        stock = datos["stock"],
        id_proveedor = datos["id_proveedor"]
    )
    # Llama al método guardar del modelo Producto
    resultado = nuevo_producto.guardar()
    if resultado:
        return jsonify({"mensaje": "Producto creado correctamente"}), 201
    else:
        return jsonify({"error": "No se pudo crear el producto"}), 400
    
# Endpoint para obtener la lista de productos (GET)
@app.route("/productos", methods=["GET"])
def obtener_productos():
    # Llama al método obtener_todos() del modelo Producto para recuperar todos los productos
    productos = Producto.obtener_todos()

    return jsonify(productos), 200

# Endpoint para actualizar un producto basado en su id (PUT)
@app.route("/productos/<int:id_producto>", methods=["PUT"])
def actualizar_producto(id_producto):
    # Obtiene los datos JSON enviados en la solicitud
    datos = request.json
    # Llama al método actualizar del modelo Producto, pasando el id y los nuevos datos
    resultado = Producto.actualizar(id_producto, datos)

    if "error" in resultado:
        return jsonify(resultado), 400  # Retorna error con código 400
    return jsonify(resultado), 200  # Si la actualización fue exitosa, retorna el resultado con código 200

# Endpoint para eliminar un producto basado en su id (DELETE)
@app.route("/productos/<int:id_producto>", methods=["DELETE"])
@jwt_required()  # Solo usuarios autenticados pueden eliminar productos
def eliminar_producto(id_producto):
    # Llama al método eliminar del modelo Producto, pasando el id
    resultado = Producto.eliminar(id_producto)
    if resultado:
        return jsonify({"mensaje": "Producto eliminado correctamente"}), 200
    else:
        return jsonify({"error": "No se pudo eliminar el Producto"}), 500
    
@staticmethod
def actualizar_stock(id_producto,cantidad):

    try:

        sql="""
        UPDATE productos
        SET stock = stock - %s
        WHERE id_producto=%s
        """

        cursor.execute(sql,(cantidad,id_producto))
        conexion.commit()

        return True

    except Exception as e:

        print(e)
        return False
    

# ------------------------------------------------------------------
# RUTAS PARA PROVEEDORES
# ------------------------------------------------------------------

# Endpoint para crear un proveedor (POST)
@app.route("/proveedores", methods=["POST"])
def crear_proveedores():
    # Obtiene los datos JSON enviados en la solicitud
    datos= request.json
    # Crea una instancia del modelo Proveedores con los datos recibidos
    nuevo_proveedores = Proveedores(
        nombre_empresa= datos["nombre_empresa"],
        contacto = datos["contacto"],
        email= datos["email"],
    )
    # Llama al método guardar del modelo Proveedores
    resultado = nuevo_proveedores.guardar()
    if resultado:
        return jsonify({"mensaje": "Proveedor creado correctamente"}), 201
    else:
        return jsonify({"error": "No se pudo crear un proveedor"}), 400
    
# Endpoint para obtener la lista de proveedores (GET)
@app.route("/proveedores", methods=["GET"])
def obtener_proveedores():
    # Llama al método obtener_todos() del modelo Proveedores
    proveedor = Proveedores.obtener_todos()
    return jsonify(proveedor), 200

# Endpoint para actualizar un proveedor (PUT)
@app.route("/proveedores/<int:id_proveedor>", methods=["PUT"])
def actualizar_proveedor(id_proveedor):
    # Obtiene los datos JSON enviados en la solicitud
    datos = request.json
    # Llama al método actualizar del modelo Proveedores, pasando el id y los nuevos datos
    resultado = Proveedores.actualizar(id_proveedor, datos)

    if "error" in resultado:
        return jsonify(resultado), 400
    return jsonify(resultado), 200

# Endpoint para eliminar un proveedor (DELETE)
# NOTA: En la ruta se utiliza "<int:id_producto>", pero debería ser "<int:id_proveedor>" para ser coherente.
@app.route("/proveedores/<int:id_proveedor>", methods=["DELETE"])
@jwt_required()  # Solo usuarios autenticados pueden eliminar proveedores
def eliminar_proveedor(id_proveedor):
    # Llama al método eliminar del modelo Proveedores, pasando el id
    resultado = Proveedores.eliminar(id_proveedor)
    if resultado:
        return jsonify({"mensaje": "Proveedor eliminado correctamente"}), 200
    else:
        return jsonify({"error": "No se pudo eliminar el Proveedor"}), 500

# ------------------------------------------------------------------
# RUTAS PARA CLIENTES
# ------------------------------------------------------------------

# Endpoint para crear un cliente (POST)
@app.route("/clientes", methods=["POST"])
def crear_clientes():
    # Obtiene los datos JSON enviados en la solicitud
    datos= request.json
    # Crea una instancia del modelo Clientes con los datos recibidos
    nuevo_clientes = Clientes(
        id_usuarios= datos["id_usuarios"],
        direccion= datos["direccion"],
        telefono= datos["telefono"],
    )
    # Llama al método guardar del modelo Clientes
    resultado = nuevo_clientes.guardar()
    if resultado:
        return jsonify({"mensaje": "Cliente creado correctamente"}), 201
    else:
        return jsonify({"error": "No se pudo crear un cliente"}), 400
    
# Endpoint para obtener la lista de clientes (GET)
@app.route("/clientes", methods=["GET"])
def obtener_clientes():
    # Llama al método obtener_todos() del modelo Clientes para recuperar todos los clientes
    clientes = Clientes.obtener_todos()
    return jsonify(clientes), 200

# Endpoint para actualizar un cliente (PUT)
@app.route("/clientes/<int:id_clientes>", methods=["PUT"])
def actualizar_cliente(id_clientes):
    # Obtiene los datos JSON enviados en la solicitud
    datos = request.json
    # Llama al método actualizar del modelo Clientes, pasando el id y los datos nuevos
    resultado = Clientes.actualizar(id_clientes, datos)

    if "error" in resultado:
        return jsonify(resultado), 400
    return jsonify(resultado), 200

# Endpoint para eliminar un cliente (DELETE)
@app.route("/clientes/<int:id_clientes>", methods=["DELETE"])
@jwt_required()  # Solo usuarios autenticados pueden eliminar clientes
def eliminar_cliente(id_clientes):
    # Llama al método eliminar del modelo Clientes, pasando el id
    resultado = Clientes.eliminar(id_clientes)
    if resultado:
        return jsonify({"mensaje": "Cliente eliminado correctamente"}), 200
    else:
        return jsonify({"error": "No se pudo eliminar el Cliente"}), 500
    



# ------------------------------------------------------------------
# RUTAS PARA VENTAS
# ------------------------------------------------------------------
@app.route("/ventas", methods=["POST"])

def crear_ventas():
     datos= request.json

     nueva_ventas = Ventas(
         fecha_venta=  datos["fecha_venta"],
         id_clientes= datos["id_clientes"],
         total= datos["total"],
         metodo_pago= datos[ "metodo_pago"],
         id_usuarios= datos["id_usuarios"]
                    

    )
     resultado = nueva_ventas.guardar()
     if resultado:
        return jsonify({"mensaje": "Venta fue creada correctamente"}), 201
     else:
        return jsonify({"error": "No se pudo crear la venta"}), 400
     
@app.route("/ventas", methods=["GET"])
@jwt_required()
def obtener_ventas():

    ventas = Ventas.obtener_todas()

    return jsonify(ventas), 200
         
    

# ------------------------------------------------------------------
# RUTAS PARA Detalles_Ventas
# ------------------------------------------------------------------

@app.route("/finalizar-compra",methods=["POST"])
def finalizar_compra():

    datos=request.json
    print(datos)

    venta=Ventas(

        datos["fecha_venta"],
        datos["id_clientes"],
        datos["total"],
        datos["metodo_pago"],
        datos["id_usuarios"]

    )

    id_venta=venta.guardar()
    if id_venta is None:
        return jsonify({
            "error": "No se pudo guardar la venta"
        }), 400

    for producto in datos["productos"]:

        subtotal=producto["precio"]*producto["cantidad"]

        detalle=DetalleVenta(

            id_venta,
            producto["id_producto"],
            producto["cantidad"],
            producto["precio"],
            subtotal

        )

        detalle.guardar()

        Producto.actualizar_stock(

            producto["id_producto"],
            producto["cantidad"]

        )

    return jsonify({

        "mensaje":"Compra realizada correctamente"

    }),201



# ------------------------------------------------------------------
# RUTAS PARA INSERTAR PRODUCTOS EN MASA
# ------------------------------------------------------------------
@app.route('/productos')
def get_productos():
    with open('productos.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
    return jsonify(data)


     


# ------------------------------------------------------------------
# Punto de entrada de la aplicación Flask
# ------------------------------------------------------------------
if __name__ == "__main__":
    # Inicia la aplicación en modo debug para facilitar la depuración
    app.run(debug=True)
