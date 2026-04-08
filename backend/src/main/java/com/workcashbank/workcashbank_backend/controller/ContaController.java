package com.workcashbank.workcashbank_backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*") // 🔥 LIBERA ACESSO DO FRONTEND
@RestController
public class ContaController {

    @GetMapping("/contas")
    public List<Map<String, Object>> listarContas() {
        return List.of(
                Map.of("nome", "Conta Corrente", "saldo", 1500),
                Map.of("nome", "Poupança", "saldo", 3200));
    }

    @PostMapping("/contas/depositar")
    public void depositar(@RequestBody Map<String, Object> body) {
        // código do depósito
    }

    @PostMapping("/contas/sacar")
    public void sacar(@RequestBody Map<String, Object> body) {
        // código do saque
    }

    @PostMapping("/contas/transferir")
    public void transferir(@RequestBody Map<String, Object> body) {
        // código da transferência
    }

}