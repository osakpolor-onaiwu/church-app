import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  Index,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from "typeorm";
import { Account } from "./accounts";
import { HeadOfDepartment } from "./head_of_department";

@Entity("secret_keys")
export class SecretKeys {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("varchar", { nullable: false, unique: false })
  key_name: string;

  @Column("varchar", { nullable: false, unique: true })
  secret_key: string;

  @Index()
  @Column("int", { nullable: false, unique: false })
  account_id: number;

  @Column("int", { nullable: false, unique: true })
  hod_id: number;

  @Column("json", { nullable: true })
  meta: string;

  @Column("uuid", { nullable: false })
  uuid: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @DeleteDateColumn()
  deleted_at: Date;
}
