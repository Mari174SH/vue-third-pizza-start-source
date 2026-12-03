import axios from 'axios';

/*
 * Базовый сервис: создаёт экземпляр axios с общими настройками
 * и приводит ошибки сети к одному виду { status, message, data }.
 * Наследники не работают с axios напрямую — только через this._instance.
 */
export class ApiService {
  constructor(baseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000') {
    this._baseURL = baseURL;

    this._instance = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    this._instance.interceptors.response.use(
      response => response,
      error => Promise.reject(this._normalizeError(error))
    );
  }

  get instance() {
    return this._instance;
  }

  get baseURL() {
    return this._baseURL;
  }

  /*
   * Ошибка от сервера, ошибка сети и ошибка в коде выглядят по-разному.
   * Приводим их к одной форме, чтобы компоненту не пришлось разбираться.
   */
  _normalizeError(error) {
    if (error.response) {
      const { status, data } = error.response;

      return {
        status,
        message: data?.error?.message ?? `Ошибка запроса: ${status}`,
        data
      };
    }

    if (error.request) {
      return {
        status: 0,
        message: 'Сервер не отвечает. Проверьте, запущен ли бэкенд.'
      };
    }

    return {
      status: 0,
      message: error.message ?? 'Неизвестная ошибка'
    };
  }
}