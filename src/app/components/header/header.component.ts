import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { LucideAngularModule, Menu, MessageCircle, X } from "lucide-angular";
import { navLinks } from "../../data/jewellery.data";

@Component({
  selector: "app-header",
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: "./header.component.html",
  styleUrl: "./header.component.css",
})
export class HeaderComponent {
  icons = { Menu, X, MessageCircle };
  mobileOpen = false;
  nav = navLinks;
}
