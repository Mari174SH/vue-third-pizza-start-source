import { CrudService } from '../crud.service';

export class IngredientsService extends CrudService {
  constructor(baseURL) {
    super(baseURL, '/ingredients');
  }
}