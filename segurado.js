const fs = require('fs');


class Segurado {
    static segurados = []; 
    static proximoId = 1; 
    
    constructor(seguradoId, nome, dataDeNascimento, contacto, morada) {  
        this.seguradoId = seguradoId;  
        this.nome = nome;
        this.dataDeNascimento = dataDeNascimento;
        this.contacto = contacto;
        this.morada = morada;
    }


    Inserir() {  
        Segurado.segurados.push(this);
        Segurado.proximoId++;
    }


    static Listar() {
        console.log(Segurado.segurados);
    }


    static Atualizar(id, novosDados) {
        for (let i = 0; i < Segurado.segurados.length; i++) {
            if (Segurado.segurados[i].seguradoId === id) {  
                Segurado.segurados[i].nome = novosDados.nome;
                Segurado.segurados[i].dataDeNascimento = novosDados.dataDeNascimento;
                Segurado.segurados[i].contacto = novosDados.contacto;
                Segurado.segurados[i].morada = novosDados.morada;
                return true;
            }
        }
        return false;
    }


    static Remover(id) {
        for (let i = 0; i < Segurado.segurados.length; i++) {
            if (Segurado.segurados[i].seguradoId === id) { 
                Segurado.segurados.splice(i, 1);
                return true;
            }
        }
        return false;
    }


    static carregarJSON() {
        try {
            const dados = JSON.parse(fs.readFileSync('segurados.json', 'utf8'));
            
            Segurado.segurados = [];
            for (let i = 0; i < dados.length; i++) {
                let s = dados[i];
                let novoSegurado = new Segurado(
                    s.seguradoId,
                    s.nome,
                    s.dataDeNascimento,
                    s.contacto,
                    s.morada
                );
                Segurado.segurados.push(novoSegurado);
            }

            let proximoIdCalculado;
            if (Segurado.segurados.length > 0) {
                let ids = [];
                for (let i = 0; i < Segurado.segurados.length; i++) {
                    ids.push(Number(Segurado.segurados[i].seguradoId));
                }
                let maxId = ids[0];
                for (let i = 1; i < ids.length; i++) {
                    if (ids[i] > maxId) {
                        maxId = ids[i];
                    }
                }
                proximoIdCalculado = maxId + 1;
            } else {
                proximoIdCalculado = 1;
            }
            Segurado.proximoId = proximoIdCalculado;

            console.log("segurados.json carregado!");
        } catch (error) {
            console.log("segurados.json vazio.");
            Segurado.segurados = [];
            Segurado.proximoId = 1; 
        }
    }


    static salvarJSON() {
        fs.writeFileSync('segurados.json', JSON.stringify(Segurado.segurados, null, 2));
        console.log("segurados.json salvo!");  
    }
}


module.exports = Segurado;
