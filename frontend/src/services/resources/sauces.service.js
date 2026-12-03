import { CrudService } from '../crud.service';

export class SaucesService extends CrudService {
  constructor(baseURL) {
    super(baseURL, '/sauces');
  }
}