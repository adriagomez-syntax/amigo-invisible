# Amigo Invisible

[Deutsch](README.md) | [English](README.en.md) | **Español**

Una aplicación web para organizar sorteos de amigo invisible. Un administrador crea un sorteo y comparte un enlace privado con cada participante. Cada participante puede utilizar su enlace para consultar su asignación personal, sin necesidad de registrarse ni crear una cuenta.

**Aplicación online:** [Abrir la aplicación](https://d3w1mqtvafqb1b.cloudfront.net/)

## Funcionalidades

### Para administradores
- Crear sorteos y generar automáticamente las asignaciones aleatorias.
- Evitar que los participantes se asignen a sí mismos.
- Compartir los enlaces personales directamente desde el panel de administración (también desde dispositivos móviles).
- Consultar el UID de cada participante para poder volver a compartir su enlace cuando sea necesario.
- Comprobar si los participantes ya han consultado su asignación.
- Eliminar un sorteo.

El administrador accede mediante una única contraseña configurada a través de variables de entorno. No existen cuentas individuales de administrador.

### Para participantes
- Acceder a su asignación mediante un enlace personal.
- Consultar a quién deben hacer un regalo.
- Participar sin registro ni inicio de sesión.

El enlace personal contiene un UID que se utiliza para identificar al participante. Trátalo como información confidencial y compártelo únicamente con la persona destinataria.

## Capturas de pantalla

Coloca las siguientes cuatro imágenes en el directorio `docs/screenshots/`:

| Vista | Archivo |
|---|---|
| Página principal | `docs/screenshots/01-startseite.png` |
| Acceso de administrador | `docs/screenshots/02-admin-login.png` |
| Panel de administración | `docs/screenshots/03-admin-dashboard.png` |
| Asignación personal | `docs/screenshots/04-zuordnung.png` |

<!-- Cambia los nombres de archivo si es necesario y elimina estos comentarios cuando hayas añadido las capturas. -->
![Página principal](docs/screenshots/01-startseite.png)
![Acceso de administrador](docs/screenshots/02-admin-login.png)
![Panel de administración](docs/screenshots/03-admin-dashboard.png)
![Asignación personal](docs/screenshots/04-zuordnung.png)

## Tecnologías

### Frontend
- React con TypeScript
- Vite
- Tailwind CSS
- React Router
- Sass, HTML5 y CSS3

### Backend e infraestructura
- Node.js con TypeScript
- PostgreSQL 15
- Docker y Docker Compose
- AWS Elastic Beanstalk (instancia EC2)
- AWS CloudFront para servir la aplicación mediante HTTPS
- CORS
- Cookies de sesión para el área de administración

## Estructura del proyecto

```text
.
├── .ebextensions/             # Configuración de AWS Elastic Beanstalk
├── backend/
│   ├── api/
│   └── src/
│       ├── admin/             # Endpoints y lógica de administración
│       ├── invisible/         # Sorteos y asignaciones de participantes
│       ├── middleware/
│       └── utils/
├── db/                        # Esquema de PostgreSQL
├── db-init/                   # Scripts SQL de inicialización
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── locales/           # Traducciones
│       ├── pages/
│       ├── services/
│       └── styles/
├── docker-compose.yml
├── .env.example               # Plantilla de variables de entorno
└── README.md
```

## Requisitos previos

Para ejecutar el proyecto en local necesitas:

- [Docker](https://www.docker.com/get-started/)
- [Docker Compose](https://docs.docker.com/compose/)

## Instalación y ejecución local

1. Clona el repositorio:

   ```bash
   git clone https://github.com/adriagomez-syntax/amigo-invisible.git
   cd amigo-invisible
   ```

2. Crea el archivo de entorno:

   ```bash
   cp .env.example .env
   ```

3. Configura los valores de `.env` para tu entorno local. Utiliza el hash de contraseña esperado por la configuración del administrador y nunca subas credenciales reales al repositorio.

4. Construye e inicia todos los servicios con Docker Compose:

   ```bash
   docker compose up --build
   ```

5. Abre la aplicación utilizando la dirección local configurada para el frontend. Los puertos y las URL correspondientes están definidos en `.env.example` y/o `docker-compose.yml`.

Para detener los servicios:

```bash
docker compose down
```

Para eliminar también la red, los contenedores y el volumen persistente de la base de datos:

```bash
docker compose down -v
```

**Aviso:** `docker compose down -v` también elimina los datos de PostgreSQL almacenados en el volumen de Docker.

## Variables de entorno

Las variables necesarias y sus valores de ejemplo están documentados en [`.env.example`](.env.example). Crea tu archivo `.env` a partir de esta plantilla y adapta los valores a tu entorno.

El archivo `.env` puede contener información sensible. No lo subas a Git ni lo compartas públicamente. Las credenciales y secretos de producción deben proporcionarse mediante un mecanismo de configuración seguro.

## Modelo de datos

La base de datos PostgreSQL utiliza dos tablas principales:

- `invisible_groups`: almacena los sorteos creados.
- `invisible_participants`: almacena los participantes de cada sorteo, sus asignaciones y si ya han consultado el resultado.

Los participantes se identifican mediante UUID. Al eliminar un sorteo, sus registros de participantes también se eliminan gracias a la relación de clave externa con `ON DELETE CASCADE`.

## Despliegue

La aplicación está desplegada en AWS:

- **AWS Elastic Beanstalk** gestiona el entorno de aplicación sobre una instancia EC2.
- **AWS CloudFront** proporciona el acceso público mediante HTTPS.

**Aplicación en producción:** [https://d3w1mqtvafqb1b.cloudfront.net/](https://d3w1mqtvafqb1b.cloudfront.net/)

## Seguridad y privacidad

- Los participantes no necesitan una cuenta. Su enlace personal con UID permite acceder a su asignación.
- Los enlaces personales deben tratarse como credenciales confidenciales y no compartirse públicamente.
- El panel de administración utiliza cookies de sesión y una contraseña configurada de forma centralizada.
- Los archivos que contienen secretos, especialmente `.env`, no deben subirse al repositorio.

## Licencia

Este proyecto se distribuye bajo la licencia MIT. Consulta el archivo [`LICENSE`](LICENSE) para más información.

---

[Deutsche Version](README.md) · [English version](README.en.md)
