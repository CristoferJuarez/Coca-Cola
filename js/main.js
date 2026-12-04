// ---------- Burbujas ----------
function burbujas(cantidad) {
  const caja = document.getElementById("burbujas");
  for (let i = 0; i < cantidad; i++) {
    const b = document.createElement("span");
    const t = 8 + Math.random() * 24;
    b.className = "burbuja";
    b.style.cssText = `width:${t}px;height:${t}px;left:${Math.random() * 100}%;` +
      `--dx:${Math.random() * 80 - 40}px;animation-duration:${4 + Math.random() * 5}s`;
    caja.appendChild(b);
    setTimeout(() => b.remove(), 9500);
  }
}
burbujas(12);

// ---------- Premio al destapar ----------
const btn = document.getElementById("btn");
const premios = [
  "🎉 10% de descuento en tu próxima compra",
  "🥤 2x1 en botellas personales",
  "🧊 Una botella gratis en tu pedido familiar",
  "🍕 Combo con pizza a precio especial",
  "🔴 ¡Sigue participando! Prueba otra vez"
];
btn.addEventListener("click", () => {
  const premio = premios[Math.floor(Math.random() * premios.length)];
  const codigo = "COCA-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  document.getElementById("premio").innerHTML = `<strong>${premio}</strong><span>Tu código: ${codigo}</span>`;
  burbujas(40);
  btn.textContent = "Destapar otra vez";
});

// ---------- Armar combo ----------
const items = document.querySelectorAll(".producto");
const total = document.getElementById("total");
function calcular() {
  let suma = 0, unidades = 0;
  items.forEach(it => {
    const q = Number(it.querySelector(".cant").textContent);
    suma += q * Number(it.dataset.precio);
    unidades += q;
  });
  if (unidades === 0) { total.textContent = "Aún no eliges nada"; return; }
  const descuento = unidades >= 3 ? suma * 0.1 : 0;
  total.textContent = `${unidades} producto(s) · Total: S/ ${(suma - descuento).toFixed(2)}` +
    (descuento ? ` (ahorras S/ ${descuento.toFixed(2)})` : "");
}
items.forEach(it => {
  const cant = it.querySelector(".cant");
  it.querySelector(".mas").addEventListener("click", () => { cant.textContent = Number(cant.textContent) + 1; calcular(); });
  it.querySelector(".menos").addEventListener("click", () => { cant.textContent = Math.max(0, Number(cant.textContent) - 1); calcular(); });
});

// ---------- Validación del formulario ----------
const formulario = document.getElementById("formulario");
formulario.addEventListener("submit", e => {
  e.preventDefault();
  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const mensaje = document.getElementById("mensaje");
  const estado = document.getElementById("estado");
  const reglas = [
    [nombre, nombre.value.trim().length >= 3, "Escribe tu nombre (mínimo 3 letras)."],
    [correo, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value), "Escribe un correo válido."],
    [mensaje, mensaje.value.trim().length >= 10, "El mensaje debe tener al menos 10 caracteres."]
  ];
  reglas.forEach(([campo, ok]) => campo.classList.toggle("error", !ok));
  const fallo = reglas.find(r => !r[1]);
  if (fallo) { estado.className = "mal"; estado.textContent = fallo[2]; return; }
  estado.className = "bien";
  estado.textContent = `¡Gracias, ${nombre.value.trim()}! Recibimos tu mensaje.`;
  formulario.reset();
});
