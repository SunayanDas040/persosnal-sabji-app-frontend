import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { ResizableComponent } from "./resizable/resizable.component";

@Component({
  selector: 'app-external-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, ResizableComponent],
  templateUrl: './external-layout.component.html',
  styleUrl: './external-layout.component.css'
})
export class ExternalLayoutComponent implements OnInit {
  ngOnInit(): void {
    console.log("External Layout component");
  }

  isMenuOpen = false;

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  openResizable() {
    this.isMenuOpen = true;
  }
}
