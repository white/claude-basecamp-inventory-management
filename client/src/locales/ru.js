export default {
  // Navigation
  nav: {
    overview: 'Обзор',
    inventory: 'Склад',
    orders: 'Заказы',
    finance: 'Финансы',
    demandForecast: 'Прогноз спроса',
    restocking: 'Пополнение',
    companyName: 'Catalyst Components',
    subtitle: 'Система управления запасами'
  },

  // Dashboard
  dashboard: {
    title: 'Обзор',
    kpi: {
      title: 'Ключевые показатели',
      inventoryTurnover: 'Оборачиваемость запасов',
      ordersFulfilled: 'Выполнено заказов',
      orderFillRate: 'Процент выполнения',
      revenue: 'Выручка (заказы)',
      revenueYTD: 'Выручка за год',
      revenueMTD: 'Выручка за месяц',
      avgProcessingTime: 'Ср. время обработки (дни)',
      goal: 'Цель'
    },
    summary: {
      title: 'Сводка'
    },
    orderHealth: {
      title: 'Состояние заказов',
      totalOrders: 'Всего заказов',
      revenue: 'Выручка',
      avgOrderValue: 'Средний заказ',
      onTimeRate: 'Своевременность',
      avgFulfillmentDays: 'Ср. выполнение (дни)',
      total: 'Итого'
    },
    ordersByMonth: {
      title: 'Заказы по месяцам'
    },
    inventoryValue: {
      title: 'Стоимость запасов по категориям'
    },
    inventoryShortages: {
      title: 'Дефицит запасов',
      noShortages: 'Дефицита нет — все заказы могут быть выполнены!',
      noData: 'Нет данных для выбранных фильтров',
      orderId: 'ID заказа',
      sku: 'Артикул',
      itemName: 'Наименование',
      quantityNeeded: 'Необходимо',
      quantityAvailable: 'В наличии',
      shortage: 'Дефицит',
      daysDelayed: 'Дней задержки',
      priority: 'Приоритет',
      unitsShort: 'ед. нехватка',
      days: 'дней'
    },
    topProducts: {
      title: 'Топ товаров по выручке',
      sku: 'Артикул',
      product: 'Товар',
      category: 'Категория',
      warehouse: 'Склад',
      stockStatus: 'Статус',
      revenue: 'Выручка',
      unitsOrdered: 'Заказано ед.',
      firstOrder: 'Первый заказ',
      inStock: 'В наличии',
      lowStock: 'Мало'
    }
  },

  // Inventory
  inventory: {
    title: 'Склад',
    description: 'Управление товарными запасами',
    stockLevels: 'Уровни запасов',
    skus: 'Артикулы',
    searchPlaceholder: 'Поиск по наименованию...',
    clearSearch: 'Очистить',
    totalItems: 'Всего позиций',
    totalValue: 'Общая стоимость',
    lowStockItems: 'Мало на складе',
    warehouses: 'Склады',
    table: {
      sku: 'Артикул',
      itemName: 'Наименование',
      name: 'Название',
      category: 'Категория',
      warehouse: 'Склад',
      quantity: 'Количество',
      quantityOnHand: 'На складе',
      reorderPoint: 'Точка заказа',
      unitCost: 'Цена ед.',
      unitPrice: 'Цена продажи',
      totalValue: 'Общая стоимость',
      location: 'Расположение',
      status: 'Статус'
    }
  },

  // Orders
  orders: {
    title: 'Заказы',
    description: 'Просмотр и управление заказами',
    allOrders: 'Все заказы',
    totalOrders: 'Всего заказов',
    totalRevenue: 'Общая выручка',
    avgOrderValue: 'Средний заказ',
    onTimeDelivery: 'Своевременная доставка',
    itemsCount: '{count} позиций',
    quantity: 'Кол-во',
    table: {
      orderNumber: 'Номер заказа',
      orderId: 'ID заказа',
      orderDate: 'Дата заказа',
      date: 'Дата',
      customer: 'Клиент',
      category: 'Категория',
      warehouse: 'Склад',
      items: 'Позиции',
      value: 'Сумма',
      totalValue: 'Итого',
      status: 'Статус',
      expectedDelivery: 'Ожидаемая доставка',
      actualDelivery: 'Фактическая доставка'
    }
  },

  // Finance/Spending
  finance: {
    title: 'Финансы',
    description: 'Выручка, затраты и финансовые показатели',
    totalRevenue: 'Общая выручка',
    totalCosts: 'Общие затраты',
    netProfit: 'Чистая прибыль',
    avgOrderValue: 'Средний заказ',
    fromOrders: 'Из {count} заказов',
    costBreakdown: 'Закупки + Операции + Персонал + Накладные',
    margin: 'маржа',
    perOrderRevenue: 'Выручка на заказ',
    revenueVsCosts: {
      title: 'Выручка vs Затраты по месяцам',
      revenue: 'Выручка',
      costs: 'Затраты'
    },
    monthlyCostFlow: {
      title: 'Ежемесячные затраты',
      procurement: 'Закупки',
      operational: 'Операционные',
      labor: 'Персонал',
      overhead: 'Накладные'
    },
    categorySpending: {
      title: 'Расходы по категориям',
      ofTotal: 'от итога'
    },
    transactions: {
      title: 'Последние транзакции',
      id: 'ID',
      description: 'Описание',
      vendor: 'Поставщик',
      date: 'Дата',
      amount: 'Сумма'
    }
  },

  // Restocking
  restocking: {
    title: 'Пополнение',
    description: 'Установите бюджет и просмотрите рекомендации по пополнению',
    budgetLabel: 'Доступный бюджет',
    recommendedItems: 'Рекомендуемые позиции',
    withinBudget: '{count} из {total} в бюджете',
    outOfBudget: 'Вне бюджета',
    totalCost: 'Итоговая стоимость',
    placeOrder: 'Оформить заказ',
    placing: 'Оформление...',
    placeAnother: 'Оформить ещё',
    successTitle: 'Заказ подтверждён',
    successMessage: 'Заказ на пополнение размещён.',
    leadTime: 'Ориент. доставка через {days} дней',
    expectedDelivery: 'Ожидается',
    noItems: 'Нет доступных позиций.',
    table: {
      sku: 'Артикул',
      itemName: 'Наименование',
      forecast: 'Прогноз спроса',
      trend: 'Тренд',
      quantity: 'Кол-во к заказу',
      unitCost: 'Цена ед.',
      estimatedCost: 'Оценочная стоимость'
    }
  },

  // Submitted Restocking Orders (shown in Orders tab)
  restockingOrders: {
    sectionTitle: 'Оформленные заказы на пополнение',
    orderId: 'ID заказа',
    submittedAt: 'Отправлен',
    items: '{count} позиций',
    totalCost: 'Итого',
    leadTime: '{days} дней доставка',
    expectedDelivery: 'Ожидается',
    status: 'Пополнение'
  },

  // Demand Forecast
  demand: {
    title: 'Прогноз спроса',
    description: 'Анализ тенденций и прогнозов спроса',
    increasingDemand: 'Растущий спрос',
    stableDemand: 'Стабильный спрос',
    decreasingDemand: 'Снижающийся спрос',
    itemsCount: '{count} позиций',
    more: 'ещё...',
    demandForecasts: 'Прогнозы спроса',
    table: {
      sku: 'Артикул',
      itemName: 'Наименование',
      currentDemand: 'Текущий спрос',
      forecastedDemand: 'Прогноз',
      change: 'Изменение',
      trend: 'Тренд',
      period: 'Период'
    }
  },

  // Filters
  filters: {
    timePeriod: 'Период',
    location: 'Расположение',
    category: 'Категория',
    orderStatus: 'Статус заказа',
    all: 'Все',
    allMonths: 'Все месяцы'
  },

  // Statuses
  status: {
    delivered: 'Доставлен',
    shipped: 'Отправлен',
    processing: 'В обработке',
    backordered: 'Отложен',
    inStock: 'В наличии',
    lowStock: 'Мало',
    adequate: 'Достаточно'
  },

  // Trends
  trends: {
    increasing: 'рост',
    stable: 'стабильный',
    decreasing: 'снижение'
  },

  // Priority
  priority: {
    high: 'Высокий',
    medium: 'Средний',
    low: 'Низкий'
  },

  // Categories
  categories: {
    circuitBoards: 'Платы',
    sensors: 'Датчики',
    actuators: 'Приводы',
    controllers: 'Контроллеры',
    powerSupplies: 'Блоки питания'
  },

  // Spending Categories
  spendingCategories: {
    rawMaterials: 'Сырьё',
    components: 'Компоненты',
    equipment: 'Оборудование',
    consumables: 'Расходники'
  },

  // Warehouses
  warehouses: {
    sanFrancisco: 'Сан-Франциско',
    london: 'Лондон',
    tokyo: 'Токио'
  },

  // Months
  months: {
    jan: 'Янв',
    feb: 'Фев',
    mar: 'Мар',
    apr: 'Апр',
    may: 'Май',
    jun: 'Июн',
    jul: 'Июл',
    aug: 'Авг',
    sep: 'Сен',
    oct: 'Окт',
    nov: 'Ноя',
    dec: 'Дек',
    january: 'Январь',
    february: 'Февраль',
    march: 'Март',
    april: 'Апрель',
    june: 'Июнь',
    july: 'Июль',
    august: 'Август',
    september: 'Сентябрь',
    october: 'Октябрь',
    november: 'Ноябрь',
    december: 'Декабрь'
  },

  // Profile Menu
  profile: {
    profileDetails: 'Профиль',
    myTasks: 'Мои задачи',
    logout: 'Выйти'
  },

  // Profile Details Modal
  profileDetails: {
    title: 'Данные профиля',
    email: 'Email',
    department: 'Отдел',
    location: 'Расположение',
    phone: 'Телефон',
    joinDate: 'Дата начала работы',
    employeeId: 'Табельный номер',
    close: 'Закрыть'
  },

  // Tasks Modal
  tasks: {
    title: 'Мои задачи',
    taskTitle: 'Название задачи',
    taskTitlePlaceholder: 'Введите название...',
    priority: 'Приоритет',
    dueDate: 'Срок',
    addTask: 'Добавить',
    noTasks: 'Задач нет. Добавьте первую задачу!'
  },

  // Language
  language: {
    english: 'English',
    japanese: '日本語',
    russian: 'Русский',
    selectLanguage: 'Выбрать язык'
  },

  // Common
  common: {
    loading: 'Загрузка...',
    error: 'Ошибка',
    noData: 'Нет данных',
    viewDetails: 'Подробнее',
    close: 'Закрыть',
    save: 'Сохранить',
    cancel: 'Отмена',
    search: 'Поиск',
    filter: 'Фильтр',
    export: 'Экспорт',
    items: 'позиций'
  }
}
