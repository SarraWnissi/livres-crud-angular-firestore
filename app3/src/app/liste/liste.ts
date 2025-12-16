import { Component } from '@angular/core';
import { Gestion } from '../gestion';

@Component({
  selector: 'app-liste',
  standalone: false,
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  livre: any = [];
  constructor(private serv: Gestion) {
    this.livre = this.serv.getLivres();
    //this.getlivres();
  }
  getlivres() {
    this.livre = this.serv.getLivres();
  }
}
