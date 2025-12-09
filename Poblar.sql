USE inventario;

-- ===========================
-- POBLAR CATEGORÍAS
-- ===========================
INSERT INTO categorias (nombre, descripcion) VALUES
('Electrónica', 'Dispositivos electrónicos y componentes.'),
('Hogar', 'Artículos del hogar y cocina.'),
('Moda', 'Ropa y accesorios.'),
('Libros', 'Libros de diferentes géneros.');

-- ===========================
-- POBLAR PRODUCTOS
-- (30 PRODUCTOS)
-- ===========================
INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria) VALUES
('Smartphone S20', 'Teléfono inteligente gama media-alta.', 8500, 40, 1),
('Laptop Pro 15', 'Laptop para trabajo profesional.', 18500, 25, 1),
('Teclado Mecánico RGB', 'Teclado gamer retroiluminado.', 1200, 80, 1),
('Mouse Wireless', 'Ratón inalámbrico.', 350, 120, 1),
('Monitor 27" FullHD', 'Monitor de alta definición.', 3100, 35, 1),
('Licuadora 600W', 'Licuadora para cocina.', 670, 100, 2),
('Set de Sartenes', 'Juego de sartenes antiadherentes.', 820, 90, 2),
('Plancha de vapor', 'Plancha para ropa.', 540, 60, 2),
('Aspiradora Hogar', 'Aspiradora de uso doméstico.', 1800, 30, 2),
('Cafetera 12 tazas', 'Cafetera clásica.', 430, 50, 2),
('Camisa Casual Azul', 'Camisa de manga larga.', 350, 70, 3),
('Pantalón Jeans Clásico', 'Jeans de mezclilla.', 450, 90, 3),
('Tenis Deportivos', 'Calzado deportivo.', 780, 110, 3),
('Sudadera Unisex', 'Sudadera con capucha.', 520, 130, 3),
('Gorra Negra', 'Gorra ajustable.', 150, 200, 3),
('Libro: La sombra del viento', 'Novela popular.', 250, 60, 4),
('Libro: El Quijote', 'Clásico de literatura.', 180, 80, 4),
('Libro: Programación Java', 'Guía para aprender Java.', 300, 45, 4),
('Libro: Cocina Italiana', 'Recetario.', 220, 100, 4),
('Libro: Ciencia para Todos', 'Divulgación científica.', 275, 50, 4);

-- ===========================
-- POBLAR MOVIMIENTOS
-- ===========================
INSERT INTO movimientos_stock (id_producto, tipo, cantidad, descripcion) VALUES
(1, 'entrada', 20, 'Reposición de inventario'),
(1, 'salida', 5, 'Venta local'),
(2, 'entrada', 10, 'Proveedor principal'),
(3, 'salida', 8, 'Venta mostrador'),
(4, 'entrada', 40, 'Llegada nuevo lote'),
(5, 'salida', 3, 'Salida a sucursal'),
(6, 'entrada', 15, 'Proveedor cocina'),
(7, 'salida', 4, 'Merma'),
(8, 'entrada', 25, 'Lote mensual'),
(9, 'salida', 2, 'Consumo interno'),
(10, 'entrada', 12, 'Nuevo lote'),
(11, 'salida', 6, 'Venta'),
(12, 'entrada', 30, 'Reposición'),
(13, 'salida', 7, 'Venta'),
(14, 'entrada', 18, 'Nuevo lote'),
(15, 'salida', 9, 'Venta'),
(16, 'entrada', 20, 'Reposición editorial'),
(17, 'entrada', 10, 'Reposición editorial'),
(18, 'salida', 4, 'Venta'),
(19, 'entrada', 22, 'Ingreso inventario');
