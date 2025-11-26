import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LightDirective } from '../light.directive'; // Import LightDirective

@Component({
  selector: 'app-traffic-light',
  standalone: true,
  imports: [CommonModule, LightDirective], // Add LightDirective here
  templateUrl: './traffic-light.component.html',
  styleUrls: ['./traffic-light.component.scss'], // <--- CHANGED TO SCSS
})
export class TrafficLightComponent {
  currentLight: 'red' | 'yellow' | 'green' = 'red';
  autoMode = false;
  intervalId: any;

  @Output() lightChanged = new EventEmitter<string>();

  toggleAutoMode() {
    this.autoMode = !this.autoMode;

    if (this.autoMode) {
      this.startAutomaticFlow();
    } else {
      clearInterval(this.intervalId);
    }
  }

  startAutomaticFlow() {
    // Clear any existing interval just in case
    clearInterval(this.intervalId);
    this.intervalId = setInterval(() => {
      this.nextLight();
    }, 2000);
  }

  nextLight() {
    if (this.currentLight === 'red') this.currentLight = 'yellow';
    else if (this.currentLight === 'yellow') this.currentLight = 'green';
    else this.currentLight = 'red';

    this.lightChanged.emit(this.currentLight);
  }
}