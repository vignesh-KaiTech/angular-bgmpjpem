import 'zone.js';
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { TableComponent } from './table/table.component';
import { provideHttpClient } from '@angular/common/http';
@Component({
  selector: 'app-root',
  imports: [TableComponent],
  standalone: true,
  template: ` <app-table> </app-table> `,
})
export class App {
  name = 'Angular';
}
bootstrapApplication(App, {
  providers: [provideHttpClient()],
});
