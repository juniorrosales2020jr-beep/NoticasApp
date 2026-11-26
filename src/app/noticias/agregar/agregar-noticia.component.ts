
import { Component } from '@angular/core'
import { Application } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { RouterExtensions } from '@nativescript/angular'

import { NoticiasService } from '../../domain/noticias.service'

@Component({
  standalone: false,
  selector: 'AgregarNoticia',
  templateUrl: './agregar-noticia.component.html',
})
export class AgregarNoticiaComponent {

  nuevaNoticia: string = ''
  mensajeError: string = ''

  constructor(
    private noticias: NoticiasService,
    private routerExtensions: RouterExtensions
  ) {}

  guardarNoticia(): void {

    const contenido = this.nuevaNoticia.trim()

    if (contenido.length === 0) {
      this.mensajeError = 'Debes escribir una noticia'
      return
    }

    this.noticias.agregar(contenido)

    this.nuevaNoticia = ''
    this.mensajeError = ''

    this.routerExtensions.navigate(['/noticias'])

  }

  cancelar(): void {
    this.routerExtensions.navigate(['/noticias'])
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

}
