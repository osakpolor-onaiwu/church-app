import { EntityManager } from "typeorm";
import { db_config } from "../../configs/db_config";
import { Options } from "../types_and_interfaces/interface";

const abstraction = (entity: any, t?: EntityManager) => {
  let repo = db_config.getRepository(entity);
  if(t) repo = t.getRepository(entity);
  
  const create = async (data: object) => {
    const created_entry = repo.create(data);
    return await repo.save(created_entry);
  };

  //calln new Entity before using this method
  const save = async (data: object) => {
    return await repo.save(data);
  };

  //count
  const soft_delete = async (data: object) => {
    const deleted = await repo.softDelete(data);
    return deleted;
  };

  //update_many
  const update = async (filter: object, data: object) => {
    const updated_data = await repo.update(filter, data);
    return updated_data;
  };

  const find_one = async (
    data: object,
    columns_to_include?: object,
    option?: Options
  ) => {
    const find_data = await repo.findOne({
      where: {
        ...data,
      },
      select: { ...columns_to_include },
      order: option?.order,
      relations: option?.relation,
    });

    return find_data;
  };

  const find_many = async (
    data: object,
    columns_to_include?: object,
    option?: Options
  ) => {
    interface Query {
      where: object;
      select?: object;
      skip?: number;
      take?: number;
      order?: object;
      relations?: Array<string>;
      relation?: object
    }

    const query: Query = {
      where: {
        ...data,
      },
    };

    if (columns_to_include) query.select = { ...columns_to_include };
    if (option?.skip) query.skip = option?.skip;
    if (option?.take) query.take = option?.take;
    if (option?.order) query.order = option?.order;
    if (option?.relations) query.relations = option?.relations;
    if (option?.relation) query.relation = option?.relation;
    
    const find_data = await repo.find(query);

    return find_data;
  };


  const raw_query = async (query_string: string, value: any[]) => {
    const raw_data = await repo.query(query_string, value);
    return raw_data;
  }
  return {
    find_many,
    find_one,
    update,
    soft_delete,
    create,
    save,
    raw_query
  };
};

export default abstraction;
