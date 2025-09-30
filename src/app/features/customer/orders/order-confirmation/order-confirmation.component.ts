import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Order } from '../../../../core/models/order.model';
import { OrdersService } from '../../../../services/orders.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './order-confirmation.component.html',
  styleUrls: ['./order-confirmation.component.css']
})
export class OrderConfirmationComponent implements OnInit {
  order?: Order;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ordersSvc: OrdersService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    let stateOrder: Order | undefined;
    if (isPlatformBrowser(this.platformId)) {
      stateOrder = (history.state?.order as Order | undefined) ?? undefined;
    }

    const routeId = Number(this.route.snapshot.paramMap.get('id'));

    if (stateOrder && (!routeId || stateOrder.id === routeId)) {
      this.order = stateOrder;
      this.loading = false;
      return;
    }

    if (!routeId) {
      this.error = 'We could not find that order.';
      this.loading = false;
      return;
    }

    this.ordersSvc.get(routeId).subscribe({
      next: order => {
        this.order = order;
        this.loading = false;
      },
      error: () => {
        this.error = 'We could not load your order. Please check your orders list.';
        this.loading = false;
      }
    });
  }

  viewOrders(): void {
    this.router.navigate(['/home/orders']);
  }

  continueBrowsing(): void {
    this.router.navigate(['/home/browse']);
  }
}
