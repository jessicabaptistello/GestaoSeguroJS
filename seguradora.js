const fs = require('fs');


class Seguradora {
    static seguradoras = [];
    static proximoId = 1;


    constructor(seguradoraId, nome, contacto, morada, ativo = true) {
        this.seguradoraId = seguradoraId;
        this.nome = nome;
        this.contacto = contacto;
        this.morada = morada;
        this.ativo = ativo;
    }


    Inserir() {
        Seguradora.seguradoras.push(this);
        Seguradora.proximoId++;
    }


    static Listar() {
        console.log(Seguradora.seguradoras);
    }


    static Atualizar(id, novosDados) {
        for (let i = 0; i < Seguradora.seguradoras.length; i++) {
            if (Seguradora.seguradoras[i].seguradoraId === id) {
                Seguradora.seguradoras[i].nome = novosDados.nome;
                Seguradora.seguradoras[i].contacto = novosDados.contacto;
                Seguradora.seguradoras[i].morada = novosDados.morada;
                return true;
            }
        }
        return false;
    }


    static Remover(id) {
        for (let i = 0; i < Seguradora.seguradoras.length; i++) {
            if (Seguradora.seguradoras[i].seguradoraId === id) {
                Seguradora.seguradoras.splice(i, 1);
                return true;
            }
        }
        return false;
    }


    static carregarJSON() {
        try {
            const dados = JSON.parse(fs.readFileSync('seguradoras.json', 'utf8'));
            
            Seguradora.seguradoras = [];
            for (let i = 0; i < dados.length; i++) {
                let s = dados[i];
                let novaSeguradora = new Seguradora(
                    s.seguradoraId,
                    s.nome,
                    s.contacto,
                    s.morada,
                    s.ativo
                );
                Seguradora.seguradoras.push(novaSeguradora);
            }

            let proximoIdCalculado;
            if (Seguradora.seguradoras.length > 0) {
                let ids = [];
                for (let i = 0; i < Seguradora.seguradoras.length; i++) {
                    ids.push(Number(Seguradora.seguradoras[i].seguradoraId));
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
            Seguradora.proximoId = proximoIdCalculado;

            console.log("seguradoras.json carregado!");
        } catch (error) {
            console.log("seguradoras.json vazio.");
            Seguradora.seguradoras = [];
            Seguradora.proximoId = 1;
        }
    }


    static salvarJSON() {
        fs.writeFileSync('seguradoras.json', JSON.stringify(Seguradora.seguradoras, null, 2));
        console.log("seguradoras.json salvo!");
    }
}


module.exports = Seguradora;