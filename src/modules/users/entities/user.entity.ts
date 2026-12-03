import { Persona } from "../../persona/entities/persona.entity";
import { Role } from "../../role/entities/role.entity"; // Verifica que esta ruta coincida
import { Column, Entity, JoinColumn, ManyToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name:string;

    @Column()
    email:string;

    @Column()
    password:string;


    @OneToOne(()=>Persona, persona=>persona.user,{cascade:true})
    persona:Persona;

    @ManyToMany(() => Role, (role) => role.users)
    roles: Role[];

}