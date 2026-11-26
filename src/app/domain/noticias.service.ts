
import { Injectable } from '@angular/core';

@Injectable()
export class NoticiasService {

    private noticias: string[] = [
        'Bienvenido a NoticiasApp',
        'Aprendiendo NativeScript y Angular',
        'Desarrollo de aplicaciones móviles'
    ];

    agregar(noticia: string): void {
        this.noticias.push(noticia);
    }

    buscar(): string[] {
        return this.noticias;
    }

}
