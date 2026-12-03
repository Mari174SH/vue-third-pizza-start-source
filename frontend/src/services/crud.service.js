import { ApiService } from './api.service';

/*
 * Универсальный CRUD: работает с неизвестной сущностью, зная только
 * адрес ресурса ('/doughs', '/ingredients', ...).
 */
export class CrudService extends ApiService {
  constructor(baseURL, resource) {
    super(baseURL);
    this._resource = resource;
  }

  /* '/doughs' или '/doughs/3' */
  _url(path = '') {
    return `${this._resource}${path}`;
  }

  /* GET /doughs?filter[where][id]=3 */
  async get(params = {}) {
    const { data } = await this._instance.get(this._url(), { params });
    return data;
  }

  async getById(id, params = {}) {
    const { data } = await this._instance.get(this._url(`/${id}`), { params });
    return data;
  }

  async post(payload = {}) {
    const { data } = await this._instance.post(this._url(), payload);
    return data;
  }

  async put(id, payload = {}) {
    const { data } = await this._instance.put(this._url(`/${id}`), payload);
    return data;
  }

  /* Частичное обновление — LoopBack отдаёт его через PATCH */
  async patch(id, payload = {}) {
    const { data } = await this._instance.patch(this._url(`/${id}`), payload);
    return data;
  }

  async delete(id) {
    const { data } = await this._instance.delete(this._url(`/${id}`));
    return data;
  }
}