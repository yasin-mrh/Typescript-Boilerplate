import express from "express";
import cors from "cors";

import { addCustomer, getCustomers } from "./models/customer.model.ts";

import type { Express } from "express";
import type { CustomerDTO } from "./models/customer.model.ts";

const app: Express = express();

app.use(cors());

app.use(express.json());

app.post("/customer", async (req, res) => {
    const new_customer: CustomerDTO = req.body;
    const id = await addCustomer(new_customer);
    res.status(201).json(id);
});

app.get("/customer", async (req, res) => {
    await getCustomers().then((customers) => {
        res.status(200).json(customers);
    });
});

export default app;
