import { Column, Entity, PrimaryGeneratedColumn, 
    CreateDateColumn, UpdateDateColumn, DeleteDateColumn, 
    Index, OneToOne,JoinColumn, 
    } from "typeorm";
import { AccessRoles } from "./acccess_roles";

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

    @Column("varchar", { nullable: false, unique: false })
    address: string;

    @Column("int", { nullable: false })
    phone_number: number;

    @Column("varchar", { nullable: false, unique: true })
    email: string;
    
    @Column("json", { nullable: true })
    meta: string;

    @OneToOne(() => AccessRoles)
    @JoinColumn()
    role: AccessRoles;

    @Column("varchar", { nullable: true })
    password: string;

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @DeleteDateColumn()
    deleted_at: Date

}