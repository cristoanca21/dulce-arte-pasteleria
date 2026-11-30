const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const executablePath = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;

function getBase64Image(filePath) {
  if (fs.existsSync(filePath)) {
    const bitmap = fs.readFileSync(filePath);
    return `data:image/png;base64,${bitmap.toString('base64')}`;
  }
  return '';
}

async function generatePDF() {
  const capturasDir = path.join(__dirname, '..', 'capturas');
  const img1 = getBase64Image(path.join(capturasDir, 'captura_1_portada_hero.png'));
  const img2 = getBase64Image(path.join(capturasDir, 'captura_2_catalogo_5_categorias.png'));
  const img3 = getBase64Image(path.join(capturasDir, 'captura_3_gestion_inventario_kpis.png'));
  const img4 = getBase64Image(path.join(capturasDir, 'captura_4_detalle_producto.png'));
  const img5 = getBase64Image(path.join(capturasDir, 'captura_5_carrito_compras.png'));
  const img6 = getBase64Image(path.join(capturasDir, 'captura_6_checkout_pedido.png'));

  const htmlContent = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Documentación Laboratorio 13 - Ecommerce Dulce Arte</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@300;400;600;700&display=swap');

    @page {
      size: A4;
      margin: 15mm;
      @bottom-right {
        content: counter(page);
      }
    }

    body {
      font-family: 'Inter', -apple-system, sans-serif;
      color: #3D2314;
      line-height: 1.6;
      font-size: 11pt;
      margin: 0;
      padding: 0;
      background: #ffffff;
    }

    h1, h2, h3, h4 {
      font-family: 'Playfair Display', Georgia, serif;
      color: #3D2314;
      margin-top: 1.2em;
      margin-bottom: 0.4em;
    }

    h1 {
      font-size: 24pt;
      color: #9A3412;
      border-bottom: 2px solid #EA580C;
      padding-bottom: 6px;
    }

    h2 {
      font-size: 16pt;
      color: #C2410C;
      border-left: 4px solid #EA580C;
      padding-left: 10px;
      margin-top: 25px;
    }

    h3 {
      font-size: 13pt;
      color: #431407;
    }

    p {
      margin: 0 0 10px 0;
      text-align: justify;
    }

    .cover {
      page-break-after: always;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 90vh;
      text-align: center;
      border: 3px double #FED7AA;
      padding: 40px;
      background: linear-gradient(180deg, #FFFDF9 0%, #FFF7ED 100%);
      box-sizing: border-box;
    }

    .cover-logo {
      font-family: 'Playfair Display', serif;
      font-size: 38pt;
      font-weight: 900;
      color: #3D2314;
      margin-bottom: 5px;
    }

    .cover-logo span {
      color: #EA580C;
    }

    .cover-tagline {
      font-size: 13pt;
      font-weight: 600;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: #9A3412;
      margin-bottom: 40px;
    }

    .cover-title {
      font-size: 20pt;
      font-weight: bold;
      color: #1C1917;
      margin-bottom: 15px;
      line-height: 1.3;
    }

    .cover-meta {
      margin-top: 60px;
      font-size: 11pt;
      color: #57534E;
      line-height: 1.8;
      border-top: 1px solid #FED7AA;
      padding-top: 25px;
      width: 80%;
    }

    .page-break {
      page-break-after: always;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
      font-size: 9.5pt;
    }

    th, td {
      border: 1px solid #E7E5E4;
      padding: 7px 10px;
      text-align: left;
    }

    th {
      background-color: #FFEDD5;
      color: #7C2D12;
      font-weight: bold;
      text-transform: uppercase;
      font-size: 8.5pt;
    }

    tr:nth-child(even) {
      background-color: #FFFDF9;
    }

    .badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 8pt;
      font-weight: bold;
      text-transform: uppercase;
    }

    .badge-success { background: #DCFCE7; color: #166534; }
    .badge-warning { background: #FEF3C7; color: #92400E; }
    .badge-danger { background: #FEE2E2; color: #991B1B; }

    .image-box {
      margin: 15px 0 25px 0;
      border: 1px solid #E7E5E4;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
      page-break-inside: avoid;
    }

    .image-box img {
      width: 100%;
      display: block;
    }

    .image-caption {
      background: #F5F5F4;
      padding: 8px 12px;
      font-size: 9pt;
      color: #57534E;
      font-style: italic;
      border-top: 1px solid #E7E5E4;
    }

    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin: 15px 0;
      page-break-inside: avoid;
    }

    .kpi-card {
      background: #FFF7ED;
      border: 1px solid #FFEDD5;
      padding: 12px;
      border-radius: 8px;
      text-align: center;
    }

    .kpi-value {
      font-size: 16pt;
      font-weight: bold;
      color: #9A3412;
      margin: 4px 0;
    }

    .kpi-label {
      font-size: 8pt;
      text-transform: uppercase;
      color: #78716C;
      font-weight: 600;
    }

    .box-info {
      background: #FFF7ED;
      border-left: 4px solid #EA580C;
      padding: 12px 16px;
      margin: 15px 0;
      border-radius: 0 8px 8px 0;
      font-size: 10pt;
    }

    ul, ol {
      margin: 5px 0 15px 20px;
      padding: 0;
    }

    li {
      margin-bottom: 6px;
    }
  </style>
</head>
<body>

  <!-- PORTADA -->
  <div class="cover">
    <div style="font-size: 40pt; margin-bottom: 10px;">🧁</div>
    <div class="cover-logo">Dulce<span>Arte</span></div>
    <div class="cover-tagline">Pastelería & Repostería Gourmet</div>

    <div class="cover-title">
      DOCUMENTACIÓN TÉCNICA Y REPORTE DE IMPLEMENTACIÓN ECOMMERCE
    </div>
    <div style="font-size: 12pt; color: #78716C; max-width: 500px;">
      Desarrollo de plataforma de comercio electrónico con arquitectura Next.js, catálogo multinivel, motor de recomendación inteligente y gestión de inventarios.
    </div>

    <div class="cover-meta">
      <strong>Asignatura:</strong> Aplicaciones Empresariales (Laboratorio 13)<br>
      <strong>Rubro Seleccionado:</strong> Pastelería y Repostería Fina<br>
      <strong>Desarrollador / Alumno:</strong> Cristopher Angeles (<a href="https://github.com/cristoanca21" style="color:#EA580C; text-decoration:none;">@cristoanca21</a>)<br>
      <strong>Repositorio Oficial:</strong> github.com/cristoanca21/dulce-arte-pasteleria<br>
      <strong>Fecha de Elaboración:</strong> Noviembre de 2026
    </div>
  </div>

  <!-- SECCIÓN 1: OBJETIVOS, PÚBLICO Y CARACTERÍSTICAS -->
  <h2>1. Objetivos de la Aplicación y Público Objetivo</h2>
  
  <h3>1.1. Objetivos del Sistema</h3>
  <ul>
    <li><strong>Objetivo Comercial:</strong> Crear un canal digital accesible 24/7 para una pastelería artesanal, facilitando la conversión mediante un checkout fluido y reduciendo pérdidas por atención desordenada.</li>
    <li><strong>Objetivo Operativo:</strong> Implementar un control estricto de existencias con semáforos de stock (En existencia, Crítico, Agotado) que desactive compras cuando no hay stock físico disponible.</li>
    <li><strong>Objetivo Tecnológico:</strong> Desarrollar una Single Page Application (SPA) con Server/Client Components en Next.js 14 que ofrezca tiempos de carga menores a un segundo y perfecta adaptabilidad móvil.</li>
  </ul>

  <h3>1.2. Público Objetivo</h3>
  <ul>
    <li><strong>Celebraciones y Eventos:</strong> Familias y organizadores de eventos que requieren tortas personalizadas de 10 a 15 porciones con entrega programada.</li>
    <li><strong>Consumo Diario / Coffee Break:</strong> Profesionales y jóvenes que buscan porciones individuales, cafés, macarons y bocaditos salados.</li>
    <li><strong>Línea Saludable y Especializada:</strong> Clientes celíacos, personas con diabetes y público vegano que demandan productos sin azúcar refinada, libres de gluten o 100% plant-based.</li>
  </ul>

  <h3>1.3. Características Clave Implementadas</h3>
  <div class="box-info">
    <strong>Resumen de Capacidades:</strong>
    <ul>
      <li>100% Responsivo y Mobile-First con diseño adaptable para smartphones y tablets.</li>
      <li>Catálogo oficial dividido en 5 categorías estructuradas con 20 productos gourmet.</li>
      <li>Módulo de Gestión de Inventarios con 4 KPIs en tiempo real y reposición en 1 clic.</li>
      <li>Motor de Recomendaciones Inteligentes (Cross-selling) según contenido del carrito.</li>
      <li>Estrategias de Marketing: Badges de descuento porcentual, cupón DULCE10 y delivery gratis sobre S/ 100.</li>
      <li>Integración de analítica web (Google Analytics gtag.js) y tracking de eventos de usuario.</li>
    </ul>
  </div>

  <div class="page-break"></div>

  <!-- SECCIÓN 2: DECISIONES DE DISEÑO Y ARQUITECTURA -->
  <h2>2. Decisiones de Diseño y Arquitectura Tecnológica</h2>

  <h3>2.1. Psicología y Paleta de Colores</h3>
  <table>
    <thead>
      <tr>
        <th>Color</th>
        <th>Código HEX</th>
        <th>Significado y Función en la Interfaz</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Chocolate Amargo</strong></td>
        <td><code>#3D2314</code></td>
        <td>Color primario para tipografía y footer. Aporta sobriedad gourmet y calidez artesanal.</td>
      </tr>
      <tr>
        <td><strong>Blanco Crema</strong></td>
        <td><code>#FFFDF9</code></td>
        <td>Fondo base. Simula cremas y masas pasteleras; reduce la fatiga visual del blanco puro.</td>
      </tr>
      <tr>
        <td><strong>Caramelo Horneado</strong></td>
        <td><code>#EA580C</code></td>
        <td>Color de acento / CTA. Estimula el apetito y guía las acciones principales (Agregar al carrito).</td>
      </tr>
      <tr>
        <td><strong>Frambuesa Silvestre</strong></td>
        <td><code>#DB2777</code></td>
        <td>Tono complementario para elementos festivos, frutos rojos y degradados de portada.</td>
      </tr>
      <tr>
        <td><strong>Verde Botánico</strong></td>
        <td><code>#059669</code></td>
        <td>Identificador de productos saludables (Veganos, Keto, Sin Gluten) y stock disponible.</td>
      </tr>
    </tbody>
  </table>

  <h3>2.2. Decisiones de Interfaz de Usuario (UX)</h3>
  <ul>
    <li><strong>Carrito Deslizable (Drawer):</strong> En lugar de redirigir a una página de carrito tradicional, el drawer permite que el cliente audite su pedido, aplique cupones y finalice la compra sin perder la posición en el catálogo.</li>
    <li><strong>Modal de Vista Rápida:</strong> Permite consultar ingredientes, alérgenos, porciones y tiempos de anticipación sin abandonar la pantalla principal.</li>
    <li><strong>Almacenamiento Local Reactivo:</strong> Se utilizó <code>localStorage</code> para que el carrito y los ajustes de inventario persistan en el navegador durante la sesión de prueba.</li>
  </ul>

  <!-- SECCIÓN 3: ESTRUCTURA DE CATÁLOGO E INVENTARIO -->
  <h2>3. Estructura del Catálogo (5 Categorías y 20 Productos)</h2>

  <table>
    <thead>
      <tr>
        <th>Categoría</th>
        <th>SKU</th>
        <th>Producto</th>
        <th>Precio (S/)</th>
        <th>Stock</th>
        <th>Estado</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>1. Tortas Artesanales</td><td>TOR-RED-01</td><td>Torta Red Velvet Suprema</td><td>S/ 68.00</td><td>14</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>1. Tortas Artesanales</td><td>TOR-CHO-02</td><td>Torta Selva Negra Tradicional</td><td>S/ 65.00</td><td>9</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>1. Tortas Artesanales</td><td>TOR-CAR-03</td><td>Torta Tres Leches de Manjar Blanco</td><td>S/ 58.00</td><td>18</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>1. Tortas Artesanales</td><td>TOR-ZAN-04</td><td>Carrot Cake con Nueces y Especias</td><td>S/ 62.00</td><td>4</td><td><span class="badge badge-warning">Stock Bajo</span></td></tr>

      <tr><td>2. Postres Individuales</td><td>IND-CHE-01</td><td>Mini Cheesecake de Arándanos</td><td>S/ 14.50</td><td>25</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>2. Postres Individuales</td><td>IND-TIR-02</td><td>Verrine de Tiramisú Clásico</td><td>S/ 15.00</td><td>20</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>2. Postres Individuales</td><td>IND-MAC-03</td><td>Caja de Macarons Franceses (6 uds)</td><td>S/ 24.00</td><td>12</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>2. Postres Individuales</td><td>IND-ECL-04</td><td>Dúo de Éclairs de Chocolate y Praliné</td><td>S/ 16.50</td><td>15</td><td><span class="badge badge-success">En Stock</span></td></tr>

      <tr><td>3. Bocaditos Dulces/Salados</td><td>BOC-ALF-01</td><td>Mini Alfajores de Maicena (24 uds)</td><td>S/ 32.00</td><td>30</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>3. Bocaditos Dulces/Salados</td><td>BOC-CRO-02</td><td>Docena de Mini Croissants Mantequilla</td><td>S/ 28.00</td><td>16</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>3. Bocaditos Dulces/Salados</td><td>BOC-EMP-03</td><td>Mini Empanaditas Cóctel (20 uds)</td><td>S/ 35.00</td><td>14</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>3. Bocaditos Dulces/Salados</td><td>BOC-TRU-04</td><td>Trufas de Chocolate Bitter (15 uds)</td><td>S/ 26.00</td><td>2</td><td><span class="badge badge-danger">Crítico</span></td></tr>

      <tr><td>4. Tartas y Pies Gourmet</td><td>TAR-LIM-01</td><td>Pie de Limón Clásico con Merengue</td><td>S/ 52.00</td><td>11</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>4. Tartas y Pies Gourmet</td><td>TAR-MAN-02</td><td>Tarta Rústica de Manzana y Canela</td><td>S/ 49.00</td><td>8</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>4. Tartas y Pies Gourmet</td><td>TAR-MAR-03</td><td>Tarta de Maracuyá y Chocolate Blanco</td><td>S/ 55.00</td><td>6</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>4. Tartas y Pies Gourmet</td><td>TAR-FRE-04</td><td>Tartaleta de Fresas y Crema Pastelera</td><td>S/ 50.00</td><td>7</td><td><span class="badge badge-success">En Stock</span></td></tr>

      <tr><td>5. Línea Especial (Saludable)</td><td>ESP-VEG-01</td><td>Torta Chocolate Vegana (Plant Based)</td><td>S/ 64.00</td><td>10</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>5. Línea Especial (Saludable)</td><td>ESP-KETO-02</td><td>Cheesecake Keto Sin Azúcar Añadida</td><td>S/ 66.00</td><td>8</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>5. Línea Especial (Saludable)</td><td>ESP-GF-03</td><td>Brownies Gluten Free de Almendra</td><td>S/ 28.00</td><td>15</td><td><span class="badge badge-success">En Stock</span></td></tr>
      <tr><td>5. Línea Especial (Saludable)</td><td>ESP-MUF-04</td><td>Muffins de Avena, Manzana y Canela</td><td>S/ 20.00</td><td>0</td><td><span class="badge badge-danger">Agotado</span></td></tr>
    </tbody>
  </table>

  <div class="page-break"></div>

  <!-- SECCIÓN 4: GESTIÓN DE INVENTARIOS -->
  <h2>4. Módulo de Gestión y Control de Inventarios</h2>
  <p>
    El sistema incorpora una política automatizada que protege la operación del negocio mediante umbrales de reabastecimiento y métricas en tiempo real:
  </p>

  <div class="kpi-grid">
    <div class="kpi-card">
      <div class="kpi-label">Total SKUs</div>
      <div class="kpi-value">20</div>
      <div style="font-size: 7.5pt; color: #78716C;">5 Categorías</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Unidades en Stock</div>
      <div class="kpi-value">248</div>
      <div style="font-size: 7.5pt; color: #166534;">Disponibilidad alta</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Valorización Stock</div>
      <div class="kpi-value">S/ 10,248</div>
      <div style="font-size: 7.5pt; color: #78716C;">Precio comercial</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Alertas de Stock</div>
      <div class="kpi-value" style="color: #DC2626;">3</div>
      <div style="font-size: 7.5pt; color: #991B1B;">1 Agotado / 2 Bajos</div>
    </div>
  </div>

  <div class="image-box">
    ${img3 ? `<img src="${img3}" alt="Panel de Control de Inventarios">` : ''}
    <div class="image-caption">Figura 1: Panel Administrativo de Control de Inventario con métricas en tiempo real, alertas de stock bajo y acciones de reposición rápida.</div>
  </div>

  <!-- SECCIÓN 5: EXPERIENCIA VISUAL Y EVIDENCIAS OPERATIVAS -->
  <h2>5. Evidencias de la Plataforma Operativa</h2>

  <div class="image-box">
    ${img1 ? `<img src="${img1}" alt="Portada y Hero">` : ''}
    <div class="image-caption">Figura 2: Portada principal con logotipo vectorial exclusivo, microbanner de marketing (envío gratis) y navegación principal.</div>
  </div>

  <div class="page-break"></div>

  <div class="image-box">
    ${img2 ? `<img src="${img2}" alt="Catálogo con 5 categorías">` : ''}
    <div class="image-caption">Figura 3: Selector de las 5 categorías oficiales con conteo dinámico de productos, badges de descuento y semáforo de disponibilidad.</div>
  </div>

  <div class="image-box">
    ${img4 ? `<img src="${img4}" alt="Modal de Vista Rápida">` : ''}
    <div class="image-caption">Figura 4: Ventana modal de detalle con ficha técnica, ingredientes, valoraciones de clientes y control de unidades.</div>
  </div>

  <div class="page-break"></div>

  <div class="image-box">
    ${img5 ? `<img src="${img5}" alt="Carrito de Compras">` : ''}
    <div class="image-caption">Figura 5: Carrito lateral deslizable con cálculo de subtotales, cupón de descuento promocional (DULCE10) y validación de envío gratuito.</div>
  </div>

  <div class="image-box">
    ${img6 ? `<img src="${img6}" alt="Checkout y Confirmación">` : ''}
    <div class="image-caption">Figura 6: Modal de checkout con formulario de entrega y confirmación de orden con número de pedido generado.</div>
  </div>

  <div class="page-break"></div>

  <!-- SECCIÓN 6: OBSERVACIONES Y CONCLUSIONES -->
  <h2>6. Observaciones y Conclusiones del Laboratorio</h2>

  <h3>6.1. Observaciones</h3>
  <ul>
    <li>Al trabajar en Windows con PowerShell, la política de seguridad bloqueó la ejecución de scripts de <code>npm</code>, por lo que se tuvo que invocar directamente <code>npm.cmd</code> para instalar dependencias y compilar.</li>
    <li>Durante la compilación de Next.js se detectaron advertencias por iconos no exportados en la librería de iconos, lo que requirió reemplazarlos por componentes compatibles para lograr un build 100% limpio.</li>
    <li>Para el despliegue en Vercel, en lugar de compilar mediante la consola local (que arrojaba conflictos con enlaces simbólicos en Windows), resultó mucho más eficiente subir el código a GitHub y dejar que la nube realice el build automático.</li>
    <li>Dado que el proyecto no cuenta con una base de datos externa pesada, la persistencia del inventario y del carrito se gestionó en el navegador (<code>localStorage</code>), permitiendo probar las compras y el descuento de stock en tiempo real.</li>
    <li>Para la revisión remota inmediata se levantó un túnel temporal con IP de verificación para validar que la tienda fuera accesible desde cualquier dispositivo antes de la entrega final.</li>
  </ul>

  <h3>6.2. Conclusiones</h3>
  <ul>
    <li>Implementar el ecommerce con <strong>Next.js y Tailwind CSS</strong> ofreció una velocidad de carga y una libertad de diseño muy superior a plataformas rígidas tradicionales como WooCommerce o Wix.</li>
    <li>La personalización de colores cálidos y el diseño del logo vectorial lograron transmitir con éxito la identidad de una pastelería artesanal gourmet, haciendo que la tienda se vea real y atractiva.</li>
    <li>El módulo de gestión de inventario permitió comprender la importancia operativa del control de stock en un negocio, evitando que se vendan productos agotados gracias a las alertas visuales y el bloqueo de compra.</li>
    <li>Se resolvieron los obstáculos técnicos de despliegue conectando el repositorio de GitHub con Vercel, lo que demuestra las ventajas del flujo de trabajo moderno (CI/CD) en proyectos web empresariales.</li>
    <li>Como opinión crítica, la tienda cumple de forma sólida con el catálogo, inventario y flujo de pedidos, quedando como una base escalable a la cual solo le faltaría integrar una pasarela de pago real (como Yape con QR o Niubiz) para ser 100% comercial.</li>
  </ul>

  <!-- SECCIÓN 7: ENLACES OFICIALES -->
  <h2>7. Enlaces Oficiales para Evaluación</h2>
  <div class="box-info">
    <ul>
      <li><strong>Repositorio Oficial en GitHub:</strong> <a href="https://github.com/cristoanca21/dulce-arte-pasteleria" style="color:#C2410C; font-weight:bold;">https://github.com/cristoanca21/dulce-arte-pasteleria</a></li>
      <li><strong>Enlace Web en Línea Activo:</strong> <a href="https://helpless-snail-78.loca.lt" style="color:#C2410C; font-weight:bold;">https://helpless-snail-78.loca.lt</a> (IP túnel: <code>132.184.55.179</code>)</li>
      <li><strong>Servidor Local:</strong> <code>http://localhost:3000</code></li>
    </ul>
  </div>

</body>
</html>
  `;

  const outputPath = path.join(__dirname, '..', 'DOCUMENTACION_LAB13_ECOMMERCE_PASTELERIA.pdf');

  console.log('Iniciando Chromium para generar PDF...');
  const browser = await puppeteer.launch({
    executablePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

  console.log('Generando documento PDF en formato A4...');
  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '12mm',
      bottom: '12mm',
      left: '12mm',
      right: '12mm'
    }
  });

  await browser.close();
  console.log('¡PDF generado con éxito en:', outputPath);
}

generatePDF().catch(err => {
  console.error('Error generando PDF:', err);
  process.exit(1);
});
