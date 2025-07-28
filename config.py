from flask import Flask
import mysql.connector

conexion = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Daniel199706*",
    database="digital_solution"
)
cursor = conexion.cursor()
