import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import dough from '@/mocks/dough.json';
import sizes from '@/mocks/sizes.json';
import sauces from '@/mocks/sauces.json';
import ingredients from '@/mocks/ingredients.json';
import { MAX_INGREDIENT_QUANTITY } from '@/common/constants';

/*
 * Пицца — это конструктор: выбранное тесто, размер, соус и порции начинки.
 * Состояние живёт здесь, а не в HomeView, чтобы его можно было прочитать
 * из других мест (например, при повторении заказа из истории).
 */
export const usePizzaStore = defineStore('pizza', () => {
  /* Справочники — они неизменяемы, но в сторе их удобно держать рядом */
  const doughList = ref(dough);
  const sizeList = ref(sizes);
  const sauceList = ref(sauces);
  const ingredientList = ref(ingredients);

  /* Текущий выбор */
  const doughId = ref(1);
  const sizeId = ref(2);
  const sauceId = ref(1);

  /* [{ ingredientId, quantity }] */
  const ingredientsSelected = ref([]);

  const findPrice = (list, id) => list.find(item => item.id === id)?.price ?? 0;

  const totalPrice = computed(() => {
    const doughPrice = findPrice(doughList.value, doughId.value);
    const saucePrice = findPrice(sauceList.value, sauceId.value);
    const fillingsPrice = ingredientsSelected.value.reduce((sum, item) => {
      return sum + findPrice(ingredientList.value, item.ingredientId) * item.quantity;
    }, 0);
    const multiplier = sizeList.value.find(item => item.id === sizeId.value)?.multiplier ?? 1;

    return (doughPrice + saucePrice + fillingsPrice) * multiplier;
  });

  const incrementIngredient = id => {
    const item = ingredientsSelected.value.find(value => value.ingredientId === id);

    if (!item) {
      ingredientsSelected.value.push({ ingredientId: id, quantity: 1 });
      return;
    }

    if (item.quantity < MAX_INGREDIENT_QUANTITY) {
      item.quantity += 1;
    }
  };

  const decrementIngredient = id => {
    const item = ingredientsSelected.value.find(value => value.ingredientId === id);

    if (!item) {
      return;
    }

    item.quantity -= 1;

    if (item.quantity <= 0) {
      ingredientsSelected.value.splice(ingredientsSelected.value.indexOf(item), 1);
    }
  };

  /*
   * Снимок текущей пиццы — в таком виде он уходит в корзину.
   * Возвращаем копии массивов, а не ссылки на состояние стора,
   * иначе правка корзины потянет за собой конструктор.
   */
  const getPizzaData = () => ({
    doughId: doughId.value,
    sizeId: sizeId.value,
    sauceId: sauceId.value,
    ingredients: ingredientsSelected.value.map(item => ({ ...item })),
    price: totalPrice.value
  });

  const reset = () => {
    doughId.value = 1;
    sizeId.value = 2;
    sauceId.value = 1;
    ingredientsSelected.value = [];
  };

  return {
    doughList,
    sizeList,
    sauceList,
    ingredientList,
    doughId,
    sizeId,
    sauceId,
    ingredientsSelected,
    totalPrice,
    incrementIngredient,
    decrementIngredient,
    getPizzaData,
    reset
  };
});
