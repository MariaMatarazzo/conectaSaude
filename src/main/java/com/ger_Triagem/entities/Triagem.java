package com.ger_Triagem.entities;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class Triagem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private Long usuarioId;
    private String usuarioNome;
    private String nivelEmergencia; // "alta", "media", "baixa"
    private Integer pontuacao;
    private String sintomas;
    private LocalDateTime dataCriacao;
    
    public Triagem() {
        this.dataCriacao = LocalDateTime.now();
    }
}