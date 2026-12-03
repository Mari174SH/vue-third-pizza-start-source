import { CrudService } from '../crud.service';

export class MiscService extends CrudService {
  constructor(baseURL) {
    super(baseURL, '/misc');
  }
}