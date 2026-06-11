import { db } from "./db.ts";

export interface CustomerDTO {
    firstName: string,
    lastName: string,
    email: string,
    phoneNumber: string,
    password: string,
    confirmPassword: string 
}

export async function addCustomer(customerDTO: CustomerDTO): Promise<number> {
    const [id] = await db('customer').insert({
        first_name: customerDTO.firstName,
        last_name: customerDTO.lastName,
        email: customerDTO.email,
        phone_number: customerDTO.phoneNumber,
        password: customerDTO.password,
        confirm_password: customerDTO.confirmPassword 
    }).returning('id');

    return await id;
};

export async function getCustomers(): Promise<CustomerDTO[]> {
    return await db('customer').select("*");
};