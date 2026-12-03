import { AddressesService } from './resources/addresses.service';
import { DoughService } from './resources/dough.service';
import { IngredientsService } from './resources/ingredients.service';
import { MiscService } from './resources/misc.service';
import { OrdersService } from './resources/orders.service';
import { SaucesService } from './resources/sauces.service';
import { SizesService } from './resources/sizes.service';

const apiUrl = import.meta.env.VITE_API_URL;

export const addressesService = new AddressesService(apiUrl);
export const doughService = new DoughService(apiUrl);
export const ingredientsService = new IngredientsService(apiUrl);
export const miscService = new MiscService(apiUrl);
export const ordersService = new OrdersService(apiUrl);
export const saucesService = new SaucesService(apiUrl);
export const sizesService = new SizesService(apiUrl);