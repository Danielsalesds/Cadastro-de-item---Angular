import { Component } from '@angular/core';
import{ FormsModule } from '@angular/forms';
import { ItemLista } from './itemlista'

@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule],
  templateUrl: './lista-compras.html',
  styleUrl: './lista-compras.scss'
})
export class ListaCompras {
  item: string = " ";
  lista: ItemLista[] =[];

  adicionarItem(){
    console.log("Item adicionado: ", this.item);
    this.item = " ";
  }

}
