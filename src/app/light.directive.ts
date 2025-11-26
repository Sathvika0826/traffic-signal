import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appLight]',
  standalone: true
})
export class LightDirective implements OnChanges {
  @Input() appLight = ''; // Color: 'red', 'yellow', 'green'
  @Input() isActive = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges): void {
    this.updateLight();
  }

  private updateLight() {
    const color = this.appLight;
    
    // Reset styles
    this.renderer.setStyle(this.el.nativeElement, 'opacity', '0.3');
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', 'none');
    this.renderer.setStyle(this.el.nativeElement, 'background-color', color);

    if (this.isActive) {
      this.renderer.setStyle(this.el.nativeElement, 'opacity', '1');
      this.renderer.setStyle(this.el.nativeElement, 'box-shadow', `0 0 80px 5px ${color}`);
    }
  }
}
