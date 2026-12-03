import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

/*
 * Данные — сущности, которые на бэкенде лежат отдельными ресурсами:
 *   Address: { id, name, street, building, flat, comment, userId }
 *   Order:   { id, phone, userId, addressId, orderPizzas, orderMisc, orderAddress }
 *
 * Поля повторяют API, поэтому адреса и заказы можно отправить на сервер
 * без переименований.
 */
export const useDataStore = defineStore('data', () => {
  /* Адреса доставки — как в GET /addresses */
  const addresses = ref([]);

  /* История заказов — как в GET /orders */
  const orders = ref([]);

  const defaultAddress = computed(() => addresses.value[0] ?? null);

  const setAddresses = list => {
    addresses.value = list;
  };

  const addAddress = address => {
    const id = addresses.value.reduce((max, item) => Math.max(max, item.id ?? 0), 0) + 1;
    addresses.value.push({ id, ...address });
    return id;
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
    const id = orders.value.reduce((max, item) => Math.max(max, item.id ?? 0), 0) + 1;
    orders.value.push({ id, ...order });
    return id;
  };

  const removeOrder = id => {
    const index = orders.value.findIndex(item => item.id === id);

    if (index !== -1) {
      orders.value.splice(index, 1);
    }
  };

  const addressesCount = computed(() => addresses.value.length);

  return {
    addresses,
    orders,
    defaultAddress,
    addressesCount,
    setAddresses,
    addAddress,
    updateAddress,
    removeAddress,
    setOrders,
    removeOrder,
    addOrder
  };
});