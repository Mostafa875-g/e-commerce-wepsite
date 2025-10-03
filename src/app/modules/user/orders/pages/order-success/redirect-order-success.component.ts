import { Component, OnInit, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-redirect-order-success',
  standalone: true,
  template: `
    <div class="min-h-screen bg-green-50 flex items-center justify-center">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
        <p class="text-gray-600">Redirecting to success page...</p>
      </div>
    </div>
  `
})
export class RedirectOrderSuccessComponent implements OnInit {

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  ngOnInit(): void {
    const currentUrl = this.router.url;
    console.log('Current URL:', currentUrl);

    setTimeout(() => {
      this.router.navigate(['/order-success'], { replaceUrl: true });
    }, 1000);
  }
}
