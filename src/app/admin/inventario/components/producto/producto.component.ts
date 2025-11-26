import { Component } from '@angular/core';

@Component({
  selector: 'app-producto',
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.scss'
})
export class ProductoComponent {

  products:any[]=[
    { id: 1, nombre: "Teclado", precio: 394.96, categoria_id: 5, stock: 12, estado: "COMPLETO" },
    { id: 2, nombre: "Mouse", precio: 120.50, categoria_id: 5, stock: 20, estado: "DISPONIBLE" },
    { id: 3, nombre: "Monitor", precio: 899.99, categoria_id: 3, stock: 5, estado: "BAJO STOCK" },
    { id: 4, nombre: "Laptop", precio: 1500.00, categoria_id: 1, stock: 8, estado: "COMPLETO" }
  ];

  cols:any[]=[];
openNew (){}

editProduct (prod:any){}

deleteProduct (prod:any){}
}
