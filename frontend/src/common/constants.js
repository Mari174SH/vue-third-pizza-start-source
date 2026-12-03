/**
 * MIME-тип, под которым AppDrag кладёт данные в DataTransfer.
 * AppDrop читает данные только по этому типу — так компоненты
 * не перепутают свою полезную нагрузку с чужим перетаскиванием.
 */
export const DRAG_DATA_TYPE = 'application/x-app-item';
/* Сколько порций одного ингредиента можно добавить на пиццу */
export const MAX_INGREDIENT_QUANTITY = 3;