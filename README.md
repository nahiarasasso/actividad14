# Actividad 14 - Generación y uso de Códigos QR para Proyectos Web  
**Proyecto de Implementación de Sitios Web Dinámicos – 7° Año 2° Grupo B**  
**EEST N.º 1 “Eduardo Ader” – Cerrito 3966, Villa Adelina**  

---

## Descripción del Proyecto

Este proyecto forma parte de la **Actividad 14** del segundo cuatrimestre y consiste en una **aplicación web interactiva** que permite generar **códigos QR personalizados** para compartir proyectos, repositorios, documentos o recursos en línea.  

El sistema valida la URL ingresada, genera el QR con los parámetros seleccionados (color y tamaño) y permite descargar la imagen resultante en formato PNG.  
Su diseño es moderno, adaptable y funcional para ser utilizado tanto en evaluaciones como en exposiciones académicas o ferias técnicas.

---

## Estructura del Proyecto

- **index.html** → Estructura principal del sitio, campos de entrada, botones y contenedores.  
- **style.css** → Diseño visual moderno, con gradientes suaves y estilo responsivo.  
- **index.js** → Lógica del sistema para validar la URL, generar y descargar el código QR.  
- **qrcode.js (CDN)** → Librería utilizada para crear los códigos QR en el navegador.  

---

## Objetivos del Proyecto

- Implementar una herramienta web que permita **generar y descargar códigos QR personalizados**.  
- Aplicar **validaciones dinámicas** para garantizar la corrección de los enlaces ingresados.  
- Integrar una **librería externa (qrcode.js)** mediante CDN.  
- Diseñar una **interfaz moderna y funcional**, con alertas interactivas y estilos visualmente atractivos.  

---

## Funcionamiento

1. El usuario ingresa una **URL válida** en el campo de texto.  
2. Selecciona el **color** y el **tamaño** del código QR desde los menús desplegables.  
3. Al hacer clic en **“Generar QR”**, se crea el código y se muestra en pantalla.  
4. Una vez generado, el botón **“Descargar QR”** se habilita y permite guardar la imagen en formato PNG.  
5. Se muestran **alertas informativas** en caso de error, éxito o advertencia.  

---

## Tecnologías Utilizadas

- **HTML5**  
- **CSS3**  
- **JavaScript (ES6)**  
- **qrcode.js (CDN)**  

---

## Instalación y Uso

1. Clonar el repositorio:  
   ```bash
   git clone https://github.com/nahiarasasso/act-14.git
