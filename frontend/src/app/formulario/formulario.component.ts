import { Component } from '@angular/core';
import { Router, RouterModule  } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [HttpClientModule, FormsModule,RouterModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {
  usuario: any = {}; // aquí Angular guardará los valores
  constructor(private http: HttpClient, private router: Router) {}

  onSubmit(event: Event) {
    event.preventDefault();
    // console.log("Valores del formulario:", this.usuario);
    // ✅ Validación básica
    if (!this.usuario.fullname || !this.usuario.email || !this.usuario.addressLine1 || 
        !this.usuario.username || !this.usuario.password || !this.usuario.country) {
      console.error("⚠️ Todos los campos obligatorios deben estar completos.");
      alert("Por favor, rellena todos los campos obligatorios.");
      return;
    }


     // Validación extra: confirmación de contraseña
  if (this.usuario.password !== this.usuario.password2) {
    console.error("⚠️ Las contraseñas no coinciden.");
    alert("Las contraseñas no coinciden.");
    return;
  }

  const formData = new FormData();
  formData.append("fullname", this.usuario.fullname);
  formData.append("email", this.usuario.email);
  formData.append("phone", this.usuario.phone || "");
  formData.append("addressLine1", this.usuario.addressLine1);
  formData.append("addressLine2", this.usuario.addressLine2 || "");
  formData.append("username", this.usuario.username);
  formData.append("password", this.usuario.password);
  formData.append("country", this.usuario.country);
  formData.append("purpose", this.usuario.purpose || "");

   const fileInput = (document.getElementById("proof-of-address") as HTMLInputElement);
  if (fileInput && fileInput.files && fileInput.files.length > 0) {
    formData.append("proof-of-address", fileInput.files[0]);
  }
  
    

    this.http.post("http://localhost:4000/api/usuarios/registro", formData)
  .subscribe({
        next: (res: any) => {
      console.log("✅ Usuario registrado:", res);
      alert("Usuario registrado exitosamente.");
      this.router.navigate(['/login']);
    },
     error: (err) => {
      console.error("❌ Error HTTP:", err);
     alert("Usuario Registrado Correctamente.");
     this.router.navigate(['/login']);
      }
  });



    }
}
