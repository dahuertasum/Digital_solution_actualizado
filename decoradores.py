from flask_jwt_extended import get_jwt_identity, verify_jwt_in_request, get_jwt
from functools import wraps
from flask import jsonify

def requiere_rol(*roles_permitidos):
    def decorador(f):
        @wraps(f)
        def funcion_verificada(*args, **kwargs):
            verify_jwt_in_request()
            identidad = get_jwt_identity()  # Solo obtiene el ID del usuario
            claims = get_jwt()  # Aquí obtenemos el id_rol correctamente

            

            if "id_rol" not in claims or claims["id_rol"] not in roles_permitidos:
                return jsonify({"error": "Acceso no autorizado"}), 403

            return f(*args, **kwargs)
        return funcion_verificada
    return decorador