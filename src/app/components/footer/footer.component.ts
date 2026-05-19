import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Facebook, Instagram, LucideAngularModule, Mail, MapPin, Phone, Twitter } from "lucide-angular";
import { navLinks } from "../../data/jewellery.data";

@Component({
  selector: "app-footer",
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  templateUrl: "./footer.component.html",
  styleUrl: "./footer.component.css",
})
export class FooterComponent {
  icons = { Phone, Mail, MapPin };
  year = new Date().getFullYear();
  links = navLinks;
  socials = [
    { icon: Instagram, label: "Instagram" },
    { icon: Facebook, label: "Facebook" },
    { icon: Twitter, label: "Twitter" },
  ];
}
