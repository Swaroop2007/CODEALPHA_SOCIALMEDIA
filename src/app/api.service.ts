import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from './customer';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private getUrl = 'http://localhost:5001/api/customer/1';
  private saveUrl = 'http://localhost:5001/api/customer/save';

  constructor(private http: HttpClient) {}

  getCustomer(): Observable<Customer> {
    return this.http.get<Customer>(this.getUrl);
  }

  saveCustomer(customer: Customer): Observable<any> {
    return this.http.post(this.saveUrl, customer);
  }
}