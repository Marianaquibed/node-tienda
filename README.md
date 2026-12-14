# Tienda virtual (Pet Shop) con Node.js

Tienda web hecha con **Node.js + Express + EJS + MySQL**. Es la misma web que la versión de Symfony, pero con otra tecnología.

Qué incluye:

- Páginas de la tienda: Home, About, Service, Product, Price, Team, Testimonial, Blog, Detail y Contact.
- Carro de la compra que se guarda en la sesión del usuario.
- Registro, login y logout de usuarios.
- Panel `/admin` para añadir y borrar productos y miembros del equipo (solo administradores).
- Una pequeña API que devuelve un producto en JSON.

---

## 1. Qué es cada tecnología

| Tecnología | Para qué sirve | Equivalente en Symfony |
|---|---|---|
| **Node.js** | Ejecuta JavaScript fuera del navegador, en el servidor | PHP |
| **Express** | Framework web: define las rutas y responde a las peticiones | Symfony (Routing y Controllers) |
| **EJS** | Plantillas HTML con trozos de JavaScript (`<%= nombre %>`) | Twig |
| **MySQL** | Base de datos | MySQL (con Doctrine) |
| **mysql2** | Librería para hablar con MySQL desde Node | Doctrine DBAL |
| **npm** | Instala librerías y arranca el proyecto | Composer |

---

## 2. Requisitos

Necesitas tener instalado:

- **Node.js** (versión 18 o superior) y **npm**
- **MySQL** o **MariaDB**
- **Git** (para el repositorio)
- Opcional: **DBeaver** para ver la base de datos con una interfaz gráfica

Comprueba las versiones en la terminal:

```
node -v
npm -v
mysql --version
git --version
```

En Ubuntu se instalan con: `sudo apt install nodejs npm mysql-server git`

---

## 3. Instalación paso a paso

### Paso 1: descargar el proyecto

```
git clone https://github.com/Marianaquibed/node-tienda.git
cd node-tienda
```

### Paso 2: instalar las dependencias

```
npm install
```

Esto crea la carpeta `node_modules/` con todas las librerías que necesita el proyecto. Si no te sale error, ya está.

### Paso 3: crear la base de datos

Entra a MySQL y crea la base de datos `tienda`:

```
sudo mysql
```

Dentro, ejecuta:

```sql
CREATE DATABASE tienda CHARACTER SET utf8mb4;
USE tienda;

CREATE TABLE product (
  id INT AUTO_INCREMENT NOT NULL,
  name VARCHAR(255) NOT NULL,
  photo VARCHAR(255) NOT NULL,
  price DOUBLE PRECISION NOT NULL,
  PRIMARY KEY (id)
) DEFAULT CHARACTER SET utf8mb4;

CREATE TABLE team (
  id INT AUTO_INCREMENT NOT NULL,
  name VARCHAR(255) NOT NULL,
  photo VARCHAR(255) NOT NULL,
  designation VARCHAR(255) NOT NULL,
  PRIMARY KEY (id)
) DEFAULT CHARACTER SET utf8mb4;

CREATE TABLE `user` (
  id INT AUTO_INCREMENT NOT NULL,
  email VARCHAR(180) NOT NULL,
  roles JSON NOT NULL,
  password VARCHAR(255) NOT NULL,
  UNIQUE INDEX UNIQ_IDENTIFIER_EMAIL (email),
  PRIMARY KEY (id)
) DEFAULT CHARACTER SET utf8mb4;

EXIT;

El campo `photo` es solo el nombre del archivo, y la imagen debe existir en `public/img/`.

### Paso 4: configurar la conexión a MySQL

Abre el archivo `db.js`. Los datos por defecto son estos:

```js
host: '127.0.0.1',
user: 'root',
password: 'sa',
database: 'tienda',
```

### Paso 5: arrancar el proyecto

```
npm start
```

Cuando veas `http://localhost:3000` en la terminal, abre esa dirección en el navegador.

Para parar el servidor, pulsa **Ctrl + C** en la terminal.

---

## 4. Cómo crear un usuario administrador

El panel `/admin` solo lo pueden usar los usuarios con el rol `ROLE_ADMIN`.

1. Con el proyecto en marcha, entra en `http://localhost:3000/register` y crea tu cuenta.
2. En DBeaver (o en MySQL), ejecuta, cambiando el email por el tuyo:

```sql
UPDATE user SET roles = '["ROLE_ADMIN"]' WHERE email = 'tu@email.com';
```

3. Cierra sesión y vuelve a entrar. Aparecerá el enlace **Admin** en el menú.

---

## 5. Estructura de carpetas

```
node-tienda/
├── server.js            Arranque y configuración de la aplicación
├── db.js                Conexión a MySQL
├── package.json         Lista de librerías y comandos (npm start)
├── routes/              Las rutas (equivalen a los controladores de Symfony)
│   ├── page.js          Páginas: /, /about, /service, /product...
│   ├── api.js           API: /api/productos/:id
│   ├── cart.js          Carro: /cart, /cart/add/:id...
│   ├── auth.js          Login, registro y logout
│   └── admin.js         Panel de administración
├── services/            La lógica (equivalen a los servicios de Symfony)
│   ├── query.js         Funciones para consultar MySQL
│   ├── products.js      Consultas de productos
│   ├── team.js          Consultas del equipo
│   └── cart.js          Lógica del carro de la compra
├── middleware/          Código que se ejecuta antes de las rutas
│   ├── locals.js        Variables disponibles en todas las vistas
│   └── onlyAdmin.js     Protege /admin
├── helpers/
│   └── page.js          Dibuja una vista dentro de layout.ejs
├── views/               Plantillas EJS (equivalen a templates/ de Symfony)
│   ├── layout.ejs       Estructura común: cabecera, menú y pie
│   ├── page/            Home, about, service, price, team, testimonial, contact
│   ├── blog/            Blog y detalle
│   ├── product/         Listado de productos y ventanas del carro
│   ├── cart/            Página del carro
│   ├── partials/        Trozos reutilizables (menú, equipo...)
│   ├── security/        Login y registro
│   └── admin/           Panel de administración
└── public/              Archivos que el navegador descarga tal cual
    ├── css/  js/  img/  lib/
```

---

## 6. Cómo funciona (explicado paso a paso)

Cuando alguien abre `http://localhost:3000/product`, ocurre esto:

1. El navegador pide la dirección `/product`.
2. **`server.js`** recibe la petición y la manda al archivo de rutas correcto (`routes/page.js`).
3. La ruta `router.get('/product', ...)` pide los productos al servicio (`services/products.js`).
4. El servicio hace una consulta SQL a MySQL: `SELECT * FROM product`.
5. La ruta pasa los productos a la plantilla `views/product/product.ejs`.
6. La plantilla recorre los productos y crea el HTML.
7. `layout.ejs` le añade el menú y el pie de página.
8. El navegador recibe la página terminada.

### Qué hace cada pieza

- **`server.js`** es el punto de entrada. Configura Express (plantillas, archivos estáticos, sesiones) y conecta cada archivo de `routes/`. Termina con `app.listen(...)`, que enciende el servidor.
- **`routes/`** define qué se responde a cada dirección. Por ejemplo, `router.get('/about', ...)` atiende `/about`.
- **`services/`** contiene la lógica y las consultas a la base de datos, para no repetirlas en cada ruta.
- **`middleware/`** son funciones que se ejecutan **antes** de la ruta. `locals.js` prepara datos para todas las vistas (usuario, contador del carro). `onlyAdmin.js` bloquea a quien no sea administrador.
- **`views/`** son plantillas HTML con pequeños trozos de JavaScript.
- **`public/`** se sirve tal cual: CSS, JavaScript del navegador, imágenes y librerías.

### Cómo se escriben las plantillas EJS

| EJS | Para qué |
|---|---|
| `<%= producto.name %>` | Muestra un valor |
| `<%- include('../partials/_team') %>` | Incluye otra plantilla |
| `<% productos.forEach(function(p){ %> ... <% }) %>` | Recorre una lista |
| `<% if (user) { %> ... <% } %>` | Condición |

`<%= %>` muestra el valor escapando el HTML. `<%- %>` lo muestra sin escapar, y se usa para incluir plantillas.

---

## 7. Rutas de la web

### Páginas

| Dirección | Qué muestra |
|---|---|
| `/` | Home |
| `/about` | Quiénes somos y equipo |
| `/service` | Servicios |
| `/product` | Listado de productos |
| `/price` | Precios |
| `/team` | Equipo |
| `/testimonial` | Testimonios |
| `/blog` y `/detail` | Blog |
| `/contact` | Contacto |

### Usuarios

| Dirección | Qué hace |
|---|---|
| `/register` | Formulario de registro (email, contraseña de mínimo 6 caracteres y casilla de términos) |
| `/login` | Formulario de entrada |
| `/logout` | Cierra la sesión |
| `/admin` | Panel de administración (solo `ROLE_ADMIN`) |

### Carro y API (los usa el JavaScript de `public/js/app.js`)

| Método y dirección | Qué hace |
|---|---|
| `GET /cart` | Muestra la página del carro |
| `POST /cart/add/:id` | Añade un producto |
| `GET /cart/:id` | Devuelve ese producto del carro en JSON |
| `PATCH /cart/products/update` | Cambia la cantidad (recibe `id` y `quantity`) |
| `DELETE /cart/delete` | Quita un producto (recibe `id`) |
| `GET /api/productos/:id` | Devuelve un producto en JSON |

---

## 8. Equivalencias con Symfony

| Symfony | Node |
|---|---|
| `PageController`, `CartController`, `ApiController` | Archivos de `routes/` |
| `ProductsService`, `TeamService`, `CartService` | Archivos de `services/` |
| `templates/*.html.twig` | `views/*.ejs` |
| `base.html.twig` (`extends`) | `views/layout.ejs` |
| `{{ variable }}` | `<%= variable %>` |
| `path('about')` | Función `url('about')` |
| Doctrine y entidades | Consultas SQL con `mysql2` |
| `security.yaml` (`ROLE_ADMIN`) | `middleware/onlyAdmin.js` |
| EasyAdmin | `views/admin/index.ejs` |
| Composer (`composer.json`) | npm (`package.json`) |
| `symfony server:start` | `npm start` |