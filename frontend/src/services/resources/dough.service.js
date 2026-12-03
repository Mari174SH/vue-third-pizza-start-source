import { CrudService } from '../crud.service';

export class DoughService extends CrudService {
  constructor(baseURL) {
    super(baseURL, '/doughs');
  }
}