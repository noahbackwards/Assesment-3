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
  filteredItems: InventoryItem[] = [];   // <-- for search results
  searchName = '';                       // <-- search input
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
        // Featured items first
        this.items = data.sort((a, b) => b.featured_item - a.featured_item);
        this.filteredItems = [...this.items]; // initialize filtered list
        this.loading = false;
      },
      error: (err) => {
        this.errorMsg = err.message || 'Failed to load items';
        this.loading = false;
      }
    });
  }

  // -------------------------------
  // SIMPLE SEARCH FUNCTION
  // -------------------------------
  search() {
    const term = this.searchName.trim().toLowerCase();

    if (!term) {
      this.filteredItems = [...this.items];  // reset when empty
      return;
    }

    this.filteredItems = this.items.filter(i =>
      i.item_name.toLowerCase().includes(term)
    );
  }

  getStatusColor(status: string) {
    switch (status.toLowerCase()) {
      case 'in stock': return 'success';
      case 'low stock': return 'warning';
      case 'out of stock': return 'danger';
      default: return 'medium';
    }
  }

  async openHelp() {
    const alert = await this.alertCtrl.create({
      header: 'Help',
      message: `
        Use the search bar to find an item by its name.
        Tap an item to view its full details.
        Featured items appear on top and show gold stars.
      `,
      buttons: ['OK']
    });
    await alert.present();
  }

  async openDetails(item: InventoryItem) {
    const alert = await this.alertCtrl.create({
      header: item.item_name || 'Item Details',
      message: `
        ID: ${item.item_id},
        Name: ${item.item_name},
        Category: ${item.category},
        Quantity: ${item.quantity},
        Price: $${item.price},
        Supplier: ${item.supplier_name},
        Status: ${item.stock_status},
        Featured: ${item.featured_item},
        Note: ${item.special_note || '-'}
      `,
      buttons: ['Close']
    });

    await alert.present();
  }
}
