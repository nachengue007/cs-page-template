<p align="center"> 
  <img src="./src/assets/logo-comunidad.png" alt="Logo comunidad" width="200">
</p>

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

# Counter-Strike Page Template – Web para Comunidades de CS1.6

Counter-Strike Page Template es un proyecto que busca que comunidades, ya sean chicas o grandes, puedan hacer su pagina de forma facil y rapida.

---

## 🚀 Objetivo del Proyecto

La web tiene como finalidad principal:

- Mostrar el **estado actual de los servidores** de la comunidad.
- Ofrecer un espacio para la **compra de VIP** (funcionalidad en desarrollo), cuyo objetivo es ayudar a cubrir los costos de mantenimiento de los servidores.
- **Promocionar nuestras redes sociales** y mantener informada a la comunidad.

---

## 🧩 Secciones Principales

### 🏠 Inicio
Pantalla principal de bienvenida a la comunidad, con información general y acceso rápido al resto de las secciones.

### 🖥️ Servidores
Sección dedicada a mostrar el estado actual de los servidores de la comunidad, permitiendo a los usuarios saber si están activos y disponibles.

### 💰 Ventas (En desarrollo)
Espacio destinado a la compra de **VIP**.  
Actualmente esta sección **no se encuentra implementada**, pero está pensada para permitir que los usuarios colaboren económicamente con el mantenimiento de los servidores.

### ❤️ Redes
Sección para promocionar y enlazar nuestras redes sociales, facilitando el contacto y la difusión de la comunidad.

---

## 🛠️ Tecnologías Utilizadas

- **React / Next.js**
- **TypeScript**
- **Tailwind CSS**
- **React Icons**
- **React Hot Toast**

El proyecto está desarrollado con un enfoque **responsive**, asegurando una correcta visualización tanto en dispositivos móviles como en PC.

---

## 📱 Diseño Responsive

- En dispositivos móviles, el menú se adapta con scroll horizontal para asegurar que todas las opciones sean accesibles.
- En escritorio, los botones del menú se muestran centrados para una mejor experiencia visual.

---

## 🔍 Obtención del Estado de los Servidores

El proyecto implementa un sistema propio para consultar en tiempo real el estado de los servidores de **Counter-Strike 1.6**, utilizando una API desarrollada con **Next.js (App Router)** y ejecutada en **runtime Node.js**.

### ⚙️ Enfoque utilizado

En lugar de depender de servicios externos, se utiliza la herramienta **gamedig** mediante su versión CLI, ejecutándola directamente desde el servidor usando procesos del sistema operativo.

Este enfoque permite:

- Consultar servidores reales en tiempo real
- Evitar límites de APIs externas
- Mantener control total sobre la lógica y el formato de respuesta
- Compartir y reutilizar el método en otros proyectos o comunidades

---

### 🧠 Funcionamiento general

1. Se define un endpoint `GET` en Next.js con `runtime = "nodejs"`.
2. Para cada servidor configurado (IP + puerto), se ejecuta el comando `gamedig` utilizando `npx`.
3. El proceso se lanza mediante `child_process.spawn`.
4. La salida del comando se captura en formato **JSON**.
5. La información se normaliza y se envía al frontend.

---

### 📡 Información obtenida por servidor

Para cada servidor, la API devuelve información como:

- Estado del servidor (`online / offline`)
- Nombre del servidor
- Mapa actual
- Cantidad de jugadores conectados
- Máximo de jugadores permitidos
- Lista de jugadores conectados
- IP y puerto
- Estado de contraseña (password)
- Mensaje de error en caso de que el servidor no esté disponible

Esto permite mostrar información clara, confiable y actualizada para los usuarios.

---

### 🛑 Manejo de errores

Si un servidor no responde o se encuentra inaccesible:

- Se captura el error
- El servidor se marca como **offline**
- Se devuelve un mensaje descriptivo del problema

Esto evita que un servidor caído afecte la consulta del resto.

---

### 🔁 Reutilización del método

El sistema está diseñado para ser fácilmente adaptable:

- Se pueden agregar o quitar servidores modificando un único arreglo
- Es posible cambiar el tipo de juego modificando la configuración de `gamedig`
- El formato de respuesta puede extenderse sin romper el frontend

El objetivo es que este método pueda servir como referencia para otras comunidades o desarrolladores.

---

### 📌 Nota importante

Este endpoint requiere ejecutarse en un entorno **Node.js**, ya que utiliza procesos del sistema operativo.  
Por este motivo, **no es compatible con runtimes Edge**.

---

## 📌 Estado del Proyecto

🟡 **En desarrollo activo**

- Visualización de servidores: ✅ Implementado  
- Compra de VIP: ❌ Pendiente  
- Redes sociales: ✅ Implementado  

---

## 🤝 Comunidad

**Counter-Strike Page Template** por ahora no tiene una comunidad, pero cualquier apoyo, sugerencia o colaboración es bienvenida.

---

## ⚙ Configuracion

Primero, creas un archivo que se llame .env en la raiz del proyecto, y ahi copias y pegas esto.

```bash
# Nombre de la comunidad
NEXT_PUBLIC_COMMUNITY_NAME = "Counter-Strike Page Template"

# Descriocion de la comunidad
NEXT_PUBLIC_COMMUNITY_DESCRIPTION = "Counter-Strike Page Template es un proyecto que busca que comunidades, ya sean chicas o grandes, puedan hacer su pagina de forma facil y rapida, y sobretodo gratuita"

# Lista de juegos
NEXT_PUBLIC_GAME_LIST = "AUTOMIX, DeathRun, Surf, etc"

# Lista de servers
## Estructura -> (Nombre del server):(ip):(puerto),(Nombre del server):(ip):(puerto), en caso de no tener servidores aun, solamente dejarlo en comillas vacias
NEXT_PUBLIC_SERVER_LIST = "#1 - LosPibesDelMix [AUTOMIX]:45.235.98.220:27262"

# Ventas
## Habilitar seccion de ventas
NEXT_PUBLIC_ENABLE_SALES = true
NEXT_PUBLIC_DESCRIPTION_SALES = "Por ahora el sistema de compras esta en desarrollo, aca puedes agregar un contacto modificando esta variable"
## Habilitar boton de Whatsapp, en caso de no querer el boton, solamente dejarlo en comillas vacias
NEXT_PUBLIC_NUMBER_WPP = "+541234567890"

# Redes
## Habilitar seccion de redes
NEXT_PUBLIC_ENABLE_SOCIAL = true
## Habilitar botones de redes sociales, en caso de no tener alguna de las redes, solamente dejarlo en comillas vacias
NEXT_PUBLIC_SOCIAL_INSTAGRAM = "https://www.instagram.com/"
NEXT_PUBLIC_SOCIAL_TIKTOK = "https://www.tiktok.com/"
NEXT_PUBLIC_SOCIAL_YOUTUBE = "https://www.youtube.com/"
NEXT_PUBLIC_SOCIAL_DISCORD = "https://discord.gg/" 
```

Una vez pegado este bloque de codigo, podes modificarlo libremente a tu gusto.

para cambiar de logo, necesitas ir a la carpeta ```src/assets``` y poner ahi el logo de tu comunidad y que se llame ```logo-comunidad.png```, y para cambiar el icono de la pagina, necesitas ir a la carpeta ```src/app``` y de ahi poner el logo de la comunidad en formato ICO y que se llame ```favicon.ico```

---

### IMPORTANTE ❗❗❗

El hosting debe aceptar conexiones UDP y TCP para que pueda funcionar el trackeo de servidores.

---

## 📄 Licencia

Este proyecto se distribuye bajo la licencia **MIT**.

El código es de acceso público y puede ser utilizado, modificado y distribuido libremente, siempre que se mantenga el aviso de copyright correspondiente.

El objetivo principal es compartir el método utilizado para la visualización del estado de servidores y fomentar el aprendizaje dentro de la comunidad.
