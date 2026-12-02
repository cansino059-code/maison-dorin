/* VARIABLES DE MARCA (Regla del prompt) */
:root {
    --bg-negro: #0a0a0a;
    --bg-oscuro: #111111;
    --blanco: #f4f4f4;
    --dorado: #D4AF37;
    --gris: #888888;
    --font-title: 'Cinzel', serif;
    --font-text: 'Montserrat', sans-serif;
}

/* RESET */
* { margin: 0; padding: 0; box-sizing: border-box; }

/* CONTENEDOR PRINCIPAL */
.pp-ht {
    background-color: var(--bg-negro);
    color: var(--blanco);
    font-family: var(--font-text);
    overflow-x: hidden;
}

/* 1. HERO SECTION */
.hero-section {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 100vh;
    padding: 0 5%;
    background: radial-gradient(circle at 80% 50%, rgba(212, 175, 55, 0.1) 0%, var(--bg-negro) 60%);
}

.hero-content { flex: 1; max-width: 500px; }
.eyebrow { font-size: 12px; letter-spacing: 4px; color: var(--dorado); text-transform: uppercase; margin-bottom: 20px; }
.product-title { font-family: var(--font-title); font-size: 5rem; line-height: 1; color: #fff; margin-bottom: 20px; }
.gold-italic { font-style: italic; color: var(--dorado); }
.promise { font-size: 1.1rem; color: var(--gris); line-height: 1.6; margin-bottom: 30px; }
.price-block { margin-bottom: 30px; }
.price { font-size: 2rem; font-weight: 600; color: #fff; display: block; }
.cuotas { font-size: 0.9rem; color: var(--dorado); }

.btn-cta {
    display: inline-block;
    padding: 18px 40px;
    background-color: var(--dorado);
    color: var(--bg-negro);
    text-decoration: none;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border: none;
    cursor: pointer;
}

/* Efecto 3D en el botón al pasar el mouse */
.btn-cta:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(212, 175, 55, 0.3); }

.trust-icons { margin-top: 40px; display: flex; gap: 20px; font-size: 0.8rem; color: #666; }

.hero-gallery {
    flex: 1;
    display: flex;
    justify-content: center;
    position: relative;
    perspective: 1000px; /* Preparación para el 3D */
}

.glow-bg {
    position: absolute;
    width: 350px;
    height: 350px;
    background: var(--dorado);
    filter: blur(150px);
    opacity: 0.25;
    border-radius: 50%;
    z-index: 1;
}

.main-image {
    width: 100%;
    max-width: 400px;
    z-index: 2;
    filter: drop-shadow(0 20px 30px rgba(0,0,0,0.8));
}

/* Animación 3D de flotación */
.floating { animation: float 5s ease-in-out infinite; }
@keyframes float {
    0% { transform: translateY(0px) rotateY(0deg); }
    50% { transform: translateY(-20px) rotateY(5deg); }
    100% { transform: translateY(0px) rotateY(0deg); }
}

/* SECCIONES GENERALES */
section { padding: 100px 5%; }
.section-title { font-family: var(--font-title); font-size: 2.5rem; text-align: center; color: #fff; margin-bottom: 60px; }

/* 2. NOTAS */
.notas-section { background-color: var(--bg-oscuro); }
.notas-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 40px; max-width: 1200px; margin: 0 auto; }
.nota-card { padding: 30px; border-left: 1px solid #333; transition: transform 0.3s; }
.nota-card:hover { transform: translateX(10px); border-left-color: var(--dorado); }
.nota-num { font-family: var(--font-title); font-size: 2rem; color: var(--dorado); opacity: 0.5; }
.nota-card h3 { font-family: var(--font-title); font-size: 1.5rem; margin: 10px 0; color: #fff; }
.nota-card p { color: var(--gris); line-height: 1.6; }

/* 3. TABLA COMPARATIVA */
.table-container { max-width: 900px; margin: 0 auto; overflow-x: auto; }
table { width: 100%; border-collapse: collapse; text-align: left; }
th, td { padding: 20px; border-bottom: 1px solid #333; }
th { font-family: var(--font-title); font-size: 1.1rem; color: var(--gris); }
.highlight { background-color: rgba(212, 175, 55, 0.05); color: var(--dorado); font-weight: 600; }

/* 4. RESEÑAS */
.reviews-section { background-color: var(--bg-oscuro); }
.reviews-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; max-width: 1200px; margin: 0 auto; }
.review-card { background-color: var(--bg-negro); padding: 30px; border: 1px solid #222; border-radius: 10px; }
.review-card p { font-style: italic; color: var(--gris); margin-bottom: 20px; line-height: 1.6; }
.review-card span { color: var(--dorado); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px; }

/* 5. GARANTÍA */
.guarantee-section { text-align: center; }
.guarantee-box { border: 1px solid var(--dorado); padding: 60px; max-width: 800px; margin: 0 auto; }
.guarantee-box h2 { font-family: var(--font-title); color: var(--dorado); margin-bottom: 20px; font-size: 2rem; }
.guarantee-box p { color: var(--gris); font-size: 1.1rem; line-height: 1.8; }

/* 6. FAQ */
.faq-section { background-color: var(--bg-oscuro); }
.faq-container { max-width: 800px; margin: 0 auto; }
.faq-item { border-bottom: 1px solid #333; padding: 20px 0; }
.faq-item h3 { color: #fff; font-family: var(--font-title); font-size: 1.2rem; margin-bottom: 10px; cursor: pointer; }
.faq-item p { color: var(--gris); line-height: 1.6; }

/* 7. CTA FINAL */
.final-cta { text-align: center; padding: 120px 5%; background: linear-gradient(180deg, var(--bg-negro) 0%, #050505 100%); }
.final-cta h2 { font-family: var(--font-title); font-size: 3rem; color: #fff; margin-bottom: 40px; }

/* FOOTER */
footer { text-align: center; padding: 30px; color: #444; font-size: 0.8rem; border-top: 1px solid #222; }

/* ANIMACIÓN DE APARICIÓN (Scroll) */
.fade-in { opacity: 0; transform: translateY(30px); transition: opacity 0.8s ease, transform 0.8s ease; }
.fade-in.visible { opacity: 1; transform: translateY(0); }

/* RESPONSIVE (Mobile First) */
@media (max-width: 900px) {
    .hero-section { flex-direction: column; text-align: center; padding-top: 100px; }
    .hero-gallery { margin-top: 50px; }
    .product-title { font-size: 3.5rem; }
    .trust-icons { justify-content: center; flex-wrap: wrap; }
    .notas-grid { grid-template-columns: 1fr; }
    .nota-card { text-align: center; border-left: none; border-bottom: 1px solid #333; padding-bottom: 20px; }
    .nota-card:hover { transform: none; }
    .section-title { font-size: 2rem; }
    .final-cta h2 { font-size: 2rem; }
    .guarantee-box { padding: 30px; }
}
