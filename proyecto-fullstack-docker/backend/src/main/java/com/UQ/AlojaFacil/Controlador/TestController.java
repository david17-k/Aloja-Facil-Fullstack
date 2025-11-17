package com.UQ.AlojaFacil.Controlador;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/public")
public class TestController {


    @GetMapping("/test")
    public ResponseEntity<Map<String, String>> testConnection() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "✅ Backend AlojaFácil funcionando correctamente");
        response.put("timestamp", LocalDateTime.now().toString());
        response.put("status", "PUBLIC_ACCESS");
        response.put("version", "1.0");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "AlojaFácil Backend");
        response.put("timestamp", LocalDateTime.now().toString());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/info")
    public ResponseEntity<Map<String, String>> appInfo() {
        Map<String, String> response = new HashMap<>();
        response.put("name", "AlojaFácil API");
        response.put("description", "Sistema de reservas de alojamiento");
        response.put("environment", "Development");
        response.put("author", "UQ Team");
        return ResponseEntity.ok(response);
    }

}

