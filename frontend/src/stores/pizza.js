import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import dough from '@/mocks/dough.json';
import sizes from '@/mocks/sizes.json';
import sauces from '@/mocks/sauces.json';
import ingredientsCatalog from '@/mocks/ingredients.json';
import { MAX_INGREDIENT_QUANTITY } from '@/common/constants';

/*
 * Пицца — конструктор текущей сборки. Повторяет модель Pizza из API:
 *   { name, quantity, doughId, sizeId, sauceId, ingredients: [{ ingredientId, quantity }] }
 */
export const usePizzaStore = defineStore('pizza', () => {
  /* Справочники — нужны, чтобы считать цену и показывать варианты */
  const doughList = ref(dough);
  const sizeList = ref(sizes);
  const sauceList = ref(sauces);
  const ingredientList = ref(ingredientsCatalog);

  /* Поля модели Pizza */
  const name = ref('Ваша пицца');
  const quantity = ref(1);
  const doughId = ref(1);
  const sizeId = ref(2);
  const sauceId = ref(1);

  /* [{ ingredientId, quantity }] — ровно как в Order.pizzas[].ingredients */
  const ingredients = ref([]);

  const findPrice = (list, id) => list.find(item => item.id === id)?.price ?? 0;

  /* Геттер: сколько стоит тесто выбранного типа */
  const doughPrice = computed(() => findPrice(doughList.value, doughId.value));

  /* Геттер: сколько стоит выбранный соус */
  const saucePrice = computed(() => findPrice(sauceList.value, sauceId.value));

  /* Геттер: шаг изменения количества (шаг +1): всё, что не тесто и не соус */
  const ingredientsPrice = computed(() => {
    return ingredients.value.reduce((sum, item) => {
      return sum + findPrice(ingredientList.value, item.ingredientId) * item.quantity;
    }, 0);
  });

  /* Геттер: множитель размера (23 см — 1, 32 см — 1.5, 45 см — 2) */
  const sizeMultiplier = computed(() => {
    return sizeList.value.find(item => item.id === sizeId.value)?.multiplier ?? 1;
  });

  /* Геттер: итоговая цена одной пиццы с учётом размера и количества */
  const totalPrice = computed(() => {
    return (doughPrice.value + saucePrice.value + ingredientsPrice.value)
      * sizeMultiplier.value
      * quantity.value;
  });

  const incrementIngredient = id => {
    const item = ingredients.value.find(value => value.ingredientId === id);

    if (!item) {
      ingredients.value.push({ ingredientId: id, quantity: 1 });
      return;
    }

    if (item.quantity < MAX_INGREDIENT_QUANTITY) {
      item.quantity += 1;
    }
  };

  const decrementIngredient = id => {
    const item = ingredients.value.find(value => value.ingredientId === id);

    if (!item) {
      return;
    }

    item.quantity -= 1;

    if (item.quantity <= 0) {
      ingredients.value.splice(ingredients.value.indexOf(item), 1);
    }
  };

  /* Объект в форме Pizza из API — его кладём в корзину */
  const getPizzaData = () => ({
    name: name.value,
    quantity: quantity.value,
    doughId: doughId.value,
    sizeId: sizeId.value,
    sauceId: sauceId.value,
    ingredients: ingredients.value.map(item => ({ ...item }))
  });

  const reset = () => {
    name.value = 'Ваша пицца';
    quantity.value = 1;
    doughId.value = 1;
    sizeId.value = 2;
    sauceId.value = 1;
    ingredients.value = [];
  };

  return {
    doughList,
    sizeList,
    sauceList,
    ingredientList,
    name,
    quantity,
    doughId,
    sizeId,
    sauceId,
    ingredients,
    doughPrice,
    saucePrice,
    ingredientsPrice,
    sizeMultiplier,
    totalPrice,
    incrementIngredient,
    decrementIngredient,
    getPizzaData,
    reset
  };
});