import { CommonModule } from "@angular/common";
import { Component, signal } from "@angular/core";
import { galleryImages } from "../../data/jewellery.data";

@Component({
  selector: "app-gallery",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./gallery.component.html",
  styleUrl: "./gallery.component.css",
})
export class GalleryComponent {
  images = galleryImages;
  selectedIndex = signal<number | null>(null);

  next() {
    const index = this.selectedIndex();
    if (index !== null) this.selectedIndex.set((index + 1) % this.images.length);
  }

  prev() {
    const index = this.selectedIndex();
    if (index !== null) this.selectedIndex.set((index - 1 + this.images.length) % this.images.length);
  }
}
