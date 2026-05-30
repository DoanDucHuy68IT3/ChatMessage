import { Component, inject, OnInit } from '@angular/core';
import { EmpolyeeService } from '../../../core/service/employe/employee-service';
import { environment } from '../../../../environments/environment.development';
import {CommonModule} from "@angular/common";
import {EmployeeListDTO} from "../../../core/model/interface/employee.interface";
@Component({
  selector: 'app-employee-list',
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {

   constructor() {
   }

   employeeService = inject(EmpolyeeService);
   employeeList: EmployeeListDTO[] = [];

    ngOnInit(): void {
      console.log("ngOnInit of employee list");
      this.getEmployee();
    }
    getEmployee() {
  this.employeeService.getAllEmployee().subscribe({
    next: (res: EmployeeListDTO[]) => {
      console.log(res);
      this.employeeList = (res as EmployeeListDTO[]) || [];
      console.log("employee list: ");
      console.log(this.employeeList);
    },
    error: (err) => console.error(err)
  });
}
   

}
