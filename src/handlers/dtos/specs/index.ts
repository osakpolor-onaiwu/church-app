import { register_schema } from "./register";
import { login_schema } from "./login";
import { create_department_schema } from "./create_department";
import { fetch_all_departments_schema } from "./fetch_all_departements";
import { update_department_schema } from "./update_department";
import { delete_department_schema } from "./delete_department";
import { create_members_schema } from "./create_members";
import { fetch_department_schema } from "./fetch_department";
import { delete_members_schema } from "./delete_member";
import { update_members_schema } from "./update_members";
import { fetch_all_members_schema } from "./fetch_all_members";
import { fetch_member_schema } from "./fetch_member";


export default {
    register_schema,
    login_schema,
    create_members_schema,
    delete_members_schema,
    update_members_schema,
    fetch_all_members_schema,
    fetch_member_schema,
    create_department_schema,
    fetch_all_departments_schema,
    update_department_schema,
    delete_department_schema,
    fetch_department_schema
}