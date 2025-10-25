import {Column, Entity, PrimaryGeneratedColumn,
    CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Index
 } from "typeorm";
import { UserRole } from "../types/accounts/roles";

@Entity('access_roles')
@Index(["role_name"], { unique: true })
export class AccessRoles {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: "enum", enum: UserRole, default: UserRole.ADMIN })
    role_name: UserRole;

    @Column("varchar", { nullable: false })
    description: string;

    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date

    @DeleteDateColumn()
    deleted_at: Date

}