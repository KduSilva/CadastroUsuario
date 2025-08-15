package com.eduardo.cadastroUsuario.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class CadastroController {
    @GetMapping("/")
    public String index() {
        return "index.html";
    }
}
