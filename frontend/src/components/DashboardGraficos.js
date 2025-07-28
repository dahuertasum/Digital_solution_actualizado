// src/components/DashboardGraficos.jsx
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { nombre: 'Productos', cantidad: 20 },
  { nombre: 'Ventas', cantidad: 35 },
  { nombre: 'Usuarios', cantidad: 10 },
  { nombre: 'Proveedores', cantidad: 5 },
];

const DashboardGraficos = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <h2 style={{ textAlign: 'center' }}>📈 Resumen General</h2>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="nombre" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="cantidad" fill="#007bff" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DashboardGraficos;
