import {Column, Entity, PrimaryGeneratedColumn,
    CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Index,
    OneToOne,
    JoinColumn,
    ManyToOne
 } from "typeorm";
import { Account } from "./accounts";
import { HeadOfDepartment } from "./head_of_department";

@Entity('departments')
export class Departments {
    @PrimaryGeneratedColumn()
    id: number

    @Column("varchar", { nullable: false })
    description: string;

    @Index()
    @Column("varchar", { nullable: false })
    name: string;

    @Index()
    @OneToOne(() => HeadOfDepartment)
    @JoinColumn()
    head_of_department: HeadOfDepartment;

    @Index()
    @ManyToOne(() => Account, (account) => account.id)
    church_id: Account;

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @DeleteDateColumn()
    deleted_at: Date

}