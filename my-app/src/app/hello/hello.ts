import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-hello',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './hello.html',
  styleUrl: './hello.css'
})
export class Hello {

}
