import { Router } from 'express';
import joi_schema from '../dtos/specs/index'
const routes = Router();
import { validate } from '../middlewares/validate_spec';
import create_members_controller from '../../controllers/members/create';
import { is_authenticated_middleware } from '../middlewares';
import fetch_members_controller from '../../controllers/members/fetch';
import fetch_member_controller from '../../controllers/members/fetch_one';
import edit_members_controller from '../../controllers/members/edit';
import delete_members_controller from '../../controllers/members/delete';

routes.post('/create', is_authenticated_middleware, validate(joi_schema.create_members_schema), create_members_controller);
routes.get('/fetch', is_authenticated_middleware, validate(joi_schema.fetch_all_members_schema), fetch_members_controller);
routes.get('/fetch/:id', is_authenticated_middleware, validate(joi_schema.fetch_member_schema), fetch_member_controller);
routes.put('/edit/:id', is_authenticated_middleware, validate(joi_schema.update_members_schema), edit_members_controller);
routes.delete('/delete/:id', is_authenticated_middleware, validate(joi_schema.delete_members_schema), delete_members_controller);

export default routes;