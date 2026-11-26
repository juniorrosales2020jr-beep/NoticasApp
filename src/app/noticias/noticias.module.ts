
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'

import {
  NativeScriptCommonModule,
  NativeScriptFormsModule
} from '@nativescript/angular'

import { NoticiasRoutingModule } from './noticias-routing.module'
import { NoticiasComponent } from './noticias.component'
import { AgregarNoticiaComponent } from './agregar/agregar-noticia.component'

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    NoticiasRoutingModule
  ],

  declarations: [
    NoticiasComponent,
    AgregarNoticiaComponent
  ],

  schemas: [NO_ERRORS_SCHEMA],
})
export class NoticiasModule {}
