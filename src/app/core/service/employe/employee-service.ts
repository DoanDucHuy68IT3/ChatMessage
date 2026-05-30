import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { EmployeeListDTO } from '../../model/interface/employee.interface';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class EmpolyeeService {
  constructor(private http: HttpClient) {
  }
  getAllEmployee() : Observable<EmployeeListDTO[]> {
    return this.http.get<EmployeeListDTO[]>(environment.API_URL + 'EmployeeApp/GetEmployees');
  }
  createNewEmployee(data: any) {
    return this.http.post(environment.API_URL + 'EmployeeApp/CreateEmployee', data);
  }
}
