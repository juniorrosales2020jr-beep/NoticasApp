
import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { NoticiasComponent } from './noticias.component'
import { AgregarNoticiaComponent } from './agregar/agregar-noticia.component'

const routes: Routes = [
  {
    path: '',
    component: NoticiasComponent
  },
  {
    path: 'agregar',
    component: AgregarNoticiaComponent
  }
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class NoticiasRoutingModule {}
