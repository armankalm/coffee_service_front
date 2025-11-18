export const categoriesData = {
  'for-you': {
    title: 'Для тебя',
    heroImage: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200',
    heroProduct: {
      name: 'Капучино',
      price: '1 150 т'
    },
    subTabs: [
      { id: 'favorites', label: 'избранное' },
      { id: 'recommended', label: 'рекомендуем' },
      { id: 'popular', label: 'популярное' },
      { id: 'recent', label: 'недавние' }
    ],
    categories: [
      {
        id: 'favorites',
        name: 'Избранное',
        hero: {
          name: 'Латте',
          price: '1 200 т',
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600'
        },
        items: [
          { name: 'Капучино', price: '1 150 т', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400' },
          { name: 'Американо', price: '950 т', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400' },
          { name: 'Круассан', price: '800 т', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' },
          { name: 'Чизкейк', price: '1 500 т', image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400' }
        ]
      }
    ]
  },
  'new': {
    title: 'Новинки',
    heroImage: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=1200',
    heroProduct: {
      name: 'Матча Латте',
      price: '1 450 т'
    },
    subTabs: [
      { id: 'new-drinks', label: 'новые напитки' },
      { id: 'new-food', label: 'новая еда' },
      { id: 'seasonal', label: 'сезонное' }
    ],
    categories: [
      {
        id: 'new-drinks',
        name: 'Новые напитки',
        hero: {
          name: 'Матча Латте',
          price: '1 450 т',
          image: 'https://images.unsplash.com/photo-1536013811009-ec3e58191965?w=600'
        },
        items: [
          { name: 'Раф Лаванда', price: '1 500 т', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400' },
          { name: 'Облепиховый Чай', price: '1 100 т', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400' },
          { name: 'Тыквенный Латте', price: '1 400 т', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400' }
        ]
      }
    ]
  },
  'coffee': {
    title: 'Кофе',
    heroImage: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200',
    heroProduct: {
      name: 'Латте',
      price: '2 100 т'
    },
    subTabs: [
      { id: 'milk-coffee', label: 'кофе с молоком' },
      { id: 'black-coffee', label: 'черный кофе' },
      { id: 'filter', label: 'фильтр' },
      { id: 'author-filter', label: 'фильтр авторский' },
      { id: 'funnel', label: 'воронка' },
      { id: 'ice-milk-coffee', label: 'айс кофе с молоком' },
      { id: 'ice-black-coffee', label: 'айс черный кофе' }
    ],
    categories: [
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
    ]
  },
  'non-coffee': {
    title: 'Не кофе',
    heroImage: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1200',
    heroProduct: {
      name: 'Матча Латте',
      price: '1 450 т'
    },
    subTabs: [
      { id: 'tea', label: 'чай' },
      { id: 'matcha', label: 'матча' },
      { id: 'chocolate', label: 'шоколад' },
      { id: 'lemonade', label: 'лимонады' },
      { id: 'smoothie', label: 'смузи' }
    ],
    categories: [
      {
        id: 'tea',
        name: 'Чай',
        hero: {
          name: 'Облепиховый чай',
          price: '1 100 т',
          image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600'
        },
        items: [
          { name: 'Зеленый чай', price: '800 т', image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400' },
          { name: 'Черный чай', price: '800 т', image: 'https://images.unsplash.com/photo-1597318112274-0f9740071754?w=400' },
          { name: 'Имбирный чай', price: '950 т', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400' }
        ]
      },
      {
        id: 'matcha',
        name: 'Матча',
        hero: {
          name: 'Матча Латте',
          price: '1 450 т',
          image: 'https://images.unsplash.com/photo-1536013811009-ec3e58191965?w=600'
        },
        items: [
          { name: 'Айс Матча', price: '1 500 т', image: 'https://images.unsplash.com/photo-1582201942988-13e60e4556ee?w=400' },
          { name: 'Матча Раф', price: '1 600 т', image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400' }
        ]
      }
    ]
  },
  'food': {
    title: 'Еда',
    heroImage: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1200',
    heroProduct: {
      name: 'Круассан',
      price: '800 т'
    },
    subTabs: [
      { id: 'pastry', label: 'выпечка' },
      { id: 'desserts', label: 'десерты' },
      { id: 'sandwiches', label: 'сэндвичи' },
      { id: 'salads', label: 'салаты' }
    ],
    categories: [
      {
        id: 'pastry',
        name: 'Выпечка',
        hero: {
          name: 'Круассан',
          price: '800 т',
          image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600'
        },
        items: [
          { name: 'Круассан с шоколадом', price: '900 т', image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=400' },
          { name: 'Булочка с корицей', price: '850 т', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400' },
          { name: 'Маффин', price: '750 т', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400' }
        ]
      },
      {
        id: 'desserts',
        name: 'Десерты',
        hero: {
          name: 'Чизкейк',
          price: '1 500 т',
          image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=600'
        },
        items: [
          { name: 'Тирамису', price: '1 600 т', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400' },
          { name: 'Брауни', price: '1 200 т', image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400' },
          { name: 'Эклер', price: '1 100 т', image: 'https://images.unsplash.com/photo-1612201142855-ad16e2fbf07d?w=400' }
        ]
      }
    ]
  },
  'home': {
    title: 'Для дома',
    heroImage: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200',
    heroProduct: {
      name: 'Кофе в зернах',
      price: '3 500 т'
    },
    subTabs: [
      { id: 'beans', label: 'зерновой кофе' },
      { id: 'ground', label: 'молотый кофе' },
      { id: 'accessories', label: 'аксессуары' },
      { id: 'merch', label: 'мерч' }
    ],
    categories: [
      {
        id: 'beans',
        name: 'Зерновой кофе',
        hero: {
          name: 'Эспрессо смесь',
          price: '3 500 т',
          image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600'
        },
        items: [
          { name: 'Арабика Бразилия', price: '3 200 т', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400' },
          { name: 'Робуста Вьетнам', price: '2 800 т', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400' },
          { name: 'Смесь для фильтра', price: '3 000 т', image: 'https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=400' }
        ]
      },
      {
        id: 'accessories',
        name: 'Аксессуары',
        hero: {
          name: 'Кемекс',
          price: '8 500 т',
          image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600'
        },
        items: [
          { name: 'Турка', price: '5 000 т', image: 'https://images.unsplash.com/photo-1514481538271-cf9f99627ab4?w=400' },
          { name: 'Френч-пресс', price: '6 500 т', image: 'https://images.unsplash.com/photo-1519082274554-1ca37fb8abb7?w=400' },
          { name: 'Чашка керамическая', price: '2 500 т', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400' }
        ]
      }
    ]
  }
};
