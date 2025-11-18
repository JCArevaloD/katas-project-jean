# Katas Project - Plataforma de Evaluación de Participantes

Este proyecto es una **plataforma web de evaluación de participantes** que permite a los jurados calificar a los participantes en diferentes criterios, listar tanto los usuarios como los jurados, posibilidad de eliminación de los mismos, calcular nota final, detallar si el usuario aprobó, mostrar un ranking ordenado de los participantes y generar un resumen en formato JSON descargable.

---

## 📦 Tecnologías utilizadas

- **Frontend:** React.js  
- **Backend:** Node.js + Express  
- **Frontend:** Bootstrap 
- **Base de datos:** MongoDB (Mongoose)  
- **Notificaciones / UI:** SweetAlert2  
- **HTTP requests:** Axios  

---

## ⚙️ Funcionalidades

### 1. Registro de calificaciones

- Los jurados pueden calificar a cada participante en tres categorías:
  - **Perfil/Hoja de Vida:** porcentaje 10%
  - **Habilidad comunicativa:** porcentaje 35%
  - **Conocimiento técnico/desarrollo:** porcentaje 55%
- La calificación máxima por categoría se define mediante la variable de ambiente `NOTA_MAXIMA`.

### 2. Cálculo de resultados finales

- Se suman las calificaciones de cada participante por criterio provistas por los jurados y se calcula una nota final ponderada.
- Se determina si el participante está **aprobado** si supera o iguala el 75% del puntaje máximo.

### 3. Ranking de participantes

- La tabla muestra todos los participantes con:
  - Posición en el ranking
  - ID
  - Nombre
  - Calificaciones por categoría
  - Nota final
  - Estado aprobado

### 4. Generación de resumen JSON

- Se puede generar un **archivo JSON descargable** con todo el resumen de resultados.
- El JSON incluye:
  - Posición
  - ID del participante
  - Nombre
  - Calificaciones por categoría
  - Nota final
  - Estado aprobado
  - Medalla (oro, plata, bronce si aplica)

---

## ⚡ Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/JCArevaloD/katas-project-jean.git
```

2. Instala las dependencias del backend:

```bash
cd katas-project-jean
npm install
```

3. Instala las dependencias del frontend:

```bash
cd client
npm install
```

4. Inicia el backend:

```bash
npm start
```

5. Inicia el frontend:

```bash
cd client
npm start
```

6. Abre en tu navegador [http://localhost:3000](http://localhost:3000)

7. Listo!

Este proyecto fue desarrollado por Jean Carlo Arevalo Diaz, para solucionar el desafio presentado por la prueba de conocimiento Kata Senior - Cloud Challenge 3 | Optimización del Proceso de Katas.