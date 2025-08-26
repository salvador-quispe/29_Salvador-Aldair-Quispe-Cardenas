import { Component } from '@angular/core';

@Component({
  selector: 'app-carousel',
  standalone: true,
  templateUrl: './../custom-button/custom-button.html',
  styleUrl: './../custom-button/custom-button.scss'
})
export class CarouselComponent {
  images: string[] = [
    'https://images.unsplash.com/photo-1598514982886-6c8879f83d1e',
    'https://images.unsplash.com/photo-1583511655794-00a7922a49c4',
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef',
    'https://images.unsplash.com/photo-1608830593080-f68267bd3c35',
    'https://images.unsplash.com/photo-1612202287473-d13c9a1db9a2'
  ];

  currentIndex: number = 0;

  ngOnInit(): void {
    setInterval(() => {
      this.nextImage();
    }, 4000); // Cambia cada 4 segundos
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }
}
