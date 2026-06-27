import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {

    const [carrito, setCarrito] = useState(() => {
        const datos = localStorage.getItem("carrito");
        return datos ? JSON.parse(datos) : [];
    });

    useEffect(() => {
        localStorage.setItem("carrito", JSON.stringify(carrito));
    }, [carrito]);

    const agregarProducto = (producto) => {

        setCarrito((prev) => {

            const existe = prev.find((p) => p.id === producto.id);

            if (existe) {
                return prev.map((p) =>
                    p.id === producto.id
                        ? { ...p, cantidad: p.cantidad + 1 }
                        : p
                );
            }

            return [...prev, { ...producto, cantidad: 1 }];
        });
    };

    const eliminarProducto = (id) => {
        setCarrito(carrito.filter((p) => p.id !== id));
    };

    const aumentarCantidad = (id) => {
        setCarrito(
            carrito.map((p) =>
                p.id === id ? { ...p, cantidad: p.cantidad + 1 } : p
            )
        );
    };

    const disminuirCantidad = (id) => {
        setCarrito(
            carrito
                .map((p) =>
                    p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p
                )
                .filter((p) => p.cantidad > 0)
        );
    };
    const vaciarCarrito = () => {
        setCarrito([]);
        localStorage.removeItem("carrito");
    };


    return (
        <CartContext.Provider
            value={{
                carrito,
                agregarProducto,
                eliminarProducto,
                aumentarCantidad,
                disminuirCantidad,
                vaciarCarrito
            }}
        >
            {children}
        </CartContext.Provider>
    );
};