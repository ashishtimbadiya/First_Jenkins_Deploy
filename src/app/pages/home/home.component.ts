import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Award, LucideAngularModule, Shield, Sparkles, Users } from "lucide-angular";
import { designs, galleryImages } from "../../data/jewellery.data";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.css",
})
export class HomeComponent {
  featured = designs.slice(0, 6);
  why = [
    { icon: Sparkles, title: "Premium Quality", description: "Only the finest materials and gemstones for our exclusive designs" },
    { icon: Award, title: "Master Craftsmanship", description: "Over 25 years of expertise in creating timeless pieces" },
    { icon: Users, title: "Custom Designs", description: "Personalized jewellery tailored to your unique style" },
    { icon: Shield, title: "Lifetime Warranty", description: "Complete protection and authenticity guarantee" },
  ];
  instagram = galleryImages.slice(7, 13);
  testimonials = [
    {
      name: "Sarah Mitchell",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      text: "The custom engagement ring exceeded all my expectations. Absolutely stunning craftsmanship!",
    },
    {
      name: "Emily Roberts",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
      text: "Beautiful designs and exceptional service. I've been a loyal customer for years.",
    },
    {
      name: "Jessica Thompson",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
      text: "Their attention to detail is remarkable. Every piece is a work of art.",
    },
  ];
}
