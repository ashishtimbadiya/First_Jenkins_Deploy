import { Component } from "@angular/core";
import { LucideAngularModule, MessageCircle } from "lucide-angular";

@Component({
  selector: "app-whatsapp-float",
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: "./whatsapp-float.component.html",
  styleUrl: "./whatsapp-float.component.css",
})
export class WhatsAppFloatComponent {
  icons = { MessageCircle };
}
