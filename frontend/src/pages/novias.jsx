import React from 'react';
import '../pages/novias.css';
import { useEffect , useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css"

function Novias(){
    const [modal, setModalPaso] = useState(null);
    useEffect(()=>{
        if(modal){
            document.body.style.overflow = "hidden";
        }else{
            document.body.style.overflow = "auto";
        }
    }, [modal]);

    useEffect(() =>{
        AOS.init({
            duration: 1150,
            once:true
        })
    }, []);

    {/* Pasos a Pasos */}
    const PasoSinfo = [
        {
            id:1,
            titulo:"Aqui empieza tu sueño",
            descripcion:"1.-Agenda y ven en tu primera cita.",
            imagen:"/Imagenes/Novias/paso 1.jpg"
        },
        {
            id:2,
            titulo:"Cuentanos que es lo que buscas",
            descripcion:"2.-Puedes traer referencias de vestidos que te gusten.",
            imagen:"/Imagenes/Novias/paso 2.jpg"
        },
        {
            id:3,
            titulo:"Asesoramiento",
            descripcion:"3.-Te mostraremos distintas siluetasde vestidos, telas, encajes, entre otros, para que puedas escoger que cosas te gustan mas.",
            imagen:"/Imagenes/Novias/paso 3.jpg"
        },
        {
            id:4,
            titulo:"Boceto",
            descripcion:"4.-Se Realiza la toma de medidas y el boceto del vestido con todas las especificaciones.",
            imagen:"/Imagenes/Novias/paso 4.jpg"
        },
        {
            id:5,
            titulo:"Prueba de Vestido",
            descripcion:"5.-Se realizan de 3 a 4 pruebas de vestido, con los avances y correciones.",
            imagen:"/Imagenes/Novias/paso 5.jpg"
        },
        {
            id:6,
            titulo:"Resultado Final",
            descripcion:"En tu ultima prueba de vestido podras ver tu vestido terminado.",
            imagen:"/Imagenes/Novias/paso 6.jpg"
        },
        {
            id:7,
            titulo:"Entrega de Vestido",
            descripcion:"En una funda protectora, con todos los cuidados necesarios",
            imagen:"/Imagenes/Novias/paso 7.jpg"
        },
        {
            id:8,
            titulo:"Gracias",
            descripcion:"Te esperamos en tus proximas consultas",
            imagen:"/Imagenes/Novias/paso 8.jpg"
        },
    ];

    const accesoriosInfo =[
        {
            id:1,
            nombre:"Velo",
            imagen:"/Imagenes/Novias/velo.jpeg"
        },
        {
            id:2,
            nombre:"Tocado",
            imagen:"/Imagenes/Novias/tocado.jpg"
        },
        {
            id:3,
            nombre:"Guantes",
            imagen:"/Imagenes/Novias/guante.jpg"
        },
    ];
    {/* Retorno de la pagina novias*/}
    return(
        <div className="novias-page">
            <header className="header-novias" data-aos="zoom-in">
                <div className="header-contenido">
                <div className="header-texto">
                <h3 className="subtitulos">Diseños Unicos y Exclusivos</h3>
                <h1 className="titulo-principal">Vestido de Novias</h1>
                    <a href="https://wa.me/979552480"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-principal"> Agenda Tu Cita
                    </a>
                </div>
                </div>
            </header>
            <section className="novias-page" data-aos="fade-right">
                <div className="contenedor">
                    {/* Texto */}
                    <div className="texto">
                        <h1 className="titulo">Novias JD</h1>
                        <p>El día en el que vestido cobra sentido. 
                        Nos enorgullece ser parte de sus historias y haber
                        contribuido a crear recuerdos inolvidables a través de 
                        nuestros diseños exclusivos y personalizados.</p> <br />
                        <button className="link-button">Ver Galeria de Fotos</button>
                   </div>
                    {/* Imagen */}
                    <div className="imagen">
                        <img src="/Imagenes/Novias/vestido novia.jpg" alt="Vestido 1" />
                        {/* <img src="/Imagenes/Novias/vestido novia 2.jpg" alt="Vestido 2" />*/}
                    </div>
                </div>
            </section>
            {/* Texto + Imagen */}
            <section className="bloque-izquierdo alterno" data-aos="fade-left">
                <div className="contenedor">
                    <div className="texto">
                        <h2 className="titulo">DILE SI AL VESTIDO</h2>
                        <p>En Atelier Jenny Duarte, creemos que el vestido de novia es más que una prenda;
                            es la expresión de la personalidad de quién lo usa y una materialización de amor eterno. 
                            Estamos para escucharte y elaborar cuidadosamente "el vestido" incorporando los detalles que son importantes o representan algo para ti.
                            Cada una de nuestras piezas tiene una historia detrás que contar.
                        </p>
                    </div>
                    <div className="imagen">
                        <img src="/Imagenes/Novias/Dile si al vestido.jpg" alt="Dile si al vestido" />
                    </div>
                </div>
            </section>
            {/* Paso a Paso */}
            <section className="pasos" data-aos="zoom-in">
                <h2>Paso a paso de la creacion de tu vestido</h2>
                <div className="pasos-grid">
                    {PasoSinfo.map((paso) => (
                        <div
                            key={paso.id}
                            className="paso"
                            onClick={() => setModalPaso(paso)}
                        >
                            {paso.id}.- {paso.titulo}
                        </div>
                    ))}
                    {/* <div className="paso">1.-Aqui empieza tu sueño</div>
                    <div className="paso">2.-Cuentanos que buscas</div>
                    <div className="paso">3.-Asesormiento</div>
                    <div className="paso">4.-Boceto</div>
                    <div className="paso">5.-Pruebas de vestido</div>
                    <div className="paso">6.-Resultado Final</div>
                    <div className="paso">7.-Entrega del Vestido</div>*/}
                </div> 
                </section>
                {modal &&(
                    <div className='modal-overlay' onClick={() => setModalPaso(null)}>
                        <div className='modal-contenido modal-grid' onClick={(e) => e.stopPropagation()}>
                            <button className='modal-cerrar' onClick={() => setModalPaso(null)}>
                                ✕
                            </button>
                            <div className='modal-texto'>
                            <h3>{modal.titulo}</h3>
                            <p>{modal.descripcion}</p>
                            </div>
                            <div className='modal-imagen'>
                            {modal.imagen && <img src={modal.imagen} alt={modal.titulo} />}
                            </div>
                        </div>    
                    </div>
                )}
            {/* Servicios */}
            <section className="servicios" data-aos="zoom-in"> {/*  Ponerle en el lado izquierdo  con imagenes   */}
                <h2>Calidad y artesania sin igual</h2>
                <ul>
                    <li>Atencion personalizada</li>
                    <li>Diseño exclusivo</li>
                    <li>Accesoria de colorimetria</li>
                    <li>Ajuste a la medida</li>
                    <li>Limpieza de vestido</li>
                    <li>Modificacion y reajuste</li>
                </ul>
            </section>
                {/* Accesorios */}
            <section className="accesorios" data-aos="zoom-in"> {/*  Ponerle en el lado derecho y si esta bien comn imagene le pones  */}
                <h2>Complementa tu vestido de novia</h2>
                <div className="accesorios-grid">
                    {accesoriosInfo.map((item) => (
                        <div key={item.id} className='item'>
                            <img src={item.imagen} alt={item.nombre} />
                            <p>{item.nombre}</p>
                        </div>
                    ))}
                </div>
                    {/*<div className="item">Velo</div>
                    <div className="item">Tocado</div>
                    <div className="item">Guantes</div> */}
            </section>
        </div>
    );
}
export default Novias;