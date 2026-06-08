'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Code2, Globe2, MessageCircle, Smartphone, Sparkles, Star, Zap, ShieldCheck, ReceiptText } from 'lucide-react';

const phone = '3814167651';
const domain = 'www.pmp-inyeccion.com';
const whatsapp = `https://wa.me/54${phone}?text=Hola%2C%20quiero%20consultar%20por%20una%20p%C3%A1gina%20web%20a%20medida%20de%20PMP-INYECCI%C3%93N`;

const offers = [
  {
    title: 'Landing Express',
    subtitle: 'Para vender un servicio, captar consultas y tener presencia profesional rápido.',
    price: 'Desde $120.000',
    image: '/offers/landing-pro.svg',
    items: ['Diseño responsive', 'Botón a WhatsApp', 'Textos de venta', 'Entrega rápida']
  },
  {
    title: 'Web Profesional',
    subtitle: 'Ideal para empresas, marcas personales y negocios que quieren verse más serios.',
    price: 'Desde $250.000',
    image: '/offers/catalogo-premium.svg',
    items: ['Hasta 5 secciones', 'Carrusel de imágenes', 'Formulario de contacto', 'Publicación online']
  },
  {
    title: 'Tienda Online',
    subtitle: 'Para vender productos digitales o físicos con una estructura comercial clara.',
    price: 'Desde $450.000',
    image: '/offers/ecommerce.svg',
    items: ['Catálogo de productos', 'Compra directa', 'Integración de pago', 'Diseño mobile first']
  },
  {
    title: 'Sistema con Turnos',
    subtitle: 'Perfecta para estéticas, barberías, salud, clases y servicios con agenda.',
    price: 'Desde $450.000',
    image: '/offers/sistema-turnos.svg',
    items: ['Reserva de turnos', 'Agenda conectable', 'Confirmación por WhatsApp', 'Panel preparado para crecer']
  }
];

const plans = [
  {
    name: 'Web Inicial',
    price: 'Desde $120.000 ARS',
    description: 'Ideal para emprendedores que recién arrancan y necesitan presencia online rápida.',
    featured: false,
    items: ['Página principal tipo landing', 'Diseño adaptable a celular', 'Botón directo a WhatsApp', 'Secciones: inicio, servicios y contacto', 'Subida a Netlify incluida']
  },
  {
    name: 'Web Profesional',
    price: 'Desde $250.000 ARS',
    description: 'La opción más conveniente para empresas, marcas personales y negocios en crecimiento.',
    featured: true,
    items: ['Hasta 5 secciones', 'Diseño premium', 'Carrusel de imágenes', 'Servicios destacados', 'Formulario de contacto', 'Publicación online']
  },
  {
    name: 'Web Premium',
    price: 'Desde $450.000 ARS',
    description: 'Para clientes que necesitan catálogo, turnos, reservas o una estructura preparada para crecer.',
    featured: false,
    items: ['Sitio personalizado', 'Hasta 6/8 secciones', 'Catálogo de productos o servicios', 'Turnos, reservas o consultas', 'SEO básico', 'Configuración completa']
  }
];

const services = [
  ['Diseño a medida', 'Creamos una identidad visual seria, moderna y adaptada al negocio.'],
  ['Web rápida', 'Optimizada para celular, carga veloz y lista para compartir en redes.'],
  ['Ventas por WhatsApp', 'Botones estratégicos para que el cliente consulte sin vueltas.'],
  ['Publicación online', 'Te guiamos para subirla a Netlify y conectarla a dominio propio.']
];

export default function Home() {
  const [active, setActive] = useState(0);
  const current = offers[active];

  const next = () => setActive((prevIndex) => (prevIndex + 1) % offers.length);
  const prev = () => setActive((prevIndex) => (prevIndex - 1 + offers.length) % offers.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prevIndex) => (prevIndex + 1) % offers.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      <header className="nav">
        <a className="brand" href="#inicio"><img src="/logo-pmp-inyeccion.svg" alt="Logo PMP-INYECCIÓN" /><span>PMP</span>-INYECCIÓN</a>
        <nav>
          <a href="#ofertas">Ofertas</a>
          <a href="#precios">Precios</a>
          <a href="#servicios">Servicios</a>
          <a href="#proceso">Proceso</a>
        </nav>
        <a className="navCta" href={whatsapp} target="_blank">WhatsApp</a>
      </header>

      <section id="inicio" className="hero">
        <div className="heroText">
          <p className="badge"><Sparkles size={17}/> Páginas web profesionales a medida</p>
          <h1>Convertí tu negocio en una web que venda, genere confianza y consiga clientes.</h1>
          <p className="heroDescription">En <strong>PMP-INYECCIÓN</strong> diseñamos sitios modernos para emprendedores, marcas, estéticas, comercios, servicios y productos digitales. Tu idea se transforma en una web lista para publicar, compartir y vender.</p>
          <div className="heroActions">
            <a className="primary" href={whatsapp} target="_blank">Pedir presupuesto <ArrowRight size={18}/></a>
            <a className="secondary" href="#precios">Ver planes</a>
          </div>
          <div className="contactStrip">
            <span>{domain}</span>
            <span>WhatsApp: {phone}</span>
          </div>
          <div className="stats">
            <div><strong>100%</strong><span>Responsive</span></div>
            <div><strong>24/7</strong><span>Presencia online</span></div>
            <div><strong>+Pro</strong><span>Imagen de marca</span></div>
          </div>
        </div>
        <div className="heroImageWrap">
          <img className="heroImage" src="/img/hero-pmp-webs.png" alt="PMP-INYECCIÓN páginas web a medida" />
        </div>
      </section>

      <section className="mediaBlock">
        <div>
          <p className="eyebrow">Imagen de marca</p>
          <h2>Una web que se vea profesional desde el primer segundo</h2>
          <p>Usamos diseño moderno, estructura comercial y llamadas a la acción para que el visitante entienda rápido qué ofrecés y te escriba.</p>
        </div>
        <img src="/img/presencia-online-pmp.png" alt="Presencia online PMP-INYECCIÓN" />
      </section>

      <section id="ofertas" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Ofertas listas para vender</p>
          <h2>4 tipos de sitios para diferentes negocios</h2>
          <p>Este carrusel muestra propuestas claras para publicar en Instagram, WhatsApp o presentar a tus clientes.</p>
        </div>

        <div className="offerPoster">
          <img src="/img/ofertas-pmp-webs.png" alt="Ofertas de sitios web PMP-INYECCIÓN" />
        </div>

        <div className="carousel">
          <button className="arrow" onClick={prev} aria-label="Oferta anterior">‹</button>
          <article className="offerCard">
            <img src={current.image} alt={current.title} />
            <div className="offerInfo">
              <p className="offerTag">Paquete {active + 1} de 4</p>
              <h3>{current.title}</h3>
              <p>{current.subtitle}</p>
              <strong className="price">{current.price}</strong>
              <ul>
                {current.items.map((item) => <li key={item}><CheckCircle2 size={18}/>{item}</li>)}
              </ul>
              <a className="primary full" href={whatsapp} target="_blank">Quiero esta opción</a>
            </div>
          </article>
          <button className="arrow" onClick={next} aria-label="Oferta siguiente">›</button>
        </div>

        <div className="dots">
          {offers.map((offer, index) => (
            <button key={offer.title} onClick={() => setActive(index)} className={index === active ? 'dot active' : 'dot'} aria-label={`Ver ${offer.title}`} />
          ))}
        </div>
      </section>

      <section id="precios" className="section pricingSection">
        <div className="sectionHead">
          <p className="eyebrow">Planes recomendados</p>
          <h2>3 ofertas claras para publicar y vender</h2>
          <p>Precios simples para que el cliente entienda rápido qué puede contratar.</p>
        </div>

        <div className="pricing">
          {plans.map((plan) => (
            <article className={plan.featured ? 'plan featured' : 'plan'} key={plan.name}>
              {plan.featured && <div className="popular"><Star size={16}/> Más elegido</div>}
              <h3>{plan.name}</h3>
              <strong>{plan.price}</strong>
              <p>{plan.description}</p>
              <ul>
                {plan.items.map((item) => <li key={item}><CheckCircle2 size={18}/>{item}</li>)}
              </ul>
              <a className={plan.featured ? 'primary full' : 'secondary full'} href={whatsapp} target="_blank">Consultar este plan</a>
            </article>
          ))}
        </div>

        <p className="priceNote">Los precios pueden variar según la cantidad de secciones, funciones e integraciones que necesite cada proyecto.</p>
      </section>

      <section id="servicios" className="section dark">
        <div className="sectionHead left">
          <p className="eyebrow">Qué incluye</p>
          <h2>Todo lo necesario para salir a vender con presencia profesional</h2>
        </div>
        <div className="services">
          {services.map(([title, text], index) => (
            <div className="service" key={title}>
              {index === 0 && <Code2 />}
              {index === 1 && <Zap />}
              {index === 2 && <MessageCircle />}
              {index === 3 && <Globe2 />}
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="proceso" className="section process">
        <div className="sectionHead">
          <p className="eyebrow">Paso a paso</p>
          <h2>Proceso simple para el cliente</h2>
        </div>
        <div className="steps">
          <div><span>1</span><h3>Consulta</h3><p>El cliente cuenta qué negocio tiene y qué quiere lograr.</p></div>
          <div><span>2</span><h3>Propuesta</h3><p>PMP-INYECCIÓN define tipo de web, secciones, colores, contenido y precio.</p></div>
          <div><span>3</span><h3>Diseño</h3><p>Se arma una versión visual profesional adaptada a celular y computadora.</p></div>
          <div><span>4</span><h3>Entrega</h3><p>La web queda online con dominio propio y se entrega el remito de PMP-INYECCIÓN.</p></div>
        </div>
      </section>

      <section className="trustBlock">
        <div><ShieldCheck size={34}/><h3>Dominio recomendado</h3><p>{domain}</p></div>
        <div><MessageCircle size={34}/><h3>Contacto principal</h3><p>WhatsApp {phone}</p></div>
        <div><ReceiptText size={34}/><h3>Entrega formal</h3><p>Remito emitido por PMP-INYECCIÓN</p></div>
      </section>

      <section className="cta">
        <Smartphone size={42}/>
        <h2>¿Querés una web para vender más con PMP-INYECCIÓN?</h2>
        <p>Pedí una propuesta y recibí una idea clara para tu negocio.</p>
        <a className="primary" href={whatsapp} target="_blank">Hablar por WhatsApp</a>
      </section>

      <footer className="footer">
        <strong>PMP-INYECCIÓN</strong>
        <span>{domain}</span>
        <span>WhatsApp: {phone}</span>
      </footer>
    </main>
  );
}
