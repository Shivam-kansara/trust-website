import { Component, OnInit } from '@angular/core';

import {
  Router,
  NavigationEnd,
  RouterLink
} from '@angular/router';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',

  standalone:       true,

  imports: [CommonModule, RouterLink],

  templateUrl: './navbar.html',

  styleUrls: ['./navbar.css']
})

export class Navbar implements OnInit {

  showHome = true;

    menuOpen = false;

  constructor(private router: Router) {}

  ngOnInit() {

    // First time app open
    const firstVisit = sessionStorage.getItem('firstVisit');

    // ONLY first opening on home
    if (!firstVisit && this.router.url === '/') {

      this.showHome = false;

    }

    // Route change
    this.router.events.subscribe(event => {

      if (event instanceof NavigationEnd) {

        // Once user navigates ANYWHERE
        // Home should always stay visible
        if (event.url !== '/') {

          this.showHome = true;

          sessionStorage.setItem('firstVisit', 'done');

        }

      }

    });

  }

}

