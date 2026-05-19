import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Gem, Lightbulb, LucideAngularModule, MessageCircle, Palette, Upload } from "lucide-angular";
import { designs } from "../../data/jewellery.data";

@Component({
  selector: "app-custom-jewellery",
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: "./custom-jewellery.component.html",
  styleUrl: "./custom-jewellery.component.css",
})
export class CustomJewelleryComponent {
  icons = { Upload, MessageCircle };
  form = { name: "", phone: "", budget: "", description: "" };
  fileName = "";
  steps = [
    { icon: Lightbulb, title: "Share Your Vision", description: "Tell us about your dream piece - style, occasion, and inspiration" },
    { icon: Palette, title: "Design Collaboration", description: "Work with our expert designers to create detailed sketches and 3D renders" },
    { icon: Gem, title: "Master Crafting", description: "Our artisans bring your design to life with premium materials" },
  ];
  reasons = [
    "Unique piece that reflects your personal style and story",
    "Complete control over design, materials, and budget",
    "Expert guidance from award-winning designers",
    "Lifetime warranty and certification included",
  ];
  gallery = designs.slice(0, 4).map((design) => design.image);

  fileChange(event: Event) {
    this.fileName = (event.target as HTMLInputElement).files?.[0]?.name ?? "";
  }

  submit() {
    alert("Thank you! We'll contact you soon to discuss your custom design.");
    this.form = { name: "", phone: "", budget: "", description: "" };
    this.fileName = "";
  }
}
