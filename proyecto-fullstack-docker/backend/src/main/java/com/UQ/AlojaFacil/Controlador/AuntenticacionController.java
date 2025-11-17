package com.UQ.AlojaFacil.Controlador;



import com.UQ.AlojaFacil.Negocio.Servicio.AuthService;
import com.UQ.AlojaFacil.Negocio.request.AuthResponse;
import com.UQ.AlojaFacil.Negocio.request.LoginRequest;
import com.UQ.AlojaFacil.Negocio.request.RegistroRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:4200"})
public class AuntenticacionController {

    private final AuthService authService;

    @PostMapping(value ="login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request){
        log.info("Contraseña{}",request.getPassword());
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping(value = "registro")
    public ResponseEntity<AuthResponse> registro(@RequestBody RegistroRequest request){
        return ResponseEntity.ok(authService.registro(request));
    }
}
