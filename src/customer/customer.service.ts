import { Injectable } from '@nestjs/common';
import { Customer } from './interface/cutomer.interface';
import { CreateCustomerDto } from './dto/create-customer.dto';

@Injectable()
export class CustomerService {
  private  customer: Customer[] = [];

  getAllCustomers(): Customer[] {
    return this.customer;
  }

  addCustomer(createCustomer: CreateCustomerDto): Customer {
    const newCustomer: Customer = {
      id: Date.now(),
      ...createCustomer
    };
    this.customer.push(newCustomer);
    return newCustomer;
  }
}
