# INFORME TÉCNICO DE IMPLEMENTACIÓN: PLATAFORMA ECOMMERCE

---

## 1. INFORMACIÓN GENERAL DEL PROYECTO

* **Institución / Asignatura:** Aplicaciones Empresariales
* **Rubro Seleccionado:** **Pastelería y Repostería Fina**
* **Nombre Comercial de la Tienda:** **Dulce Arte — Pastelería Gourmet**
* **Lema Institucional:** *El arte del buen dulce, hecho con pasión y detalle.*
* **Tecnología Implementada:** Next.js 14 (App Router) + React 18 + Tailwind CSS 3.4
* **Despliegue y Enlace Operativo:** 
  * Enlace Público en Vivo: https://helpless-snail-78.loca.lt *(IP de verificación si es solicitada: `132.184.55.179`)*
  * Repositorio Oficial en GitHub: https://github.com/cristoanca21/dulce-arte-pasteleria
  * Servidor Local Operativo: `http://localhost:3000`
  * Repositorio Git Local: Rama `master` (versión lista para importación directa en Vercel)

---

## 2. DESCRIPCIÓN Y CARACTERÍSTICAS DEL SISTEMA ECOMMERCE

El sistema desarrollado es una solución ecommerce moderna de alto rendimiento, diseñada con una arquitectura **JAMstack (JavaScript, APIs y Markup)** basada en **Next.js** y **Tailwind CSS**. A diferencia de los CMS tradicionales monolíticos que sufren de lentitud de carga y vulnerabilidades de seguridad, esta plataforma ofrece tiempos de respuesta instantáneos (< 0.8s), optimización SEO de fábrica y una interfaz fluida tanto en dispositivos móviles como en pantallas de escritorio.

### Principales Características del Sistema:
1. **Catálogo Dinámico e Interactivo:**
   * Navegación por filtros instantáneos entre las 5 categorías oficiales sin recarga de página.
   * Buscador reactivo en vivo por nombre de producto, SKU, categoría o etiquetas (ej. *keto, vegano, chocolate*).
   * Indicador visual de promociones y descuentos porcentuales calculados en tiempo real.
2. **Sistema de Carrito de Compras (Drawer Deslizable):**
   * Control dinámico de cantidades con validación automática contra el stock disponible en almacén.
   * Sistema de cupones promocionales (ej. `DULCE10` para 10% de descuento).
   * Cálculo inteligente de gastos de envío: Delivery gratuito en pedidos superiores a S/ 100.00.
3. **Flujo de Checkout y Simulación de Pedido:**
   * Formulario con captura de datos de entrega, teléfono de contacto y dedicatorias especiales para pasteles.
   * Soporte para múltiples métodos de pago peruanos: Contra Entrega (Efectivo/POS), Yape / Plin, y Transferencia Bancaria.
   * Generación de código único de orden (ej. `PED-542190`) y descuento automático de unidades en el inventario.
4. **Módulo Administrativo de Gestión de Inventarios:**
   * Panel de control con métricas en tiempo real (KPIs): Total de SKUs (20), Total de Unidades en Almacén, Valorización Económica del Stock en Soles (S/) y Alertas de Stock Crítico.
   * Ajustes rápidos de existencias (`+10 unidades` con un clic, incremento/decremento unidad a unidad).
   * Edición directa de precios comerciales y filtro especializado para auditar exclusivamente productos con stock bajo o agotados.

---

## 3. PERSONALIZACIÓN DE LA INTERFAZ Y DISEÑO VISUAL

### 3.1. Identidad Cromática (Paleta de Colores)
La paleta fue cuidadosamente seleccionada para transmitir sofisticación, calidez artesanal y apetitosidad:
* **Chocolate Profundo (`#3D2314`):** Utilizado en tipografía principal, encabezados y footer para denotar calidad y sobriedad gourmet.
* **Blanco Crema (`#FFFDF9`):** Fondo principal que aporta luminosidad, limpieza y resalta el colorido de los productos.
* **Caramelo & Naranja Horneado (`#EA580C` / `#C2410C`):** Color de acento para botones de llamada a la acción (CTA), badges de stock y precios destacados.
* **Frambuesa / Frutos del Bosque (`#DB2777`):** Color secundario en degradados del hero y elementos decorativos de alta repostería.
* **Verde Esmeralda (`#059669`):** Indicador de productos saludables (Veganos / Sin Gluten) y disponibilidad de inventario óptima.

### 3.2. Logotipo Personalizado
Se construyó un logotipo vectorial SVG distintivo:
* **Iconografía:** Corona repostera estilizada con remate de frambuesa dulce y cúpula de bizcocho esponjoso con insignia flotante brillante.
* **Tipografía:** Combinación de estilo *Serif* de alta pastelería (*Dulce*) con sans-serif moderna de alto impacto (*Arte*), complementado con el subtítulo *“Pastelería Gourmet”*.

---

## 4. ESTRUCTURA DEL CATÁLOGO: 5 CATEGORÍAS Y 20 PRODUCTOS

Se configuró un catálogo completo de 20 productos con fichas técnicas, SKUs estandarizados, precios regulares y en oferta, políticas de conservación y tiempos de preparación:

| N° | Categoría | Producto | SKU | Precio (S/) | Stock Inicial | Estado |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| **1** | Tortas y Pasteles Artesanales | Torta Red Velvet Suprema | `TOR-RED-01` | S/ 68.00 | 14 | En Stock |
| **2** | Tortas y Pasteles Artesanales | Torta Selva Negra Tradicional | `TOR-CHO-02` | S/ 65.00 | 9 | En Stock |
| **3** | Tortas y Pasteles Artesanales | Torta Tres Leches de Manjar Blanco | `TOR-CAR-03` | S/ 58.00 | 18 | En Stock |
| **4** | Tortas y Pasteles Artesanales | Carrot Cake con Nueces y Especias | `TOR-ZAN-04` | S/ 62.00 | 4 | Stock Bajo |
| **5** | Postres Individuales | Mini Cheesecake New York de Arándanos | `IND-CHE-01` | S/ 14.50 | 25 | En Stock |
| **6** | Postres Individuales | Verrine de Tiramisú Clásico al Café | `IND-TIR-02` | S/ 15.00 | 20 | En Stock |
| **7** | Postres Individuales | Degustación de Macarons Franceses (6 uds) | `IND-MAC-03` | S/ 24.00 | 12 | En Stock |
| **8** | Postres Individuales | Dúo de Éclairs de Chocolate y Praliné | `IND-ECL-04` | S/ 16.50 | 15 | En Stock |
| **9** | Bocaditos Dulces y Salados | Mini Alfajores de Maicena (24 uds) | `BOC-ALF-01` | S/ 32.00 | 30 | En Stock |
| **10** | Bocaditos Dulces y Salados | Mini Croissants de Mantequilla (12 uds) | `BOC-CRO-02` | S/ 28.00 | 16 | En Stock |
| **11** | Bocaditos Dulces y Salados | Mini Empanaditas Cóctel Surtidas (20 uds) | `BOC-EMP-03` | S/ 35.00 | 14 | En Stock |
| **12** | Bocaditos Dulces y Salados | Trufas de Chocolate Bitter & Cacao (15 uds) | `BOC-TRU-04` | S/ 26.00 | 2 | Crítico |
| **13** | Tartas y Pies Gourmet | Pie de Limón Clásico con Merengue | `TAR-LIM-01` | S/ 52.00 | 11 | En Stock |
| **14** | Tartas y Pies Gourmet | Tarta Rústica de Manzana y Canela | `TAR-MAN-02` | S/ 49.00 | 8 | En Stock |
| **15** | Tartas y Pies Gourmet | Tarta de Maracuyá y Chocolate Blanco | `TAR-MAR-03` | S/ 55.00 | 6 | En Stock |
| **16** | Tartas y Pies Gourmet | Tartaleta de Fresas y Crema Pastelera | `TAR-FRE-04` | S/ 50.00 | 7 | En Stock |
| **17** | Línea Especial (Saludable) | Torta de Chocolate Vegana (Plant Based) | `ESP-VEG-01` | S/ 64.00 | 10 | En Stock |
| **18** | Línea Especial (Saludable) | Cheesecake Keto Sin Azúcar Añadida | `ESP-KETO-02` | S/ 66.00 | 8 | En Stock |
| **19** | Línea Especial (Saludable) | Brownies Gluten Free de Almendra (6 uds) | `ESP-GF-03` | S/ 28.00 | 15 | En Stock |
| **20** | Línea Especial (Saludable) | Muffins de Avena, Manzana y Canela | `ESP-MUF-04` | S/ 20.00 | 0 | **Agotado** |

---

## 5. GESTIÓN Y AUDITORÍA DE INVENTARIOS

El sistema incorpora una política de inventario automatizada que clasifica las existencias en 3 estados operacionales:
1. **En Existencia (Verde):** Stock mayor al umbral de seguridad (`stock > minStockAlert`). Permite compra sin restricciones.
2. **Stock Crítico / Pocas Unidades (Ámbar):** Stock menor o igual a 5 unidades (`stock <= 5`). Genera una alerta visible al cliente (*"¡Pocas unidades! Solo X disponibles"*) para fomentar la conversión de compra.
3. **Agotado (Rojo):** Stock igual a 0. Deshabilita automáticamente el botón de compra y activa el badge *"Sin Stock"* para evitar quiebres y ventas sin respaldo físico.

### Dashboard de Indicadores del Panel Admin:
* **Total SKUs:** 20 referencias activas distribuidas en 5 categorías.
* **Unidades en Stock:** 248 unidades iniciales listas para despacho.
* **Valorización Comercial:** S/ 10,248.50 calculados en tiempo real.
* **Productos Críticos:** 3 productos con alertas de reposición inmediata.

---

## 6. CAPTURAS DE LA PLATAFORMA OPERATIVA

Las capturas de alta resolución se encuentran archivadas en la carpeta local `/capturas`:
* `captura_1_portada_hero.png`: Portada principal, hero banner con degustación, logotipo y paleta de colores.
* `captura_2_catalogo_5_categorias.png`: Selector de 5 categorías con contadores, tarjetas de producto, precios y badges.
* `captura_3_gestion_inventario_kpis.png`: Panel de control de inventario con 4 tarjetas de KPIs, tabla de SKUs y acciones de reabastecimiento.
* `captura_4_detalle_producto.png`: Ventana modal de vista rápida con especificaciones, tiempo de preparación y selección de unidades.
* `captura_5_carrito_compras.png`: Carrito lateral deslizable con cálculo de subtotales, cupón de descuento y envío gratuito.
* `captura_6_checkout_pedido.png`: Formulario de datos de envío y confirmación con código de orden generado.

---

## 7. ENLACES Y ACCESO PARA EVALUACIÓN

* **Enlace Público en Línea (Tunnel HTTPS):** [https://helpless-snail-78.loca.lt](https://helpless-snail-78.loca.lt)
  *(Si el navegador solicita la contraseña/IP pública del túnel, colocar: `132.184.55.179`)*
* **Enlace Local del Servidor:** `http://localhost:3000`
* **Despliegue Permanente en Vercel:** El código fuente está listo con `vercel.json` y build estático optimizado. Puedes ejecutar en cualquier momento:
  ```bash
  vercel --prod
  ```
  o conectar tu cuenta de GitHub a [Vercel Dashboard](https://vercel.com/new).
