const fs = require('fs');


class Tomador {
    static tomadores = [];
    static proximoId = 1;


    constructor(tomadorId, nome, dataDeNascimento, contacto, morada) {
        this.tomadorId = tomadorId;
        this.nome = nome;
        this.dataDeNascimento = dataDeNascimento;
        this.contacto = contacto;
        this.morada = morada;
    }


    Inserir() {
        Tomador.tomadores.push(this);
        Tomador.proximoId++;
    }


    static Listar() {
        console.log(Tomador.tomadores);
    }


    static Atualizar(id, novosDados) {
        for (let i = 0; i < Tomador.tomadores.length; i++) {
            if (Tomador.tomadores[i].tomadorId === id) {
                Tomador.tomadores[i].nome = novosDados.nome;
                Tomador.tomadores[i].dataDeNascimento = novosDados.dataDeNascimento;
                Tomador.tomadores[i].contacto = novosDados.contacto;
                Tomador.tomadores[i].morada = novosDados.morada;
                return true;
            }
        }
        return false;
    }


    static Remover(id) {
        for (let i = 0; i < Tomador.tomadores.length; i++) {
            if (Tomador.tomadores[i].tomadorId === id) {
                Tomador.tomadores.splice(i, 1);
                return true;
            }
        }
        return false;
    }


    static carregarJSON() {
        try {
            const dados = JSON.parse(fs.readFileSync('tomadores.json', 'utf8'));
            
            Tomador.tomadores = [];
            for (let i = 0; i < dados.length; i++) {
                let t = dados[i];
                let novoTomador = new Tomador(
                    t.tomadorId,
                    t.nome,
                    t.dataDeNascimento,
                    t.contacto,
                    t.morada
                );
                Tomador.tomadores.push(novoTomador);
            }

            let proximoIdCalculado;
            if (Tomador.tomadores.length > 0) {
                let ids = [];
                for (let i = 0; i < Tomador.tomadores.length; i++) {
                    ids.push(Number(Tomador.tomadores[i].tomadorId));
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
            Tomador.proximoId = proximoIdCalculado;

            console.log("tomadores.json carregado!");
        } catch (error) {
            console.log("tomadores.json vazio.");
            Tomador.tomadores = [];
            Tomador.proximoId = 1; 
        }
    }


    static salvarJSON() {
        fs.writeFileSync('tomadores.json', JSON.stringify(Tomador.tomadores, null, 2));
        console.log("tomadores.json salvo!");
    }
}


module.exports = Tomador;
