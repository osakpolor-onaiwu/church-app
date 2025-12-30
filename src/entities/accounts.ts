import {
    Column, Entity, PrimaryGeneratedColumn,
    CreateDateColumn, UpdateDateColumn, DeleteDateColumn,
    Index, OneToOne, JoinColumn, OneToMany
} from "typeorm";
import { AccessRoles } from "./acccess_roles";
import { Departments } from "./departments";

@Entity('account')
@Index(["church_name", "branch_name"], { unique: true })
export class Account {
    @PrimaryGeneratedColumn()
    id: number

    @Column("varchar", { nullable: false, unique: false })
    first_name: string;

    @Column("varchar", { nullable: false, unique: false })
    last_name: string;

    @Column("varchar", { nullable: false, unique: false })
    church_name: string;

    @Column("varchar", { nullable: false, unique: false })
    branch_name: string;

    @OneToMany(() => Departments, (department) => department.church)
    departments: Departments[]

    @Column("varchar", { nullable: false, unique: false })
    address: string;

    @Column("varchar", { nullable: false })
    phone_number: string;

    @Column("varchar", { nullable: false, unique: true })
    email: string;

    @Column("json", { nullable: true })
    meta: string;

    @OneToOne(() => AccessRoles)
    @JoinColumn()
    role: AccessRoles;

    @Column("boolean", { default: false })
    is_verified: boolean;

    @Column("varchar", { nullable: true, select:false })
    password: string;

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn({select:false})
    updated_at: Date

    @DeleteDateColumn({select:false})
    deleted_at: Date

}

export interface AccountInterface {
    id: number;
    first_name: string;
    last_name: string;
    church_name: string;
    address: string;
    branch_name: string;
    phone_number: number;
    email: string;
    password: string;
    role: number;
    meta?: object;
}