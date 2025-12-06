import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService, InventoryItem } from '../services/api';
import { Category, StockStatus } from '../models/item.model';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-tab2',
  templateUrl: './tab2.page.html',
  styleUrls: ['./tab2.page.scss'],
  standalone: false
})
export class Tab2Page implements OnInit {

  form!: FormGroup;
  categories = Object.values(Category);
  stockStatuses = Object.values(StockStatus);

  constructor(
    private fb: FormBuilder,
    private api: ApiService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      item_name: ['', Validators.required],
      category: [Category.Miscellaneous, Validators.required],
      quantity: [0, [Validators.required, Validators.min(0)]],
      price: [0, [Validators.required, Validators.min(0)]],
      supplier_name: ['', Validators.required],
      stock_status: [StockStatus.InStock, Validators.required],
      featured_item: [0],
      special_note: ['']
    });
  }

  async submit() {
    if (this.form.invalid) {
      const alert = await this.alertCtrl.create({
        header: 'Invalid Form',
        message: 'Please fill in all required fields correctly.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    const newItem: InventoryItem = this.form.value;

    this.api.create(newItem).subscribe({
      next: async () => {
        const alert = await this.alertCtrl.create({
          header: 'Success',
          message: 'Item added to inventory!',
          buttons: ['OK']
        });
        await alert.present();
        this.form.reset({
          category: Category.Miscellaneous,
          stock_status: StockStatus.InStock,
          featured_item: 0,
          quantity: 0,
          price: 0
        });
      },
      error: async (err) => {
        const alert = await this.alertCtrl.create({
          header: 'Error',
          message: err.message || 'Failed to create item.',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }
}
