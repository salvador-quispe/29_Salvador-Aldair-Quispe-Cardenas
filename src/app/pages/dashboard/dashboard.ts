import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
})
export class DashboardComponent {
  products: string[] = ['Papa blanca', 'Zanahoria'];
  inspectors: string[] = ['Carlos Quispe', 'María Gamarra'];

  newProduct: string = '';
  newInspector: string = '';

  alertMessage: string = '';
  alertType: 'success' | 'warning' | 'error' = 'success';

  carouselImages: string[] = [
    'https://picsum.photos/id/100/300/200',
    'https://picsum.photos/id/101/300/200',
    'https://picsum.photos/id/102/300/200',
  ];

  // Producto
  addProduct() {
    if (!this.newProduct.trim()) return;
    this.products.push(this.newProduct.trim());
    this.showAlert('success', 'Producto agregado correctamente');
    this.newProduct = '';
  }

  editProduct(index: number) {
    const updated = prompt('Editar producto:', this.products[index]);
    if (updated) {
      this.products[index] = updated;
      this.showAlert('warning', 'Producto actualizado');
    }
  }

  removeProduct(index: number) {
    this.products.splice(index, 1);
    this.showAlert('error', 'Producto eliminado');
  }

  // Inspector
  addInspector() {
    if (!this.newInspector.trim()) return;
    this.inspectors.push(this.newInspector.trim());
    this.showAlert('success', 'Inspector agregado correctamente');
    this.newInspector = '';
  }

  editInspector(index: number) {
    const updated = prompt('Editar inspector:', this.inspectors[index]);
    if (updated) {
      this.inspectors[index] = updated;
      this.showAlert('warning', 'Inspector actualizado');
    }
  }

  removeInspector(index: number) {
    this.inspectors.splice(index, 1);
    this.showAlert('error', 'Inspector eliminado');
  }

  showAlert(type: 'success' | 'warning' | 'error', message: string) {
    this.alertType = type;
    this.alertMessage = message;
    setTimeout(() => (this.alertMessage = ''), 3000);
  }
}
