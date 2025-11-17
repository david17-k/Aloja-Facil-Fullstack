package com.UQ.AlojaFacil.Controlador;


import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/v0/login")
@CrossOrigin("http://localhost:42000")
public class LoginController {
}
