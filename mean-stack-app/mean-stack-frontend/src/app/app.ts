import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [HttpClient]
})
export class AppComponent {
  message = '';

  constructor(private http: HttpClient) {}

  getMessage() {
    this.http.get(environment.apiUrl, { responseType: 'text' })
      .subscribe(data => this.message = data);
  }
}
