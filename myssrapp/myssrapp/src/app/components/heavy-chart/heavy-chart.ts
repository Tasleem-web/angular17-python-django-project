import { Component } from '@angular/core';

@Component({
  selector: 'app-heavy-chart',
  standalone: true,
  template: `
    <div
      style="padding: 20px; background: #e3f2fd; border: 2px solid #1976d2; border-radius: 8px; margin-top: 16px;"
    >
      <h3>📊 Heavy Analytics Chart Loaded!</h3>
      <p>This component was bundled into a separate JS chunk and only downloaded when triggered.</p>
      <ul>
        <li>Q1 Revenue: $120,000</li>
        <li>Q2 Revenue: $145,000</li>
        <li>Q3 Revenue: $190,000</li>
      </ul>
    </div>
  `,
})
export class HeavyChartComponent {}
