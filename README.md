# Simulador de Carrito de Compras

Una simulación de e-commerce diseñada para dominar la gestión del estado global en React sin depender de librerías externas.

## Características Principales

* Operaciones CRUD completas (agregar, leer, actualizar cantidad y eliminar productos).
* Estado global centralizado y predecible.
* Arquitectura de componentes altamente escalable y desacoplada.

## Tecnologías Utilizadas

* **React** (v18+ / Vite)
* **JavaScript** (ES6+)
* **Manejo de Estilos:** CSS Modules
* **Calidad de Código:** ESLint (Neostandard)

## 📦 Instalación y Configuración

1. Clona este repositorio:
```bash
git clone https://github.com/JuanAG1003/Carrito-de-Compras-E-commerce-
```
2. Navega a la carpeta del proyecto:
```bash
cd Carrito-de-Compras-E-commerce-
```
3. Instala las dependencias:
```bash
npm install
```
4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

## Aprendizajes Clave y Desafíos
* Conceptos Practicados: Creación, provisión y consumo del estado global nativo con React Context API.

* Desafío Técnico Resuelto: Evitar la dependencia directa del contexto en los componentes para facilitar posibles migraciones futuras (ej. a Redux o Zustand). Lo logré abstrayendo el consumo a través de un Custom Hook.

* Buenas Prácticas: Sustituí múltiples useState complejos por un único useReducer, logrando que las acciones del carrito (CRUD) operen con una lógica centralizada y mucho más predecible.