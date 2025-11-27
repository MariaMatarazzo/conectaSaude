package com.ger_Triagem.controller;

import com.ger_Triagem.entities.Profissional;
import com.ger_Triagem.service.ProfissionalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/profissional")
@CrossOrigin(origins = "*")
public class ProfissionalController {
    
    @Autowired
    private ProfissionalService profissionalService;
    
    @PostMapping("/login")
    public ResponseEntity<Profissional> login(@RequestBody Profissional loginRequest) {
        Profissional profissional = profissionalService.login(loginRequest.getEmail(), loginRequest.getSenha());
        if (profissional != null) {
            profissional.setSenha(null);
            return ResponseEntity.ok(profissional);
        }
        return ResponseEntity.status(401).build();
    }
    
    @PostMapping("/login-codigo")
    public ResponseEntity<Profissional> loginComCodigo(@RequestBody Profissional loginRequest) {
        Profissional profissional = profissionalService.loginComCodigo(loginRequest.getCodigoAcesso(), loginRequest.getSenha());
        if (profissional != null) {
            profissional.setSenha(null);
            return ResponseEntity.ok(profissional);
        }
        return ResponseEntity.status(401).build();
    }
    
    @PostMapping("/cadastrar")
    public ResponseEntity<?> cadastrar(@RequestBody Profissional profissional) {
        try {
            Profissional novoProfissional = profissionalService.cadastrarProfissional(profissional);
            novoProfissional.setSenha(null);
            return ResponseEntity.ok(novoProfissional);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @PostMapping("/criar-medico-teste")
    public ResponseEntity<Profissional> criarMedicoTeste() {
        Profissional medico = new Profissional();
        medico.setNome("Dr. Adriano");
        medico.setEmail("adriano@endocrino.com");
        medico.setSenha("endocrino123");
        medico.setEspecialidade("Endócrino");
        medico.setCodigoAcesso("END001");
        
        Profissional salvo = profissionalService.cadastrarProfissional(medico);
        salvo.setSenha(null);
        return ResponseEntity.ok(salvo);
    }
    
    @GetMapping
    public ResponseEntity<List<Profissional>> listarTodos() {
        List<Profissional> profissionais = profissionalService.listarTodos();
        profissionais.forEach(p -> p.setSenha(null));
        return ResponseEntity.ok(profissionais);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Profissional> buscarPorId(@PathVariable Long id) {
        Profissional profissional = profissionalService.buscarPorId(id);
        if (profissional != null) {
            profissional.setSenha(null);
            return ResponseEntity.ok(profissional);
        }
        return ResponseEntity.notFound().build();
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Profissional> atualizar(@PathVariable Long id, @RequestBody Profissional profissional) {
        Profissional atualizado = profissionalService.atualizar(id, profissional);
        if (atualizado != null) {
            atualizado.setSenha(null);
            return ResponseEntity.ok(atualizado);
        }
        return ResponseEntity.notFound().build();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        if (profissionalService.deletar(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}