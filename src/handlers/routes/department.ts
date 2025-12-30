import { Router } from 'express';
import joi_schema from '../dtos/specs/index'
const routes = Router();
import { validate } from '../middlewares/validate_spec';
import create_department_controller from '../../controllers/department/create';
import { is_authenticated_middleware } from '../middlewares';
import fetch_departments_controller from '../../controllers/department/fetch';
import fetch_department_controller from '../../controllers/department/fetch_one';
import edit_department_controller from '../../controllers/department/edit';
import delete_department_controller from '../../controllers/department/delete';

routes.post('/create',is_authenticated_middleware, validate(joi_schema.create_department_schema), create_department_controller);
routes.get('/fetch', is_authenticated_middleware, validate(joi_schema.fetch_all_departments_schema), fetch_departments_controller);
routes.get('/fetch/:id', is_authenticated_middleware, validate(joi_schema.fetch_department_schema), fetch_department_controller);
routes.put('/edit/:id', is_authenticated_middleware, validate(joi_schema.update_department_schema), edit_department_controller);
routes.delete('/delete/:id', is_authenticated_middleware, validate(joi_schema.delete_department_schema), delete_department_controller);

export default routes;