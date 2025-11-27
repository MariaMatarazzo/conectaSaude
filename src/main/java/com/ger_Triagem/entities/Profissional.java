package com.ger_Triagem.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Profissional {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String nome;
    private String email;
    private String senha;
    private String especialidade;
    private String codigoAcesso;
    
    public Profissional() {}
}