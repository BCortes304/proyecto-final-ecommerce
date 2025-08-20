import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // <-- Importa FormsModule
import { HttpClientModule, HttpClient } from '@angular/common/http'; // <-- Importa HttpClientModule y HttpClient

@Component({
  selector: 'app-olvidecontrasena',
  standalone: true,
  imports: [RouterModule, FormsModule, HttpClientModule],// <-- Agrega FormsModule y HttpClientModule
  templateUrl: './olvidecontrasena.component.html',
  styleUrl: './olvidecontrasena.component.css'
})


export class OlvidecontrasenaComponent {
  email: string = '';

  constructor(private http: HttpClient , private router: Router) {} // <-- Inyecta HttpClient

  enviarRestablecimiento() {
    if (!this.email) {
      alert('Por favor, ingresa tu correo electrónico.');
      return;
    }

    this.http.post('http://localhost:4000/api/usuarios/olvide-contrasena', { email: this.email }).subscribe({
      next: (response: any) => {
        // Muestra el mensaje de éxito del backend
        alert(response.mensaje);
          // Redirigir al usuario a la página de formulario
        this.router.navigate(['/']); // <-- Redirección aquí
      },
      error: (error: any) => {
        // Muestra el mensaje de error del backend
        alert(error.error.mensaje || 'Ocurrió un error. Inténtalo de nuevo.');
      }
    });
  }

}
