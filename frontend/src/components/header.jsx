import React, { useState } from 'react';
import './header.css';
import { 
  Globe, Search, Home, Sparkles, Shirt, Star, ShoppingBag, 
  BookOpen, User, ShoppingCart, ChevronDown, Menu, X, Plus, Minus
} from 'lucide-react';
import {useNavigate} from "react-router-dom";

const Header = ({ currentPage }) => {
  const [showShopDropdown, setShowShopDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMobileShop, setShowMobileShop] = useState(false);
  const [showMobileColecciones, setShowMobileColecciones] = useState(false);

  const navigate = useNavigate();

  const handleNavClick = (path) => {
    navigate(path);
    setShowMobileMenu(false);
    setShowShopDropdown(false);
    setShowMobileShop(false);
    setShowMobileColecciones(false);
  };

  const toggleMobileShop = () => {
    setShowMobileShop(!showMobileShop);
  };

  const toggleMobileColecciones = () => {
    setShowMobileColecciones(!showMobileColecciones);
  };

  return (
    <div className="header">
      {/* Top bar */}
      <div className="top-bar">
        <div className="top-left">
          <Globe className="icon" />
          <span>Idioma</span>
        </div>
        <div className="logo">
          <span className="logo-text">JENNY DUARTE</span>
        </div>
        <div className="top-right">
          <User className="icon" />
          <ShoppingCart className="icon" />
        </div>
      </div>

      {/* Mobile menu button */}
      <div className="mobile-menu-button">
        <button 
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className="menu-toggle"
        >
          {showMobileMenu ? <X /> : <Menu />}
        </button>
      </div>

      {/* Main navigation - Desktop/Tablet */}
      <div className={`main-nav ${showMobileMenu ? 'mobile-hidden' : ''}`}>
        <div className="search-section">
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Buscar en Jenny Duarte" 
            />
            <Search className="search-icon" />
          </div>
        </div>

        <nav className="nav-links">
          <button 
            onClick={() => handleNavClick('/')} 
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
          >
            <Home className="nav-icon" />
            HOME
          </button>
          <button 
            onClick={() => handleNavClick('/Novias')} 
            className={`nav-link ${currentPage === '/Novias' ? 'active' : ''}`}
          >
            <Sparkles className="nav-icon" />
            NOVIAS
          </button>
          <button 
            onClick={() => handleNavClick('/Couture')} 
            className={`nav-link ${currentPage === 'couture' ? 'active' : ''}`}
          >
            <Shirt className="nav-icon" />
            COUTURE
          </button>
          <button 
            onClick={() => handleNavClick('/GamaAlta')} 
            className={`nav-link ${currentPage === 'gama-alta' ? 'active' : ''}`}
          >
            <Star className="nav-icon" />
            GAMA ALTA
          </button>

          <div 
            className="nav-link dropdown"
            onMouseEnter={() => setShowShopDropdown(true)}
            onMouseLeave={() => setShowShopDropdown(false)}
          >
            <ShoppingBag className="nav-icon" />
            SHOP
            <ChevronDown className={`chevron-icon ${showShopDropdown ? 'rotated' : ''}`} />
            
            {showShopDropdown && (
              <div className="dropdown-menu">
                <div className="dropdown-section">
                  <h3>Shop</h3>
                  <button onClick={() => handleNavClick('shop/abrigos')}>Abrigos</button>
                  <button onClick={() => handleNavClick('shop/accesorios')}>Accesorios</button>
                  <button onClick={() => handleNavClick('shop/cardigan')}>Cardigan</button>
                  <button onClick={() => handleNavClick('shop/faldas')}>Faldas</button>
                  <button onClick={() => handleNavClick('shop/chompas')}>Chompas</button>
                  <button onClick={() => handleNavClick('shop/pantalones')}>Pantalones</button>
                  <button onClick={() => handleNavClick('shop/polos')}>Polos</button>
                  <button onClick={() => handleNavClick('shop/vestidos')}>Vestidos</button>
                </div>
                <div className="dropdown-section">
                  <h3>Colecciones</h3>
                  <button onClick={() => handleNavClick('colecciones/primavera-verano-2024')}>Primavera Verano 2024</button>
                </div>
              </div>
            )}
          </div>

          <button 
            onClick={() => handleNavClick('blog')} 
            className={`nav-link ${currentPage === 'blog' ? 'active' : ''}`}
          >
            <BookOpen className="nav-icon" />
            BLOG
          </button>
          <button 
            onClick={() => handleNavClick('conoce-jd')} 
            className={`nav-link ${currentPage === 'conoce-jd' ? 'active' : ''}`}
          >
            <User className="nav-icon" />
            CONOCE JD
          </button>
        </nav>
      </div>

      {/* Mobile sidebar */}
      {showMobileMenu && (
        <div className="mobile-sidebar">
          <div className="sidebar-content">
            <div className="sidebar-header">
              <span className="sidebar-title">Menú</span>
              <button 
                onClick={() => setShowMobileMenu(false)}
                className="sidebar-close"
              >
                <X />
              </button>
            </div>
            
            <nav className="sidebar-nav">
              <button onClick={() => handleNavClick('/')} className="sidebar-link">
                <Home className="sidebar-icon" />
                HOME
              </button>
              <button onClick={() => handleNavClick('/Novias')} className="sidebar-link">
                <Sparkles className="sidebar-icon" />
                NOVIAS
              </button>
              <button onClick={() => handleNavClick('/Couture')} className="sidebar-link">
                <Shirt className="sidebar-icon" />
                COUTURE
              </button>
              <button onClick={() => handleNavClick('/GamaAlta')} className="sidebar-link">
                <Star className="sidebar-icon" />
                GAMA ALTA
              </button>
              
              <div className="sidebar-group">
                <button 
                  onClick={toggleMobileShop}
                  className="sidebar-group-title"
                >
                  <ShoppingBag className="sidebar-icon" />
                  SHOP
                  {showMobileShop ? <Minus className="toggle-icon" /> : <Plus className="toggle-icon" />}
                </button>
                {showMobileShop && (
                  <div className="sidebar-submenu">
                    <button onClick={() => handleNavClick('shop/abrigos')} className="sidebar-sub-link">Abrigos</button>
                    <button onClick={() => handleNavClick('shop/accesorios')} className="sidebar-sub-link">Accesorios</button>
                    <button onClick={() => handleNavClick('shop/cardigan')} className="sidebar-sub-link">Cardigan</button>
                    <button onClick={() => handleNavClick('shop/faldas')} className="sidebar-sub-link">Faldas</button>
                    <button onClick={() => handleNavClick('shop/chompas')} className="sidebar-sub-link">Chompas</button>
                    <button onClick={() => handleNavClick('shop/pantalones')} className="sidebar-sub-link">Pantalones</button>
                    <button onClick={() => handleNavClick('shop/polos')} className="sidebar-sub-link">Polos</button>
                    <button onClick={() => handleNavClick('shop/vestidos')} className="sidebar-sub-link">Vestidos</button>
                  </div>
                )}
              </div>
              
              <div className="sidebar-group">
                <button 
                  onClick={toggleMobileColecciones}
                  className="sidebar-group-title"
                >
                  <Star className="sidebar-icon" />
                  COLECCIONES
                  {showMobileColecciones ? <Minus className="toggle-icon" /> : <Plus className="toggle-icon" />}
                </button>
                {showMobileColecciones && (
                  <div className="sidebar-submenu">
                    <button onClick={() => handleNavClick('colecciones/primavera-verano-2024')} className="sidebar-sub-link">Primavera Verano 2024</button>
                  </div>
                )}
              </div>
              
              <button onClick={() => handleNavClick('blog')} className="sidebar-link">
                <BookOpen className="sidebar-icon" />
                BLOG
              </button>
              <button onClick={() => handleNavClick('conoce-jd')} className="sidebar-link">
                <User className="sidebar-icon" />
                CONOCE JD
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* Mobile overlay */}
      {showMobileMenu && <div className="mobile-overlay" onClick={() => setShowMobileMenu(false)} />}
    </div>
  );
};

export default Header;