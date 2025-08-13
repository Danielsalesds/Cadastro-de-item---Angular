import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-calculadora',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.scss'
})
export class Calculadora {
  numero1:number = 0;
  numero2:number = 0;
  resultado: number = 0;
  operacao:string = "";
  aviso:string = "";

  calcularResultado(){
    console.log("Numero1: "+this.numero1+" | "+"Numero2: "+this.numero2 + " Operacao: "+ this.operacao);
    console.log("Chamando metodo calcularResultado()");
    if(!this.operacao){
      console.log("vazio")
      this.aviso = "Escolha uma operação!";
    }else if(this.operacao==="+"){
      this.resultado = this.numero1 + this.numero2;
      console.log(this.resultado);
    }else if(this.operacao==="-"){
      this.resultado = this.numero1 - this.numero2;
      console.log(this.resultado);
    }else if(this.operacao==="/"){
      this.resultado = this.numero1 / this.numero2;
      console.log(this.resultado);
    }else if(this.operacao==="*"){
      this.resultado = this.numero1 * this.numero2;
      console.log(this.resultado);
    }

  //this.operacao = "";
  }

}
