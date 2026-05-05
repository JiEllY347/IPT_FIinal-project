import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router'; //  import Router
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-aboutus',
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon],
  templateUrl: './aboutus.page.html',
  styleUrls: ['./aboutus.page.scss'],
})
export class AboutUsPage {
  constructor(private router: Router) {
    //  inject Router
    addIcons({ chevronBackOutline });
  }

  goBack(): void {
    this.router.navigate(['/profile']); //  change to your actual profile route
  }
}
