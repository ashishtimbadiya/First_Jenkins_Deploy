import { CommonModule } from "@angular/common";
import { Component, signal } from "@angular/core";
import { Category, Design, designs } from "../../data/jewellery.data";

@Component({
  selector: "app-designs",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./designs.component.html",
  styleUrl: "./designs.component.css",
})
export class DesignsComponent {
  categories: Category[] = ["All", "Gold", "Diamond", "Bridal", "Custom"];
  selectedCategory = signal<Category>("All");
  selected = signal<Design | null>(null);
  selectedIndex = 0;

  filtered() {
    return this.selectedCategory() === "All" ? designs : designs.filter((design) => design.category === this.selectedCategory());
  }

  open(index: number) {
    this.selectedIndex = index;
    this.selected.set(this.filtered()[index]);
  }

  next() {
    const list = this.filtered();
    this.selectedIndex = (this.selectedIndex + 1) % list.length;
    this.selected.set(list[this.selectedIndex]);
  }

  prev() {
    const list = this.filtered();
    this.selectedIndex = (this.selectedIndex - 1 + list.length) % list.length;
    this.selected.set(list[this.selectedIndex]);
  }
}
