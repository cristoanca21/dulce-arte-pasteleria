const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const executablePath = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;

async function run() {
  const outputDir = path.join(__dirname, '..', 'capturas');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('Iniciando navegador con:', executablePath);
  const browser = await puppeteer.launch({
    executablePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1400,800'],
    defaultViewport: { width: 1400, height: 800 }
  });

  const page = await browser.newPage();
  
  console.log('Navegando a http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));

  // 1. Portada y Hero
  console.log('Tomando captura 1: Portada y Hero...');
  await page.screenshot({ path: path.join(outputDir, 'captura_1_portada_hero.png') });

  // 2. Catálogo con 5 categorías
  console.log('Tomando captura 2: Catálogo con 5 categorías...');
  await page.evaluate(() => {
    const el = document.getElementById('catalogo-section');
    if (el) el.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(outputDir, 'captura_2_catalogo_5_categorias.png') });

  // 3. Abrir Panel de Gestión de Inventario
  console.log('Abriendo Panel de Gestión de Inventario...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => (b.innerText && b.innerText.includes('Inventario')) || (b.title && b.title.includes('Inventario')));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 1200));
  console.log('Tomando captura 3: Panel de Gestión de Inventario...');
  await page.screenshot({ path: path.join(outputDir, 'captura_3_gestion_inventario_kpis.png') });

  // Cerrar modal de inventario
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.innerText && b.innerText.includes('Cerrar'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 800));

  // 4. Abrir Detalle / Vista rápida de un producto
  console.log('Abriendo detalle de producto...');
  await page.evaluate(() => {
    const btn = document.querySelector('button[title="Vista Rápida"]');
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  console.log('Tomando captura 4: Detalle de producto...');
  await page.screenshot({ path: path.join(outputDir, 'captura_4_detalle_producto.png') });

  // Cerrar modal de detalle
  await page.evaluate(() => {
    const closeBtns = Array.from(document.querySelectorAll('.fixed button'));
    if (closeBtns.length > 0) closeBtns[0].click();
  });
  await new Promise(r => setTimeout(r, 800));

  // 5. Agregar producto y abrir Carrito de Compras
  console.log('Agregando producto y abriendo carrito...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const addBtn = buttons.find(b => b.innerText && b.innerText.includes('Agregar'));
    if (addBtn) addBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const cartBtn = buttons.find(b => b.innerText && b.innerText.includes('Carrito'));
    if (cartBtn) cartBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  console.log('Tomando captura 5: Carrito de compras...');
  await page.screenshot({ path: path.join(outputDir, 'captura_5_carrito_compras.png') });

  // 6. Abrir Checkout
  console.log('Abriendo Checkout...');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const checkoutBtn = buttons.find(b => b.innerText && b.innerText.includes('Finalizar Pedido'));
    if (checkoutBtn) checkoutBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  console.log('Tomando captura 6: Checkout y formulario de pedido...');
  await page.screenshot({ path: path.join(outputDir, 'captura_6_checkout_pedido.png') });

  console.log('¡Todas las 6 capturas fueron generadas exitosamente!');
  await browser.close();
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
