import { useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import '../styles/CategoryPage.css';

function CategoryPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('coffee');
  const [activeSubTab, setActiveSubTab] = useState('milk-coffee');
  const [isTabsSticky, setIsTabsSticky] = useState(false);
  const tabsRef = useRef(null);

  const tabs = [
    { id: 'for-you', label: 'для тебя' },
    { id: 'new', label: 'новинки' },
    { id: 'coffee', label: 'кофе' },
    { id: 'non-coffee', label: 'не кофе' },
    { id: 'food', label: 'еда' },
    { id: 'home', label: 'для дома' }
  ];

  const subTabs = [
    { id: 'milk-coffee', label: 'кофе с молоком' },
    { id: 'black-coffee', label: 'черный кофе' },
    { id: 'filter', label: 'фильтр' },
    { id: 'author-filter', label: 'фильтр авторский' },
    { id: 'funnel', label: 'воронка' },
    { id: 'ice-milk-coffee', label: 'айс кофе с молоком' },
    { id: 'ice-black-coffee', label: 'айс черный кофе' }
  ];

  const categories = [
    {
      id: 'milk-coffee',
      name: 'Кофе с молоком',
      hero: {
        name: 'Капучино',
        price: '1 150 т',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600'
      },
      items: [
        { name: 'Латте', price: '1 200 т', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },
        { name: 'Флэт Уайт', price: '1 300 т', image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400' },
        { name: 'Мокко', price: '1 400 т', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400' },
        { name: 'Раф', price: '1 350 т', image: 'https://images.unsplash.com/photo-1568660358238-18d8cbc829fc?w=400' }
      ]
    },
    {
      id: 'black-coffee',
      name: 'Черный кофе',
      hero: {
        name: 'Эспрессо',
        price: '900 т',
        image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600'
      },
      items: [
        { name: 'Американо', price: '950 т', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400' },
        { name: 'Лунго', price: '1 000 т', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400' },
        { name: 'Доппио', price: '1 100 т', image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400' }
      ]
    },
    {
      id: 'ice-milk-coffee',
      name: 'Айс кофе с молоком',
      hero: {
        name: 'Айс Латте',
        price: '1 350 т',
        image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600'
      },
      items: [
        { name: 'Айс Капучино', price: '1 300 т', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },
        { name: 'Айс Мокко', price: '1 500 т', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400' },
        { name: 'Колд Брю Латте', price: '1 450 т', image: 'https://images.unsplash.com/photo-1568660358238-18d8cbc829fc?w=400' }
      ]
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (tabsRef.current) {
        const tabsTop = tabsRef.current.getBoundingClientRect().top;
        setIsTabsSticky(tabsTop <= 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    if (tabId !== 'coffee') {
      navigate('/');
    }
  };

  return (
    <div className="category-page">
      {/* Header */}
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

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-image-category" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200)'}}></div>
        <div className="gradient-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Латте</h1>
          <p className="hero-price">2 100 т</p>
        </div>
      </div>

      {/* Tabs */}
      <div ref={tabsRef} className={`tabs-container ${isTabsSticky ? 'sticky' : ''}`}>
        <div className="tabs main-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabClick(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sub Tabs */}
        <div className="tabs sub-tabs">
          {subTabs.map(subTab => (
            <button
              key={subTab.id}
              className={`sub-tab ${activeSubTab === subTab.id ? 'active' : ''}`}
              onClick={() => setActiveSubTab(subTab.id)}
            >
              {subTab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="category-content">
        {categories.map(category => (
          <div key={category.id} className="category-section">
            <h2 className="category-title">{category.name}</h2>

            {/* Hero Card */}
            <div className="hero-card">
              <div className="hero-card-image" style={{backgroundImage: `url(${category.hero.image})`}}></div>
              <div className="hero-card-info">
                <h3 className="hero-card-name">{category.hero.name}</h3>
                <p className="hero-card-price">{category.hero.price}</p>
              </div>
            </div>

            {/* Product Grid */}
            <div className="products-grid-category">
              {category.items.map((item, index) => (
                <div key={index} className="product-card-category">
                  <div className="product-card-image" style={{backgroundImage: `url(${item.image})`}}></div>
                  <div className="product-card-info">
                    <h4 className="product-card-name">{item.name}</h4>
                    <div className="product-card-footer">
                      <span className="product-card-price">{item.price}</span>
                      <svg className="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="white">
                        <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
