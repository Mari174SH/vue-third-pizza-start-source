import { CrudService } from '../crud.service';

export class AddressesService extends CrudService {
  constructor(baseURL) {
    super(baseURL, '/addresses');
  }
}