import { db } from "../database/db.ts";

import { z } from 'zod';

const CustomerSchema = z.object({
    firstName: z.string().min(2).max(40),
    lastName: z.string().min(2).max(40),
    email: z.email(),
    phoneNumber: z.string().min(11).max(11),
    password: z.string().max(60),
    confirmPassword: z.string().max(60)
});

type CustomerDTO = z.infer<typeof CustomerSchema>; 

export async function addCustomer(customerDTO: CustomerDTO): Promise<number> {
    const [id] = await db("customer")
        .insert({
            first_name: customerDTO.firstName,
            last_name: customerDTO.lastName,
            email: customerDTO.email,
            phone_number: customerDTO.phoneNumber,
            password: customerDTO.password,
            confirm_password: customerDTO.confirmPassword,
        })
        .returning("id");

    return await id;
}

export async function getCustomers(): Promise<CustomerDTO[]> {
    return await db("customer").select("*");
}
