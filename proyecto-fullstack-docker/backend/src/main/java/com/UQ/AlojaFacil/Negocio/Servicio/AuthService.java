package com.UQ.AlojaFacil.Negocio.Servicio;

import com.UQ.AlojaFacil.Negocio.dto.CrearAnfitrionDTO;
import com.UQ.AlojaFacil.Negocio.dto.CrearHuespetDTO;
import com.UQ.AlojaFacil.Negocio.request.AuthResponse;
import com.UQ.AlojaFacil.Negocio.request.LoginRequest;
import com.UQ.AlojaFacil.Negocio.request.RegistroRequest;
import com.UQ.AlojaFacil.Persistencia.Repositorio.HuespedRepository;
import com.UQ.AlojaFacil.config.jwt.JwtServicio;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService{

    private final HuespedServicio huespedServicio;
    private final AnfitrionServicio anfitrionServicio;
    private final JwtServicio jwtServicio;
    private final HuespedRepository huespedRepository;
    private final AuthenticationManager authenticationManager;
    private final PasswordEncoder passwordEncoder;

    public AuthResponse login(LoginRequest request) {
        System.out.println(request);
        System.out.println(request.getPassword());
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getUsername(),request.getPassword()));
        UserDetails user=huespedRepository.findByEmail(request.getUsername()).orElseThrow();
        String token= jwtServicio.getToken(user);
        return AuthResponse.builder().token(token).build();
    }

    public AuthResponse registro(RegistroRequest request){
        if(request.getRol().equalsIgnoreCase("huesped")){
            CrearHuespetDTO huespetDTO=new CrearHuespetDTO();
            huespetDTO.setNombre(request.getNombre());
            huespetDTO.setEmail(request.getEmail());
            huespetDTO.setCelular(request.getTelefono());
            huespetDTO.setContraseña(passwordEncoder.encode(request.getContraseña()));
            huespetDTO.setFechaNacimiento(request.getFechaNacimiento());
            huespedServicio.crearHuesped(huespetDTO);
            return AuthResponse.builder().token(jwtServicio.getToken(huespetDTO)).build();

        } else if (request.getRol().equalsIgnoreCase("anfitrion")) {
            CrearAnfitrionDTO anfitrionDTO=new CrearAnfitrionDTO();
            anfitrionDTO.setNombre(request.getNombre());
            anfitrionDTO.setCelular(request.getTelefono());
            anfitrionDTO.setEmail(request.getEmail());
            anfitrionDTO.setContraseña(request.getContraseña());
            anfitrionDTO.setFechaNacimiento(request.getFechaNacimiento());
            anfitrionServicio.crearAnfitrion(anfitrionDTO);
            return AuthResponse.builder().token(null).build();
        }else{
            throw new IllegalArgumentException("Error de rol");
        }


    }
}
