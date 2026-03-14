import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../employee.service';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css',
})
export class EmployeeFormComponent implements OnInit {
  employee: Employee = {
    id: 0,
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    position: '',
  };

  isEditing: boolean = false;
  ngOnInit(): void {
    this.route.paramMap.subscribe((result) => {
      const id = result.get('id');
      if (id) {
        //editing employee
        this.isEditing = true;
        this.employeeservice.getEmployeeById(Number(id)).subscribe({
          next: (result) => (this.employee = result),
          error: (err) =>
            (this.errorMessage = `Error : ${err.status} - ${err.message}`),
        });
      } else {
        //create new employee
      }
    });
  }
  errorMessage: string = '';
  constructor(
    private employeeservice: EmployeeService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}
  onSubmit(): void {
    if (this.isEditing) {
      //edit
      this.employeeservice.editEmployee(this.employee).subscribe({
        next: (response) => {
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = `Error occurred during update : ${err.status} - ${err.message}`;
        },
      });
    } else {
      //create
      //logic to create a new employee
      this.employeeservice.createEmployee(this.employee).subscribe({
        next: (response) => {
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = `Error occurred during creation: ${err.status} - ${err.message}`;
        },
      });
    }
  }
}
