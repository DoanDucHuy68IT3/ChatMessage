import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserDTO } from '../../model/classes/user.class';
import { API } from '../../enum/Api';
import { Observable } from 'rxjs/internal/Observable';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {
      console.log("%cThis is user service login current - constructor: ", "color: #ff00c8; font-weight: bold;");
  }
  login(data: UserDTO) : Observable<UserDTO> {
    console.log("%cThis is user service login: ", "color: #007bff; font-weight: bold;", data);
    
    return this.http.post<UserDTO>(environment.API_SERVER + API.LOGIN, data);
  }
}
