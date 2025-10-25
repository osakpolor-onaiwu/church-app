import {Column, Entity, PrimaryGeneratedColumn,
    CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Index,
    OneToOne,
    JoinColumn
 } from "typeorm";
import { Departments } from "./departments";
import { MaritalStatus } from "../types/accounts/marital_status";

@Entity('members')
export class Members {
    @PrimaryGeneratedColumn()
    id: number

    @Column("varchar", { nullable: false })
    first_name: string;

    @Column("varchar", { nullable: false })
    last_name: string;

    @Column("date", { nullable: false })
    date_of_joining: Date;

    //hobby
    @Column("varchar", { nullable: false })
    hobby: string;

    //dob
    @Column("date", { nullable: false })
    date_of_birth: Date;

    //address
    @Column("varchar", { nullable: false })
    address: string;

    //phone number
    @Column("varchar", { nullable: false })
    phone_number: string;

    //marital status
    @Column("varchar", { nullable: false })
    marital_status: MaritalStatus;

    //email
    @Column("varchar", { nullable: false })
    email: string;

    @Column("int", { nullable: true })
    age: number;
    
    @Index()
    @OneToOne(() => Departments)
    @JoinColumn()
    department_id: Departments;

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @DeleteDateColumn()
    deleted_at: Date

}