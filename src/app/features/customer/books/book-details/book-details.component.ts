import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BooksService } from '../../../../services/books.service';
import { OrdersService } from '../../../../services/orders.service';
import { Book } from '../../../../core/models/book.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../../../shared/toast.service';
@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-details.component.html',
  styleUrls: ['./book-details.component.css']
})
export class BookDetailsComponent implements OnInit {
  id!: number;
  book?: Book;
  qty = 1;
  buying = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private booksSvc: BooksService,
    private ordersSvc: OrdersService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.booksSvc.get(this.id).subscribe(b => this.book = b);
  }

  buy() {
    if (!this.book || this.buying) {
      return;
    }

    const quantity = Math.max(1, Number(this.qty) || 1);
    this.qty = quantity;

    this.buying = true;
    this.ordersSvc.create([{ bookId: this.book.id, quantity }])
      .subscribe({
        next: order => {
          this.buying = false;
          this.toast.success('Order placed! Redirecting to confirmation.');
          this.router.navigate(['/home/orders/confirmation', order.id], {
            state: { order }
          });
        },
        error: () => {
          this.buying = false;
          this.toast.error('We could not place your order this time. Please try again.');
        }
      });
  }
}
