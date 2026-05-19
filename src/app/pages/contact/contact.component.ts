import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Clock, LucideAngularModule, Mail, MapPin, MessageCircle, Phone } from "lucide-angular";

@Component({
  selector: "app-contact",
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: "./contact.component.html",
  styleUrl: "./contact.component.css",
})
export class ContactComponent {
  icons = { MessageCircle };
  form = { name: "", email: "", phone: "", subject: "", message: "" };
  contactInfo = [
    { icon: Phone, title: "Phone", details: ["+1 (234) 567-8900", "+1 (234) 567-8901"] },
    { icon: Mail, title: "Email", details: ["info@lumiere.com", "support@lumiere.com"] },
    { icon: MapPin, title: "Address", details: ["123 Luxury Avenue", "New York, NY 10001"] },
    { icon: Clock, title: "Hours", details: ["Mon - Sat: 10am - 7pm", "Sunday: By appointment"] },
  ];

  submit() {
    alert("Thank you! We'll get back to you soon.");
    this.form = { name: "", email: "", phone: "", subject: "", message: "" };
  }
}
