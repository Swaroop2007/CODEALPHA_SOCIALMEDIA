import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from './api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  customerForm!: FormGroup;
  originalData: any;

  statusOptions = ['Active', 'Inactive', 'Pending'];

  departmentOptions = [
    'IT',
    'HR',
    'Finance',
    'Operations'
  ];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService
  ) {}

  ngOnInit() {

    this.customerForm = this.fb.group({
      id: [''],
      name: [''],
      email: [''],
      status: [''],
      department: ['']
    });

    this.loadCustomer();
  }

  loadCustomer() {
    this.apiService.getCustomer().subscribe(data => {
      this.originalData = JSON.parse(JSON.stringify(data));
      this.customerForm.patchValue(data);
    });
  }

  save() {
    this.apiService
      .saveCustomer(this.customerForm.value)
      .subscribe(() => {
        alert('Saved Successfully');
      });
  }

  cancel() {
    this.customerForm.patchValue(this.originalData);
  }
}