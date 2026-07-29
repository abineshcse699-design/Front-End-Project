

// import { Component } from '@angular/core';
// import { StudentComponent } from './student/student';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [StudentComponent],
//   template: `<app-student></app-student>`
// })
// export class App {}

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {}
