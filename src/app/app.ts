// File: src/app/app.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TrafficLightComponent } from './traffic-light.component/traffic-light.component'; // Import the child component

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TrafficLightComponent], // Add it to imports
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  // Logic to track the current light color
  currentLight = 'red';

  // Function called when the child component emits a change
  onLightChanged(light: string) {
    this.currentLight = light;
  }
}