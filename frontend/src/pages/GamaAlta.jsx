import React, { useEffect } from "react";
import '../pages/GamaAlta.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

function GamaAlta(){
    useEffect(() =>{
        AOS.init({
            duration:1200,
            once:false,
        });
    }, []);

const caracteristicas = [
    {
        icon:"/Imagenes/GamaAlta/foco.png",
        titulo:"Prendas de Alta Calidad",
        texto:"Confeccionadas con materiales sostenibles y con diseños atemporales."
    },
    {
        icon:"/Imagenes/GamaAlta/foco.png",
        titulo:"Diseño",
        texto:"Ropa con estilo propio, elegante y cómoda, perfecta para cualquier ocasión."
    },
    {
        icon:"/Imagenes/GamaAlta/foco.png",
        titulo:"Transparencia",
        texto:"Informamos sobre el origen de nuestras prendas y las condiciones en que se han producido."
    },
    {
        icon:"/Imagenes/GamaAlta/foco.png",
        titulo:"Comercio Justo",
        texto:"El comercio justo es una alternativa al comercio tradicional que busca un mayor equilibrio entre productores y consumidores. Se basa en principios de precios justos, condiciones de trabajo dignas y respeto por el ambiente."
    },
    {
        icon:"/Imagenes/GamaAlta/foco.png",
        titulo:"Respeto por el Medio Ambiente",
        texto:"Utilizamos tintes naturales y procesos artesanales que buscan reducir el impacto medioambiental."
    }
];


    const especiales = [
        {
            img:"/Imagenes/GamaAlta/durabilidad.jpg",
            titulo:"Durabilidad",
            texto:"Las prendas hechas a mano suelen ser más duraderas que las producidas en serie."
        },
        {
            img:"/Imagenes/GamaAlta/jenny.webp",
            titulo:"Apoyo comunidad",
            texto:"Al elegir ropa hecha a mano, contribuyes al sustento de artesanos locales."
        },
        {
            img:"/Imagenes/GamaAlta/lana.jpg",
            titulo:"Exclusividad",
            texto:"Cada prenda es única e irrepetible, fruto de la creatividad y el trabajo individual."
        },
        {
            img:"/Imagenes/GamaAlta/llama.jpg",
            titulo:"Calidad",
            texto:"La confección artesanal se caracteriza por la atención al detalle y materiales de alta calidad."
        }
    ];

    return(
        <div className="gamaalta-page">
            {/* Header */}
            <header className="header-gamaalta" data-aos="zoom-in" style={{background: "url('../Imagenes/GamaAlta/header.jpg')"}}>
                <div className="header-contenido">
                    <h3 className="subtitulos">Baby Alpaca & Algodón Pima</h3>
                    <h1 className="titulo-principal">Descubre Nuestra Línea Gama Alta</h1>
                    <a href="#"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-principal"
                    >
                        Ir a la Tienda
                    </a>
                </div>
            </header>

            {/* Galeria Horizontal */}
            <section className="galeria-horizontal" data-aos="fade-up">
                <div className="galeria-grid">
                    <img src="/Imagenes/GamaAlta/img1.jpg" alt="img 1" />
                    <img src="/Imagenes/GamaAlta/img2.jpg" alt="img 2" />
                    <img src="/Imagenes/GamaAlta/img3.jpg" alt="img 3" />
                    <img src="/Imagenes/GamaAlta/img4.jpg" alt="img 4" />
                </div>
            </section>

            {/* Moda Sustentable */}
            <section className="bloque-izquierdo" data-aos="fade-right">
                <div className="contenedor">
                    <div className="texto">
                        <h2 className="titulo">MODA SUSTENTABLE</h2>
                        <p>
                           Creemos que la moda no tiene que ser un costo para el planeta. 
                           Por eso, nos dedicamos a crear moda sustentable, 
                           prendas elaboradas con conciencia y respeto por el medio ambiente. 
                           Producimos nuestras prendas en base a la demanda, 
                           no apoyamos la sobreproducción. 
                           Diseñamos prendas duraderas y atemporales que puedas usar durante mucho tiempo.
                        </p>
                    </div>
                    <div className="imagen">
                        <img src="/Imagenes/GamaAlta/Moda.jpg" alt="Modelo" />
                    </div>
                </div>
            </section>

            {/* Características con iconos */}
            <section className="caracteristicas" data-aos="zoom-in">
                <h2>Características</h2>
                    <div className="caracteristicas-wrapper">
                    <button className="flecha izquierda" onClick={()=>{
                    document.querySelector('.caracteristicas-slider').scrollBy({left:-320, behavior:'smooth'});
                }}>❮</button>

                <div className="caracteristicas-slider">
                    {caracteristicas.concat(caracteristicas).map((item,i)=>(
                <div className="caracteristica" key={i}>
                    <img src={item.icon} alt={item.titulo} className="icono" />
                    <h3>{item.titulo}</h3>
                    <p>{item.texto}</p>
                    </div>
                ))}
                </div>

                <button className="flecha derecha" onClick={()=>{
                    document.querySelector('.caracteristicas-slider').scrollBy({left:320, behavior:'smooth'});
                    }}>❯</button>
                </div>
            </section>

            {/* Labor Artesanal */}
            <section className="bloque-izquierdo alterno" data-aos="fade-left">
                <div className="contenedor">
                    <div className="texto">
                        <h2 className="titulo">Labor Artesanal</h2>
                        <p>
                            El alma de la moda. Es el trabajo manual minucioso y experto que se dedica al tejido de prendas. 
                            Cada detalle está hecho a mano por artesanos apasionados que vuelcan 
                            su conocimiento y talento en cada pieza.
                        </p>
                    </div>
                    <div className="imagen">
                        <img src="/Imagenes/GamaAlta/Labora.jpg" alt="Labor Artesanal" />
                    </div>
                </div>
            </section>

            {/* Carrusel - QUE LA HACE ESPECIAL? */}
            <section className="especial" data-aos="fade-up">
                <h2>¿Qué la hace especial?</h2> 
                <div className="carrusel">
                    <div className="carrusel-track">
                        {especiales.concat(especiales).map((item,i)=>(
                    <div key={i} className="item">
                    <img src={item.img} alt={item.titulo} />
                    <div className="overlay">
                     <h3>{item.titulo}</h3>
                     <p>{item.texto}</p>
                    </div>
                    </div>
                     ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default GamaAlta;
