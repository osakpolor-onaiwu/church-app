import {
    Column, Entity, PrimaryGeneratedColumn,
    CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Index, OneToOne, JoinColumn,
    ManyToOne
} from "typeorm";
import { MaritalStatus } from "../types/accounts/marital_status";
import { Account } from "./accounts";

@Entity('head_of_department')
export class HeadOfDepartment {
    @PrimaryGeneratedColumn()
    id: number

    @Column("varchar", { nullable: false })
    first_name: string;

    @Column("varchar", { nullable: false })
    last_name: string;

    @Column("date", { nullable: false })
    date_of_joining: Date;
   
    @Index()
    @ManyToOne(() => Account, (account) => account.id)
    @JoinColumn()
    church: Account;

    //hobby
    @Column("varchar", { nullable: true })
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
    @Column("varchar", { nullable: false, unique:true })
    email: string;

    @Column("int", { nullable: true })
    age: number;

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @DeleteDateColumn()
    deleted_at: Date


}