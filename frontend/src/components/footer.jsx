import React, { useState } from 'react';
import { Globe, Recycle, Shield, Home, Facebook, Instagram, Youtube, MessageCircle } from 'lucide-react';
import './footer.css'; // Importa el archivo CSS

// Componente TikTok Icon (SVG personalizado)
const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
  </svg>
);

const Footer = ({ darkMode = false, loading = false }) => {
  const [whatsappCount, setWhatsappCount] = useState(0);

  // Construcción dinámica de clases
  const footerClasses = [
    'footer',
    darkMode && 'footer--dark',
    loading && 'footer--loading'
  ].filter(Boolean).join(' ');

  const handleWhatsAppClick = () => {
    setWhatsappCount(prev => prev + 1);
  };

  return (
    <footer className={footerClasses}>
      
      <div className="footer__container">
        {/* Sección principal con iconos y títulos */}
        <div className="footer__main-features">
          <div className="footer__feature-item">
            <div className="footer__feature-icon">
              <Globe />
            </div>
            <h3 className="footer__feature-title">ENVÍOS A TODO EL MUNDO</h3>
          </div>

          <div className="footer__feature-item">
            <div className="footer__feature-icon">
              <Recycle />
            </div>
            <h3 className="footer__feature-title">COMPROMETIDOS CON LA SOSTENIBILIDAD</h3>
          </div>

          <div className="footer__feature-item">
            <div className="footer__feature-icon">
              <Shield />
            </div>
            <h3 className="footer__feature-title">PAGOS SEGUROS Y PROTEGIDOS</h3>
          </div>

          <div className="footer__feature-item">
            <div className="footer__feature-icon">
              <Home />
            </div>
            <h3 className="footer__feature-title">ARTESANÍA Y PATRIMONIO</h3>
          </div>
        </div>

        <hr className="footer__divider" />

        {/* Sección de enlaces */}
        <div className="footer__links-section">
          <div className="footer__links-column">
            <h4 className="footer__column-title">ATENCIÓN AL CLIENTE</h4>
            <ul className="footer__links-list">
              <li><a href="#faq">Preguntas Frecuentes y Contacto</a></li>
              <li><a href="#tracking">Rastreo Tu Orden</a></li>
              <li><a href="#returns">Política de Devolución y Reembolso</a></li>
            </ul>
          </div>

          <div className="footer__links-column">
            <h4 className="footer__column-title">APARTADO LEGAL</h4>
            <ul className="footer__links-list">
              <li><a href="#legal">Aviso Legal</a></li>
              <li><a href="#terms-sale">Términos Y Condiciones De Venta</a></li>
              <li><a href="#terms-use">Términos Y Condiciones De Uso</a></li>
              <li><a href="#trademark">Declaración De Protección De Marca</a></li>
            </ul>
          </div>

          <div className="footer__links-column">
            <h4 className="footer__column-title">POLÍTICA DE PRIVACIDAD Y COOKIES</h4>
            <ul className="footer__links-list">
              <li><a href="#privacy">Política De Privacidad</a></li>
              <li><a href="#cookies">Política De Cookies</a></li>
              <li><a href="#cookies-config">Configuración de Cookies</a></li>
            </ul>
          </div>

          <div className="footer__links-column">
            <h4 className='footer__column-title'>NOS UBICAMOS EN: </h4>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d956.9307957006107!2d-71.54146333037511!3d-16.388057799021148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91424a44267eb96d%3A0x8e72d561cd6ac0a5!2sJENNY%20DUARTE%20NOVIAS%20Atelier!5e0!3m2!1ses-419!2spe!4v1756755659765!5m2!1ses-419!2spe" width='150%' height='150' style={{ border: 0, borderRadius:"8px"}} allowFullScreen="" loading='lazy'></iframe>
            <h4 className="footer__column-title">ENCUÉNTRENOS EN</h4>
            <div className="footer__social-links">
              <a href="https://facebook.com" className="footer__social-link footer__social-link--facebook" aria-label="Facebook">
                <Facebook />
              </a>
              <a href="https://pinterest.com" className="footer__social-link footer__social-link--pinterest" aria-label="Pinterest">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.895 2.748.098.119.112.224.083.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.017 0z"/>
                </svg>
              </a>
              <a href="https://youtube.com" className="footer__social-link footer__social-link--youtube" aria-label="YouTube">
                <Youtube />
              </a>
              <a href="https://instagram.com" className="footer__social-link footer__social-link--instagram" aria-label="Instagram">
                <Instagram />
              </a>
              <a href="https://tiktok.com" className="footer__social-link footer__social-link--tiktok" aria-label="TikTok">
                <TikTokIcon />
              </a>
              <a href="https://wa.me/" className="footer__social-link footer__social-link--whatsapp" aria-label="WhatsApp">
                <MessageCircle />
              </a>
            </div>
          </div>
        </div>

        {/* Sección de Acerca de Jenny Duarte */}
        <div className="footer__about-section">
          <h4 className="footer__column-title">ACERCA DE JENNY DUARTE</h4>
          <div className="footer__about-links">
            <a href="#desfiles">Desfiles</a>
            <a href="#sustainable">Moda Sustentable</a>
            <a href="#eco">Ecorresponsabilidad</a>
            <a href="#traditions">Respeto Por Las Tradiciones</a>
            <a href="#mission">Misión, Visión, Valores</a>
          </div>
        </div>

        <hr className="footer__divider" />

        {/* Copyright */}
        <div className="footer__copyright">
          <div className="footer__copyright-content">
            <svg className="footer__copyright-icon" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            <span>All rights reserved to Jenny Duarte</span>
          </div>
        </div>
      </div>

      {/* Botón flotante de WhatsApp */}
      <div className="footer__whatsapp-float">
        <a 
          href="https://wa.me/" 
          className="footer__whatsapp-button"
          onClick={handleWhatsAppClick}
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle />
        </a>
        <div className="footer__whatsapp-counter">
          {whatsappCount}
        </div>
      </div>
    </footer>
  );
};

export default Footer;