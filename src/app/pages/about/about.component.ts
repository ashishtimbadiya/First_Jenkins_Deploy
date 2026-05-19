import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Award, Heart, LucideAngularModule, TrendingUp, Users } from "lucide-angular";

@Component({
  selector: "app-about",
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  templateUrl: "./about.component.html",
  styleUrl: "./about.component.css",
})
export class AboutComponent {
  values = [
    { icon: Award, title: "Excellence", description: "Uncompromising quality in every piece we create" },
    { icon: Heart, title: "Passion", description: "Deep love for the art of jewellery making" },
    { icon: Users, title: "Integrity", description: "Honest relationships with clients and partners" },
    { icon: TrendingUp, title: "Innovation", description: "Blending traditional craft with modern design" },
  ];
  workshop = [
    "https://images.unsplash.com/photo-1584932357879-f91cd97a0eeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
    "https://images.unsplash.com/photo-1628058405911-c11ef68d9516?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
    "https://images.unsplash.com/photo-1584932357932-3e30c2f08eb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
  ];
  timeline = [
    { year: "1995", event: "Founded by master jeweller Michael Laurent" },
    { year: "2005", event: "Opened flagship showroom in New York" },
    { year: "2010", event: "Won International Jewellery Design Award" },
    { year: "2015", event: "Expanded to custom bridal collections" },
    { year: "2020", event: "Launched online custom design platform" },
    { year: "2026", event: "Celebrating 30+ years of excellence" },
  ];
}
