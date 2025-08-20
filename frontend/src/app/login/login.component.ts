import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, CommonModule, HttpClientModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: [
    './login.component.css',
    '../../assets/css/util.css'
  ]
})


export class LoginComponent implements OnInit {
  nombreProducto: string = '';
  precioProducto: string = '';
  username: string = '';
  password: string = '';

   constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) {}

   ngOnInit() {

     // 1️⃣ Capturar parámetros de producto desde la URL
    this.route.queryParams.subscribe(params => {
      this.nombreProducto = params['nombre'];
      this.precioProducto = params['precio'];
    });

    // Quitar backdrop y clases si quedaron pegadas
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());

    // Cargar scripts.js (si aún no está)
    if (!document.querySelector('script[src="assets/js/scripts.js"]')) {
      const script = document.createElement('script');
      script.src = 'assets/js/scripts.js';
      script.async = false;
      document.body.appendChild(script);
    }
  }

  onLogin() {
    if (!this.username || !this.password) {
      alert('Por favor, ingresa tu usuario y contraseña.');
      return;
    }

    // 4️⃣ Construir el objeto con lo que pide el backend
    const loginData = {
      username: this.username,
      password: this.password,
      nombreProducto: this.nombreProducto,
      precio: this.precioProducto
    };

    // 5️⃣ Consumir backend vía AuthService
    this.authService.loginAndBuy(loginData).subscribe({
      next: (response) => {
        alert(response.mensaje);
        this.router.navigate(['/']); // Redirigir si quieres
      },
      error: (error) => {
        alert(error.error.mensaje || 'Ocurrió un error. Inténtalo de nuevo.');
      }
    });
  }

}
