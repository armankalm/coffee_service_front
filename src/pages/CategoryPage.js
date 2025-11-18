import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { categoriesData } from '../data/categoriesData';
import '../styles/CategoryPage.css';

function CategoryPage() {
  const navigate = useNavigate();
  const { category } = useParams();
  const [activeTab, setActiveTab] = useState(category);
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

  const currentCategory = categoriesData[category] || categoriesData['coffee'];
  const [activeSubTab, setActiveSubTab] = useState(currentCategory.subTabs[0]?.id || '');

  const subTabs = currentCategory.subTabs || [];
  const categories = currentCategory.categories || [];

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

  useEffect(() => {
    setActiveTab(category);
    setActiveSubTab(currentCategory.subTabs[0]?.id || '');
  }, [category, currentCategory.subTabs]);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    navigate(`/category/${tabId}`);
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
        <div className="hero-image-category" style={{backgroundImage: `url(${currentCategory.heroImage})`}}></div>
        <div className="gradient-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">{currentCategory.heroProduct.name}</h1>
          <p className="hero-price">{currentCategory.heroProduct.price}</p>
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
