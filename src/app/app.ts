import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'FG_Act1_KennethDwight_Information';
  title1 = "PERSONAL INFORMATION:";
  title2 = "EDUCATION:";
  title3 = "AWARDS & RECOGNITION:";
  title4 = "SKILLS  & TALENT:";

  name = "Kenneth Dwight T. Hipolito";
  age = 21;
  gender = "Male"
  dateOfBirth = "October 11 2003";
  placeOfBirth = "Tarlac City";
  contactNumber = "09171526845";
  address = "San Miguel, Tarlac City";
  
  college = "Aug 2023 - Present <br> Bachelor of Science in Computer Science <br> University of Baguio <br> Baguio City";
  highschool = "June 2020 <br> Don Bosco Technical Institute Tarlac <br> Tarlac City";
  elementary = "June 2016 <br> Saint Michael the Archangel School Inc Tarlac <br> Tarlac City";

  awards1 = "Don Bosco Technical Institute <br> Soliman st, Tarlac City <br> 2020";
  awards2 = "Don Bosco Technical Institute <br> Soliman st, Tarlac City <br> 2020";
  awards3 = "Don Bosco Technical Institute <br> Soliman st, Tarlac City <br> 2020";

  skills1 = "Cooking, visualizing and crafting ideas";
}
