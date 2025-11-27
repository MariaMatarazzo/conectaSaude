package com.ger_Triagem.service;

import com.ger_Triagem.entities.Triagem;
import com.ger_Triagem.repository.TriagemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TriagemService {
    
    @Autowired
    private TriagemRepository triagemRepository;
    
    public Triagem salvarTriagem(Triagem triagem) {
        return triagemRepository.save(triagem);
    }
    
    public List<Triagem> listarTodas() {
        return triagemRepository.findByOrderByDataCriacaoDesc();
    }
}