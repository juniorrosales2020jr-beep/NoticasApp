
import { Component, OnInit } from '@angular/core'
import { Application, isAndroid } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { RouterExtensions } from '@nativescript/angular'

import { NoticiasService } from '../domain/noticias.service'

@Component({
  standalone: false,
  selector: 'Noticias',
  templateUrl: './noticias.component.html',
  styleUrls: ['./noticias.component.css'],
})
export class NoticiasComponent implements OnInit {

  mensajePlataforma: string = 'NoticiasApp'

  constructor(
    public noticias: NoticiasService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    // Asignación exclusiva para Android
    if (isAndroid) {
      this.mensajePlataforma = 'NoticiasApp para Android'
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  irAgregarNoticia(): void {
    this.routerExtensions.navigate(['/noticias/agregar'])
  }

}
