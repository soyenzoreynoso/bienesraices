/**
 * 1. BASE DE DATOS Y CONFIGURACIÓN GLOBAL
 */
const propiedades = [
    { id: 1, titulo: "Mansión La Moraleja", ciudad: "Madrid", precio: 2500000, img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80" },
    { id: 2, titulo: "Ático Diagonal Mar", ciudad: "Barcelona", precio: 950000, img: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80" },
    { id: 3, titulo: "Villa Vista Mar", ciudad: "Valencia", precio: 1200000, img: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=800&q=80" },
    { id: 4, titulo: "Apartamento Retiro", ciudad: "Madrid", precio: 750000, img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80" },
    { id: 5, titulo: "Casa de Diseño Sitges", ciudad: "Barcelona", precio: 1800000, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
    { id: 6, titulo: "Palacete Histórico", ciudad: "Valencia", precio: 3200000, img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" }
];

let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];

/**
 * 2. INICIALIZACIÓN (DOM CONTENT LOADED)
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // A. Animación de entrada para tarjetas de Contacto y Vender
    const mainCards = document.querySelectorAll('.card.shadow-lg');
    mainCards.forEach(card => card.classList.add('animate__animated', 'animate__fadeInUp'));

    // B. Carga de propiedades con Skeleton (Solo en Index)
    if (document.getElementById('contenedorCards')) {
        setTimeout(() => {
            renderizarPropiedades(propiedades);
        }, 1200);
    }

    // C. Lógica del Newsletter (Index)
    const newsletter = document.getElementById('newsletterForm');
    newsletter?.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = document.getElementById('newsletterMsg');
        msg?.classList.remove('d-none');
        newsletter.reset();
        setTimeout(() => msg?.classList.add('d-none'), 3000);
    });

    // D. Lógica de Formularios de Contacto y Vender (Páginas secundarias)
    const formIds = ['formContacto', 'formVender'];
    formIds.forEach(id => {
        const form = document.getElementById(id);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                // Animación de salida del formulario
                form.classList.add('animate__animated', 'animate__fadeOut');
                setTimeout(() => {
                    form.innerHTML = `
                        <div class="text-center py-5 animate__animated animate__fadeIn">
                            <i class="fas fa-check-circle text-gold display-1 mb-3"></i>
                            <h3 class="fw-bold">Solicitud Enviada</h3>
                            <p class="text-muted">Un asesor patrimonial le contactará a la brevedad para brindarle atención personalizada.</p>
                            <a href="index.html" class="btn btn-dark mt-3 px-4 rounded-pill">Volver al inicio</a>
                        </div>`;
                }, 500);
            });
        }
    });

    // E. Inicializar Observador de Contadores (Si existen)
    const statsSection = document.getElementById('stats-section');
    if (statsSection) {
        observerStats.observe(statsSection);
    }
});

/**
 * 3. RENDERIZADO DE PROPIEDADES
 */
function renderizarPropiedades(lista) {
    const contenedor = document.getElementById('contenedorCards');
    const contador = document.getElementById('contadorResultados');
    
    if (!contenedor) return;

    contenedor.innerHTML = '';
    if (contador) contador.innerText = `${lista.length} propiedades encontradas`;

    if (lista.length === 0) {
        contenedor.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search-minus fs-1 text-muted mb-3"></i>
                <p class="text-muted">No se encontraron propiedades.</p>
                <button class="btn btn-link text-gold" onclick="renderizarPropiedades(propiedades)">Ver todas</button>
            </div>`;
        return;
    }

    lista.forEach(p => {
        const esFav = favoritos.includes(p.id) ? 'active' : '';
        const cardHTML = `
            <div class="col-md-6 col-lg-4 animate__animated animate__fadeIn">
                <div class="card h-100 card-propiedad shadow-sm border-0 rounded-4 overflow-hidden position-relative">
                    <button class="btn-favorito ${esFav}" onclick="toggleFavorito(event, ${p.id})" title="Guardar en favoritos">
                        <i class="fas fa-heart"></i>
                    </button>
                    <div class="img-container position-relative">
                        <img src="${p.img}" class="card-img-top" alt="${p.titulo}" style="height: 250px; object-fit: cover;">
                        <span class="badge bg-gold position-absolute top-0 end-0 m-3 shadow">Destacada</span>
                    </div>
                    <div class="card-body p-4">
                        <p class="text-gold small fw-bold mb-1">${p.ciudad.toUpperCase()}</p>
                        <h5 class="card-title fw-bold mb-3">${p.titulo}</h5>
                        <div class="d-flex justify-content-between align-items-center mt-auto">
                            <span class="h5 fw-bold mb-0 text-dark">$${p.precio.toLocaleString()}</span>
                            <button onclick="mostrarModalDetalle(${p.id})" class="btn btn-outline-dark btn-sm px-3 rounded-pill">Ver detalles</button>
                        </div>
                    </div>
                </div>
            </div>`;
        contenedor.innerHTML += cardHTML;
    });
}

/**
 * 4. GESTIÓN DE FAVORITOS
 */
function toggleFavorito(event, id) {
    event.stopPropagation();
    const boton = event.currentTarget;
    
    if (favoritos.includes(id)) {
        favoritos = favoritos.filter(favId => favId !== id);
        boton.classList.remove('active');
    } else {
        favoritos.push(id);
        boton.classList.add('active');
    }
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
}

function mostrarFavoritos() {
    const filtrados = propiedades.filter(p => favoritos.includes(p.id));
    renderizarPropiedades(filtrados);
    const contador = document.getElementById('contadorResultados');
    if (contador) contador.innerText = `Viendo sus ${filtrados.length} favoritos`;
    document.getElementById('propiedades')?.scrollIntoView({ behavior: 'smooth' });
}

/**
 * 5. FILTROS Y BÚSQUEDA
 */
function aplicarFiltros() {
    const ciudad = document.getElementById('filtroCiudad')?.value;
    const precioMax = parseInt(document.getElementById('filtroPrecio')?.value) || Infinity;

    const filtrados = propiedades.filter(p => {
        const matchCiudad = ciudad === 'todas' || p.ciudad === ciudad;
        const matchPrecio = p.precio <= precioMax;
        return matchCiudad && matchPrecio;
    });

    renderizarPropiedades(filtrados);
}

/**
 * 6. MODAL DE DETALLE
 */
function mostrarModalDetalle(id) {
    const p = propiedades.find(item => item.id === id);
    if (!p) return;

    document.getElementById('modalTitulo').innerText = p.titulo;
    document.getElementById('modalCiudad').innerText = `${p.ciudad}, España`;
    document.getElementById('modalPrecio').innerText = `$${p.precio.toLocaleString()}`;
    document.getElementById('modalImg').src = p.img;

    const modalElement = document.getElementById('modalPropiedad');
    if (modalElement) {
        const myModal = new bootstrap.Modal(modalElement);
        myModal.show();
    }
}

/**
 * 7. LÓGICA DE CONTADORES ANIMADOS
 */
let started = false;
const observerStats = new IntersectionObserver((entries) => {
    const [entry] = entries;
    if (entry.isIntersecting && !started) {
        startCounters();
        started = true;
    }
}, { threshold: 0.5 });

function startCounters() {
    document.querySelectorAll('.counter').forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / 200;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

// Lógica para el contador de archivos en el formulario de ventas
document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'fotosCasa') {
        const counter = document.getElementById('fileCounter');
        const numFiles = e.target.files.length;
        
        if (numFiles > 0) {
            counter.innerText = `${numFiles} archivo(s) seleccionado(s)`;
            counter.classList.remove('d-none');
        } else {
            counter.classList.add('d-none');
        }
    }
})

// Opcional: Activar animaciones de testimonios al hacer scroll
const observerTestimonials = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.testimonial-card').forEach((card, index) => {
                setTimeout(() => {
                    card.parentElement.classList.add('animate__fadeInUp');
                    card.parentElement.style.opacity = "1";
                }, index * 200);
            });
        }
    });
}, { threshold: 0.2 });

const testSection = document.querySelector('.testimonial-card')?.closest('section');
if (testSection) observerTestimonials.observe(testSection);

