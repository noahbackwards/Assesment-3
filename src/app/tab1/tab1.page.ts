import { Component, OnInit } from '@angular/core';
import { ApiService, InventoryItem } from '../services/api';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-tab1',
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
  standalone: false
})
export class Tab1Page implements OnInit {

  items: InventoryItem[] = [];
  loading = false;
  errorMsg = '';

  constructor(private api: ApiService, private alertCtrl: AlertController) {}

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    this.loading = true;
    this.api.getAll().subscribe({
      next: (data: InventoryItem[]) => {
        // Sort featured items on top
        this.items = data.sort((a, b) => b.featured_item - a.featured_item);
        this.loading = false;
      },
      error: (err) => {
        this.errorMsg = err.message || 'Failed to load items';
        this.loading = false;
      }
    });
  }

  getStatusColor(status: string): string {
    switch(status.toLowerCase()) {
      case 'in stock': return 'success';
      case 'low stock': return 'warning';
      case 'out of stock': return 'danger';
      default: return 'medium';
    }
  }

  async openHelp() {
    const alert = await this.alertCtrl.create({
      header: 'Help',
      message: 'This page shows the inventory. Featured items are highlighted with stars. Badges indicate stock status.',
      buttons: ['OK']
    });
    await alert.present();
  }
}
