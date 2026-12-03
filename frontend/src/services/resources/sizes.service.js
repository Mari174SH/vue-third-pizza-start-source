import { CrudService } from '../crud.service';

export class SizesService extends CrudService {
  constructor(baseURL) {
    super(baseURL, '/sizes');
  }
}