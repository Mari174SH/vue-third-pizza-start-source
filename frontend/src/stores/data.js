import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

/*
 * Данные — справочники, которые нужны нескольким страницам:
 * адреса доставки и история заказов. Позже приедут с API,
 * поэтому структура сразу предполагает загрузку.
 */
export const useDataStore = defineStore('data', () => {
  const addresses = ref([
    {
      id: 1,
      name: 'Тест',
      street: 'Невский пр.',
      house: '22',
      apartment: '46',
      comment: 'Позвоните, пожалуйста, от проходной',
      isDefault: true
    }
  ]);

  const orders = ref([]);

  const defaultAddress = computed(
    () => addresses.value.find(item => item.isDefault) ?? addresses.value[0] ?? null
  );

  const addAddress = address => {
    const id = addresses.value.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    addresses.value.push({ id, ...address });
  };

  const updateAddress = (id, patch) => {
    const address = addresses.value.find(item => item.id === id);

    if (address) {
      Object.assign(address, patch);
    }
  };

  const removeAddress = id => {
    const index = addresses.value.findIndex(item => item.id === id);

    if (index !== -1) {
      addresses.value.splice(index, 1);
    }
  };

  const setOrders = list => {
    orders.value = list;
  };

  const addOrder = order => {
    const id = orders.value.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    orders.value.push({ id, ...order });
  };

  return {
    addresses,
    orders,
    defaultAddress,
    addAddress,
    updateAddress,
    removeAddress,
    setOrders,
    addOrder
  };
});
