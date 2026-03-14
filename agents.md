# AGENTS.md

## Descripción del Proyecto

Smashing Burger es una aplicación web para tomar pedidos online de una hamburguesería.

### Objetivos del MVP

- Mostrar el menú de productos.
- Permitir agregar productos al carrito.
- Permitir dejar comentarios por producto.
- Completar un checkout simple.
- Registrar el pedido.
- Enviar el pedido por WhatsApp con un mensaje prearmado.
- Permitir a administración ver los pedidos entrantes.

## Identidad de Marca

La marca debe sentirse:

- cartoon
- divertida
- juvenil
- moderna
- rápida

El logo y la comunicación visual deben transmitir:

- personalidad
- energía
- cercanía
- velocidad de atención

## Guía Visual

### Estilo UI

- Prioridad mobile first.
- Interfaz limpia y rápida de usar.
- Componentes amables, redondeados y con buen aire.
- Evitar apariencia corporativa o genérica.
- Mantener una estética fast food moderna con tono cálido.

### Paleta

- Rojo principal: `#D94A38`
- Crema claro: `#F6E7C8`
- Amarillo cálido: `#F2B84B`
- Texto principal: `#2B2B2B`
- Fondo general: `#FFF7E6`

### Tipografía sugerida

- Fredoka para títulos o detalles con personalidad.
- Nunito o Poppins para lectura y formularios.

Evitar fuentes serias o demasiado neutras.

## Componentes Clave

### Tarjetas de producto

Cada card debe incluir:

- nombre
- descripción corta
- precio
- CTA para agregar al carrito

La card debe sentirse:

- redondeada
- liviana
- visualmente atractiva
- fácil de leer en móvil

### Botones

- CTA principal con rojo de marca.
- Botones secundarios claros, con borde suave.
- Estados hover y disabled visibles.

### Checkout

- Debe ser simple y rápido.
- Los campos esenciales son nombre, apellido, teléfono, email, dirección y método de pago.
- Si el pago es en efectivo, permitir informar con cuánto paga.

### Admin

- Debe mostrar pedidos entrantes de forma clara.
- Cada pedido debe incluir cliente, detalle, pago, total y fecha.

## Estado Actual del Proyecto

El MVP debería cubrir:

- menú
- carrito
- checkout
- envío por WhatsApp
- visualización de pedidos en admin

## Próximas Mejoras

- gestión de productos
- cambio de estado de pedidos
- persistencia en base de datos
- imágenes reales de productos
- autenticación para admin
