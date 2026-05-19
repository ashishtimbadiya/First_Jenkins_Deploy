import { Routes } from "@angular/router";
import { AboutComponent } from "./pages/about/about.component";
import { ContactComponent } from "./pages/contact/contact.component";
import { CustomJewelleryComponent } from "./pages/custom-jewellery/custom-jewellery.component";
import { DesignsComponent } from "./pages/designs/designs.component";
import { GalleryComponent } from "./pages/gallery/gallery.component";
import { HomeComponent } from "./pages/home/home.component";

export const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "designs", component: DesignsComponent },
  { path: "custom", component: CustomJewelleryComponent },
  { path: "gallery", component: GalleryComponent },
  { path: "about", component: AboutComponent },
  { path: "contact", component: ContactComponent },
  { path: "**", redirectTo: "" },
];
