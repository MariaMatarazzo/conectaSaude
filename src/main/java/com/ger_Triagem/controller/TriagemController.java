package com.ger_Triagem.controller;

import com.ger_Triagem.entities.Triagem;
import com.ger_Triagem.service.TriagemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/triagem")
@CrossOrigin(origins = "*")
public class TriagemController {
    
    @Autowired
    private TriagemService triagemService;
    
    @PostMapping
    public ResponseEntity<Triagem> salvarTriagem(@RequestBody Triagem triagem) {
        Triagem salva = triagemService.salvarTriagem(triagem);
        return ResponseEntity.ok(salva);
    }
    
    @GetMapping
    public ResponseEntity<List<Triagem>> listarTodas() {
        return ResponseEntity.ok(triagemService.listarTodas());
    }
}