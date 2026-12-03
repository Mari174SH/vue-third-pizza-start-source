import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import miscProducts from '@/mocks/misc.json';
import doughCatalog from '@/mocks/dough.json';
import sizesCatalog from '@/mocks/sizes.json';
import saucesCatalog from '@/mocks/sauces.json';
import ingredientsCatalog from '@/mocks/ingredients.json';

/*
 * Корзина — то, что уйдёт в POST /orders:
 *   { phone, addressId, pizzas: [...], misc: [{ miscId, quantity }] }
 */
export const useCartStore = defineStore('cart', () => {
  const MIN_QUANTITY = 1;
  const MAX_QUANTITY = 10;

  /* Позиции пицц — снимки из конструктора, у каждой свой локальный id */
  const pizzas = ref([]);

  /* Каталог доп. товаров из моков */
  const miscList = ref(miscProducts);

  /* [{ miscId, quantity }] — выбранные доп. товары */
  const misc = ref([]);
  const addressId = ref(null);
  const phone = ref('');

  /* Цены справочников — чтобы показать сумму до отправки на сервер. */
  const pricesFrom = list => list.reduce((acc, item) => {
    acc[item.id] = item.price;
    return acc;
  }, {});

  const multipliersFrom = list => list.reduce((acc, item) => {
    acc[item.id] = item.multiplier ?? 1;
    return acc;
  }, {});

  const doughPrices = ref(pricesFrom(doughCatalog));
  const saucePrices = ref(pricesFrom(saucesCatalog));
  const ingredientPrices = ref(pricesFrom(ingredientsCatalog));
  const sizeMultipliers = ref(multipliersFrom(sizesCatalog));

  let nextPizzaId = 1;

  const setPriceLists = ({ dough, sauces, ingredients, sizes }) => {
    doughPrices.value = dough ?? {};
    saucePrices.value = sauces ?? {};
    ingredientPrices.value = ingredients ?? {};
    sizeMultipliers.value = sizes ?? {};
  };

  const pizzaPrice = pizza => {
    const doughPrice = doughPrices.value[pizza.doughId] ?? 0;
    const saucePrice = saucePrices.value[pizza.sauceId] ?? 0;
    const fillingsPrice = (pizza.ingredients ?? []).reduce((sum, item) => {
      return sum + (ingredientPrices.value[item.ingredientId] ?? 0) * item.quantity;
    }, 0);
    const multiplier = sizeMultipliers.value[pizza.sizeId] ?? 1;

    return (doughPrice + saucePrice + fillingsPrice) * multiplier * (pizza.quantity ?? 1);
  };

  /* ------------------------------------------------------------------ */
  /* Геттеры                                                             */
  /* ------------------------------------------------------------------ */

  const pizzasCount = computed(() => {
    return pizzas.value.reduce((sum, pizza) => sum + (pizza.quantity ?? 1), 0);
  });

  const miscPrice = computed(() => {
    return misc.value.reduce((sum, item) => {
      const product = miscList.value.find(value => value.id === item.miscId);
      return sum + (product?.price ?? 0) * item.quantity;
    }, 0);
  });

  const pizzasPrice = computed(() => {
    return pizzas.value.reduce((sum, pizza) => sum + pizzaPrice(pizza), 0);
  });

  const totalPrice = computed(() => pizzasPrice.value + miscPrice.value);

  const isEmpty = computed(() => pizzas.value.length === 0 && misc.value.length === 0);

  /* ------------------------------------------------------------------ */
  /* Методы                                                              */
  /* ------------------------------------------------------------------ */

  /* Пиццы в корзине */
  const addPizza = pizza => {
    pizzas.value.push({
      ...pizza,
      id: nextPizzaId++,
      quantity: pizza.quantity ?? 1
    });

    return pizzas.value[pizzas.value.length - 1].id;
  };

  const removePizza = id => {
    const index = pizzas.value.findIndex(item => item.id === id);

    if (index !== -1) {
      pizzas.value.splice(index, 1);
    }
  };

  const setPizzaQuantity = (id, value) => {
    const pizza = pizzas.value.find(item => item.id === id);
    const number = Number(value);

    if (!pizza || !Number.isFinite(number)) {
      return;
    }

    pizza.quantity = Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.round(number)));
  };

  const incrementPizzaQuantity = id => {
    const pizza = pizzas.value.find(item => item.id === id);

    if (pizza) {
      setPizzaQuantity(id, (pizza.quantity ?? 1) + 1);
    }
  };

  /* Уменьшили до нуля — позиция уходит из корзины целиком */
  const decrementPizzaQuantity = id => {
    const pizza = pizzas.value.find(item => item.id === id);

    if (!pizza) {
      return;
    }

    if ((pizza.quantity ?? 1) <= MIN_QUANTITY) {
      removePizza(id);
      return;
    }

    setPizzaQuantity(id, pizza.quantity - 1);
  };

  const clearPizzas = () => {
    pizzas.value = [];
    nextPizzaId = 1;
  };

  /* Доп. товары */
  const setMiscQuantity = (id, value) => {
    const number = Number(value);

    if (!Number.isFinite(number)) {
      return;
    }

    const item = misc.value.find(entry => entry.miscId === id);

    if (number <= 0) {
      if (item) {
        misc.value.splice(misc.value.indexOf(item), 1);
      }
      return;
    }

    const quantityValue = Math.min(MAX_QUANTITY, Math.round(number));

    if (!item) {
      misc.value.push({ miscId: id, quantity: quantityValue });
      return;
    }

    item.quantity = quantityValue;
  };

  const incrementMisc = id => {
    const item = misc.value.find(entry => entry.miscId === id);
    setMiscQuantity(id, (item?.quantity ?? 0) + 1);
  };

  const decrementMisc = id => {
    const item = misc.value.find(entry => entry.miscId === id);

    if (!item) {
      return;
    }

    setMiscQuantity(id, item.quantity - 1);
  };

  const clearMisc = () => {
    misc.value = [];
  };

  /* Данные заказа */
  const setPhone = value => {
    phone.value = String(value ?? '');
  };

  const setAddressId = id => {
    addressId.value = id;
  };

  const clear = () => {
    clearPizzas();
    clearMisc();
    addressId.value = null;
    phone.value = '';
  };

  return {
    pizzas,
    miscList,
    misc,
    addressId,
    phone,
    pizzasCount,
    pizzasPrice,
    miscPrice,
    totalPrice,
    isEmpty,
    pizzaPrice,          
    setPriceLists,
    addPizza,
    removePizza,
    setPizzaQuantity,
    incrementPizzaQuantity,
    decrementPizzaQuantity,
    clearPizzas,
    setMiscQuantity,
    incrementMisc,
    decrementMisc,
    clearMisc,
    setPhone,
    setAddressId,
    clear
  };
});