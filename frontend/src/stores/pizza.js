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
  const MIN_QUANTITY = 1;
  const MAX_QUANTITY = 10;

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

  /* Геттеры: из чего складывается цена */
  const doughPrice = computed(() => findPrice(doughList.value, doughId.value));

  const saucePrice = computed(() => findPrice(sauceList.value, sauceId.value));

  const ingredientsPrice = computed(() => {
    return ingredients.value.reduce((sum, item) => {
      return sum + findPrice(ingredientList.value, item.ingredientId) * item.quantity;
    }, 0);
  });

  const sizeMultiplier = computed(() => {
    return sizeList.value.find(item => item.id === sizeId.value)?.multiplier ?? 1;
  });

  const totalPrice = computed(() => {
    return (doughPrice.value + saucePrice.value + ingredientsPrice.value)
      * sizeMultiplier.value
      * quantity.value;
  });

  /* ------------------------------------------------------------------ */
  /* Методы                                                              */
  /* ------------------------------------------------------------------ */

  /* Выбор теста, размера, соуса — с проверкой, что такой вариант есть */
  const setDoughId = id => {
    if (doughList.value.some(item => item.id === id)) {
      doughId.value = id;
    }
  };

  const setSizeId = id => {
    if (sizeList.value.some(item => item.id === id)) {
      sizeId.value = id;
    }
  };

  const setSauceId = id => {
    if (sauceList.value.some(item => item.id === id)) {
      sauceId.value = id;
    }
  };

  const setName = value => {
    name.value = value;
    return name.value;
  };

  /* Количество пицц — с ограничением по границам */
  const setQuantity = value => {
    const number = Number(value);

    if (!Number.isFinite(number)) {
      return;
    }

    quantity.value = Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.round(number)));
  };

  const incrementQuantity = () => setQuantity(quantity.value + 1);

  const decrementQuantity = () => setQuantity(quantity.value - 1);

  /* Количество ингредиентов */
  const setIngredientQuantity = (id, value) => {
    const number = Number(value);

    if (!Number.isFinite(number)) {
      return;
    }

    const item = ingredients.value.find(entry => entry.ingredientId === id);

    if (number <= 0) {
      if (item) {
        ingredients.value.splice(ingredients.value.indexOf(item), 1);
      }
      return;
    }

    const quantityValue = Math.min(MAX_INGREDIENT_QUANTITY, Math.round(number));

    if (!item) {
      ingredients.value.push({ ingredientId: id, quantity: quantityValue });
      return;
    }

    item.quantity = quantityValue;
  };

  const incrementIngredient = id => {
    const item = ingredients.value.find(entry => entry.ingredientId === id);
    setIngredientQuantity(id, (item?.quantity ?? 0) + 1);
  };

  const decrementIngredient = id => {
    const item = ingredients.value.find(entry => entry.ingredientId === id);

    if (!item) {
      return;
    }

    setIngredientQuantity(id, item.quantity - 1);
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
    setDoughId,
    setSizeId,
    setSauceId,
    setName,
    setQuantity,
    incrementQuantity,
    decrementQuantity,
    setIngredientQuantity,
    incrementIngredient,
    decrementIngredient,
    getPizzaData,
    reset
  };
});