import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Contato } from './contato';

@Component({
  selector: 'app-adiciona-contato',
  imports: [ReactiveFormsModule],
  templateUrl: './adiciona-contato.html',
  styleUrl: './adiciona-contato.css',
})
export class AdicionaContato {
  #fb = inject(FormBuilder)
  formContato: FormGroup
  contatos: Contato[]

  constructor(){
    this.formContato = this.#fb.group({
      nome: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]]
     
    })

    this.contatos = []
  }

  adicionar(){
    const contato = this.formContato.value 

    console.log(contato)
  }
}
