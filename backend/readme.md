# NaturApp - Backend API REST

Backend del proyecto NaturApp, desarrollado con **Express.js**. Expone los
endpoints REST consumidos por la app móvil (React Native + Expo).

## Tecnologías
- Node.js
- Express
- CORS

## Instalación

\`\`\`bash
npm install
\`\`\`

## Ejecución

\`\`\`bash
node server.js
\`\`\`

El servidor se levanta en el puerto **9090**, accesible en:
- Local: `http://localhost:9090`
- Red local: `http://TU_IP_LOCAL:9090` (usa `ipconfig` en Windows para obtenerla)

## Endpoints

| Método | Endpoint                  | Descripción                          |
|--------|----------------------------|---------------------------------------|
| GET    | /api/products               | Lista productos (filtro `?category=`) |
| GET    | /api/products/search?q=    | Busca productos por texto             |
| GET    | /api/products/:id           | Detalle de un producto                |
| GET    | /api/categories             | Lista de categorías                   |
| POST   | /api/orders                 | Crea un nuevo pedido                  |
| GET    | /api/orders                 | Historial de pedidos                  |
| GET    | /api/orders/:id             | Detalle de un pedido                  |
| POST   | /api/auth/login             | Login (devuelve token simulado)       |

##  Usuario de prueba
- Email: `demo@naturapp.com`
- Password: `123456`