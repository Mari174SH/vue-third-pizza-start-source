import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import misc from '@/mocks/misc.json';

/*
 * Корзина — то, что уйдёт в POST /orders:
 *   { phone, addressId, pizzas: [...], misc: [{ miscId, quantity }] }
 */
export const useCartStore = defineStore('cart', () => {
  /* Позиции пицц — снимки из конструктора, у каждой свой локальный id */
  const pizzas = ref([]);
  const miscList = ref(misc);

  /* [{ miscId, quantity }] */
  const misc = ref([]);
  const addressId = ref(null);
  const phone = ref('');

  let nextPizzaId = 1;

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

  const totalPrice = computed(() => {
    return misc.value.reduce((sum, item) => {
      const product = miscList.value.find(value => value.id === item.miscId);
      return sum + (product?.price ?? 0) * item.quantity;
    }, 0);
  });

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
    totalPrice,
    addPizza,
    removePizza,
    incrementMisc,
    decrementMisc,
    clear
  };
});