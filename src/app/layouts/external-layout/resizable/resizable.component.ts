import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  OnDestroy,
  OnInit,
  Output,
  signal,
} from '@angular/core';
import { trigger, style, animate, transition } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../../services/cart.service';
import { Subscription } from 'rxjs';
import { MatButton } from "@angular/material/button";

@Component({
  selector: 'app-resizable',
  templateUrl: './resizable.component.html',
  styleUrls: ['./resizable.component.scss'],
  imports: [CommonModule, MatTooltipModule, MatIconModule, MatButton],
  standalone: true,
  animations: [
    trigger('overlayAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('280ms ease', style({ opacity: 1 })),
      ]),
      transition(':leave', [animate('280ms ease', style({ opacity: 0 }))]),
    ]),
    trigger('panelAnimation', [
      transition(':enter', [
        style({ transform: 'translateX(100%)' }),
        animate('280ms ease', style({ transform: 'translateX(0)' })),
      ]),
      transition(':leave', [
        animate('280ms ease', style({ transform: 'translateX(100%)' })),
      ]),
    ]),
  ],
})
export class ResizableComponent implements OnInit, OnDestroy {
  panelWidth = 360;
  isResizing = false;
  @Input() isOpen = false;
  @Output() closeMenu = new EventEmitter<void>();
  cartItems = signal<any[]>([]);
  private cartSubscription!: Subscription;

  constructor(private cartService: CartService) { }

  ngOnInit(): void {
    this.cartSubscription = this.cartService.cartItemsObs.subscribe((res: any[]) => {
      console.log(res);
      this.cartItems.update((prev) => {
        return res;
      });
    });
  }

  openPanel() {
    this.isOpen = true;
  }

  closePanel() {
    this.isOpen = false;
    this.closeMenu.emit();
  }

  startResize(event: MouseEvent) {
    this.isResizing = true;
    event.preventDefault();
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (!this.isResizing) return;
    const newWidth = window.innerWidth - event.clientX;
    if (newWidth >= 240 && newWidth <= window.innerWidth * 0.9) {
      this.panelWidth = newWidth;
    }
  }

  @HostListener('document:mouseup')
  onMouseUp() {
    this.isResizing = false;
  }

  onClearCart() {
    localStorage.clear();
    this.cartService
  }

  ngOnDestroy(): void {
    this.cartSubscription.unsubscribe();
    localStorage.setItem("cart_items", JSON.stringify(this.cartItems()));
    console.log("running")
  }
}
