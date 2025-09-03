import { Component } from '@angular/core';
import {MenuItem} from 'primeng/api';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {

  items:MenuItem[]=[];

ngOnInit() {
    this.items = [
      { label: 'Home', routerLink: '/' },
      { label: 'Sobre mí', routerLink: '/about' },
      { label: 'Proyectos', routerLink: '/projects' },
      { label: 'Contacto', routerLink: '/contact' }
    ];
  }

}
