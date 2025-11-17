package com.UQ.AlojaFacil.Negocio.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegistroRequest {
    private String nombre;
    private String email;
    private String telefono;
    private String contraseña;
    private LocalDate fechaNacimiento;
    private String rol;


}
