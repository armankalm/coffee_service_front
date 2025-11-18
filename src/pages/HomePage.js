import { useNavigate } from 'react-router-dom';
import '../styles/HomePage.css';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Header с иконками */}
      <header className="header">
        <div className="header-icon" onClick={() => navigate('/stores')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z"/>
          </svg>
        </div>
        <div className="header-icon profile-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
      </header>

      {/* Фоновое изображение с градиентом */}
      <div className="hero-section">
        <div className="hero-image"></div>
        <div className="gradient-overlay"></div>
      </div>

      {/* Контент */}
      <div className="content">
        {/* Табы */}
        <div className="tabs">
          <button className="tab active" onClick={() => navigate('/category/for-you')}>для тебя</button>
          <button className="tab" onClick={() => navigate('/category/new')}>новинки</button>
          <button className="tab" onClick={() => navigate('/category/coffee')}>кофе</button>
          <button className="tab" onClick={() => navigate('/category/non-coffee')}>не кофе</button>
          <button className="tab" onClick={() => navigate('/category/food')}>еда</button>
          <button className="tab" onClick={() => navigate('/category/home')}>для дома</button>
        </div>

        {/* Персонализированное приветствие */}
        <div className="greeting">
          <h2>Арман, для тебя как всегда?</h2>
        </div>

        {/* Карточки товаров */}
        <div className="products-grid">
          <div className="product-card">
            <div className="product-image" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400)'}}></div>
            <p className="product-name">Капучино</p>
          </div>
          <div className="product-card">
            <div className="product-image" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400)'}}></div>
            <p className="product-name">Латте</p>
          </div>
          <div className="product-card">
            <div className="product-image" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400)'}}></div>
            <p className="product-name">Эспрессо</p>
          </div>
          <div className="product-card">
            <div className="product-image" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400)'}}></div>
            <p className="product-name">Американо</p>
          </div>
          <div className="product-card">
            <div className="product-image" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1568660358238-18d8cbc829fc?w=400)'}}></div>
            <p className="product-name">Макиато</p>
          </div>
          <div className="product-card">
            <div className="product-image" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400)'}}></div>
            <p className="product-name">Мокко</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
