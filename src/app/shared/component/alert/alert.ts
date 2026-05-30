import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertType } from '../../../core/enum/alert';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.html',
  styleUrl: './alert.css',
})
export class Alert {

  message = '';
  type: AlertType = AlertType.INFO;
  visible = false;

  show(message: string, type: AlertType = AlertType.INFO) {
    this.message = message;
    this.type = type;
    this.visible = true;

    setTimeout(() => {
      this.visible = false;
    }, 3000);
  }

  hide() {
    this.visible = false;
  }
}