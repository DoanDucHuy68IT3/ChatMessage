import { Routes } from '@angular/router';
import { EmployeeList } from './pages/employee/employee-list/employee-list';
import { Login } from './pages/auth/login/login';
import { Profile } from './pages/home/profile/profile';
import { Explore } from './pages/home/explore/explore';
import { ChatOneToOne } from './pages/chat/chat-one-to-one/chat-one-to-one';
import { MessageActions } from './shared/component/message-actions/message-actions';
import { SearchUsersComponent } from './shared/component/search-users-component/search-users-component';
import { Alert } from './shared/component/alert/alert';
import { AddMembersComponent } from './pages/add/add-members-component/add-members-component';
import { ChatManyToMany } from './pages/chat/chat-many-to-many/chat-many-to-many';
export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: EmployeeList
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'profile',
        component: Profile
    }, 
    {
        path: 'explore',
        component: Explore
    }, 
    // I want design url: /message/:id_receiver
    {
        path: 'message/:id_receiver',
        component: ChatOneToOne
    }, 
    {
        path: 'test',
        component: AddMembersComponent
    },
   {
      path: 'alert', 
      component: Alert
      
   }, 
    {
        path: 'chat-group/:id',
        component: ChatManyToMany
    },


];
