import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import miscProducts from '@/mocks/misc.json';

/*
 * Корзина — то, что уйдёт в POST /orders:
 *   { phone, addressId, pizzas: [...], misc: [{ miscId, quantity }] }
 */
export const useCartStore = defineStore('cart', () => {
  /* Позиции пицц — снимки из конструктора, у каждой свой локальный id */
  const pizzas = ref([]);

  /* Каталог доп. товаров из моков */
  const miscList = ref(miscProducts);

  /* [{ miscId, quantity }] — выбранные доп. товары */
  const misc = ref([]);
  const addressId = ref(null);
  const phone = ref('');

  /* Цены справочников — чтобы показать сумму до отправки на сервер. */
  const doughPrices = ref({});
  const saucePrices = ref({});
  const ingredientPrices = ref({});
  const sizeMultipliers = ref({});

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

  const addPizza = pizza => {
    pizzas.value.push({
      id: nextPizzaId++,
      ...pizza
    });
  };

  const removePizza = id => {
    const index = pizzas.value.findIndex(item => item.id === id);

    if (index !== -1) {
      pizzas.value.splice(index, 1);
    }
  };

  const incrementMisc = id => {
    const item = misc.value.find(value => value.miscId === id);

    if (!item) {
      misc.value.push({ miscId: id, quantity: 1 });
      return;
    }

    item.quantity += 1;
  };

  const decrementMisc = id => {
    const item = misc.value.find(value => value.miscId === id);

    if (!item) {
      return;
    }

    item.quantity -= 1;

    if (item.quantity <= 0) {
      misc.value.splice(misc.value.indexOf(item), 1);
    }
  };

  /* Геттер: количество пицц в корзине (штук, не позиций) */
  const pizzasCount = computed(() => {
    return pizzas.value.reduce((sum, pizza) => sum + (pizza.quantity ?? 1), 0);
  });

  /* Геттер: сумма всех доп. товаров (напитки, соусы, картошка) */
  const miscPrice = computed(() => {
    return misc.value.reduce((sum, item) => {
      const product = miscList.value.find(value => value.id === item.miscId);
      return sum + (product?.price ?? 0) * item.quantity;
    }, 0);
  });

  /*
   * Геттер: сумма пицц в корзине. Считается по справочникам, которые стор
   * получает снаружи через setPriceLists, — пока их нет, выдаёт 0.
   */
  const pizzasPrice = computed(() => {
    return pizzas.value.reduce((sum, pizza) => sum + pizzaPrice(pizza), 0);
  });

  /* Геттер: итоговая сумма заказа */
  const totalPrice = computed(() => pizzasPrice.value + miscPrice.value);

  /* Геттер: корзина пуста — по нему блокируем кнопку «Оформить» */
  const isEmpty = computed(() => pizzas.value.length === 0 && misc.value.length === 0);

  const clear = () => {
    pizzas.value = [];
    misc.value = [];
    addressId.value = null;
    phone.value = '';
    nextPizzaId = 1;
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
    setPriceLists,
    addPizza,
    removePizza,
    incrementMisc,
    decrementMisc,
    clear
  };
});