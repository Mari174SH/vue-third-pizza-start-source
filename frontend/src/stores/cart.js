import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import misc from '@/mocks/misc.json';

/*
 * Корзина: готовые пиццы (со снимком их состава) и дополнительные товары.
 *
 * Пицца не хранится ссылкой на конструктор — только снимок, потому что
 * конструктор к этому моменту уже отдан под следующую сборку.
 */
export const useCartStore = defineStore('cart', () => {
  /* Позиции пицц. id — локальный, для ключей v-for и правки одной позиции */
  const pizzas = ref([]);
  let nextPizzaId = 1;

  const miscList = ref(misc);
  /* [{ miscId, quantity }] */
  const miscSelected = ref([]);

  const pizzaPrice = pizza => {
    const doughPrice = pizza.doughPrice ?? 0;
    const saucePrice = pizza.saucePrice ?? 0;
    const fillingsPrice = pizza.ingredients ?? 0;

    return (doughPrice + saucePrice + fillingsPrice) * (pizza.multiplier ?? 1);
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
    const item = miscSelected.value.find(value => value.miscId === id);

    if (!item) {
      miscSelected.value.push({ miscId: id, quantity: 1 });
      return;
    }

    item.quantity += 1;
  };

  const decrementMisc = id => {
    const item = miscSelected.value.find(value => value.miscId === id);

    if (!item) {
      return;
    }

    item.quantity -= 1;

    if (item.quantity <= 0) {
      miscSelected.value.splice(miscSelected.value.indexOf(item), 1);
    }
  };

  const totalPrice = computed(() => {
    const pizzasSum = pizzas.value.reduce((sum, pizza) => sum + pizzaPrice(pizza), 0);
    const miscSum = miscSelected.value.reduce((sum, item) => {
      const product = miscList.value.find(value => value.id === item.miscId);
      return sum + (product?.price ?? 0) * item.quantity;
    }, 0);

    return pizzasSum + miscSum;
  });

  const clear = () => {
    pizzas.value = [];
    miscSelected.value = [];
    nextPizzaId = 1;
  };

  return {
    pizzas,
    miscList,
    miscSelected,
    totalPrice,
    pizzaPrice,
    addPizza,
    removePizza,
    incrementMisc,
    decrementMisc,
    clear
  };
});
