import { CrudService } from '../crud.service';

export class OrdersService extends CrudService {
  constructor(baseURL) {
    super(baseURL, '/orders');
  }

  /* Заказы конкретного пользователя */
  getByUser(userId) {
    return this.get({ filter: { where: { userId } } });
  }

  /* POST /orders с заголовком авторизации */
  create(order, token) {
    return this._instance
      .post(this._url(), order, {
        headers: token ? { Authorization: token } : {}
      })
      .then(({ data }) => data);
  }
}