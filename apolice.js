const fs = require('fs');


class Apolice {
    static apolices = [];
    static proximoId = 1;


    constructor(
        apoliceId,
        seguradora,
        tipoSeguro,
        tomador,
        segurado,
        valorSegurado,
        valorPremio,
        periodicidade,
        ativo
    ) {
        this.apoliceId = apoliceId;
        this.seguradora = seguradora;
        this.tipoSeguro = tipoSeguro;
        this.tomador = tomador;
        this.segurado = segurado;
        this.valorSegurado = valorSegurado;
        this.valorPremio = valorPremio;
        this.periodicidade = periodicidade;
        this.ativo = ativo;
    }


    // Inserir no padrão que incrementa automaticamente o ID
    Inserir() {
        Apolice.apolices.push(this);
        Apolice.proximoId++;
    }


    getPremioAnual() {
        const valor = Number(this.valorPremio) || 0;
        const per = String(this.periodicidade || "").toLowerCase();
        let resultado;
        if (per === "mensal") {
            resultado = valor * 12;
        } else {
            resultado = valor;
        }
        return resultado;
    }


    static Listar() {
        console.log(Apolice.apolices);
    }


    static Atualizar(id, novosDados) {
        for (let i = 0; i < Apolice.apolices.length; i++) {
            if (Apolice.apolices[i].apoliceId === id) {
                Apolice.apolices[i].seguradora = novosDados.seguradora;
                Apolice.apolices[i].tipoSeguro = novosDados.tipoSeguro;
                Apolice.apolices[i].tomador = novosDados.tomador;
                Apolice.apolices[i].segurado = novosDados.segurado;
                Apolice.apolices[i].valorSegurado = novosDados.valorSegurado;
                Apolice.apolices[i].valorPremio = novosDados.valorPremio;
                Apolice.apolices[i].periodicidade = novosDados.periodicidade;
                Apolice.apolices[i].ativo = novosDados.ativo;
                return true;
            }
        }
        return false;
    }


    static Remover(id) {
        for (let i = 0; i < Apolice.apolices.length; i++) {
            if (Apolice.apolices[i].apoliceId === id) {
                Apolice.apolices.splice(i, 1);
                return true;
            }
        }
        return false;
    }


    static carregarJSON() {
        try {
            const dados = JSON.parse(fs.readFileSync('apolices.json', 'utf8'));
            
            Apolice.apolices = [];
            for (let i = 0; i < dados.length; i++) {
                let a = dados[i];
                let novaApolice = new Apolice(
                    a.apoliceId,
                    a.seguradora,
                    a.tipoSeguro,
                    a.tomador,
                    a.segurado,
                    a.valorSegurado,
                    a.valorPremio,
                    a.periodicidade,
                    a.ativo
                );
                Apolice.apolices.push(novaApolice);
            }

            let proximoIdCalculado;
            if (Apolice.apolices.length > 0) {
                let ids = [];
                for (let i = 0; i < Apolice.apolices.length; i++) {
                    ids.push(Number(Apolice.apolices[i].apoliceId));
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
            Apolice.proximoId = proximoIdCalculado;

            console.log("apolices.json carregado!");
        } catch (error) {
            console.log("apolices.json vazio.");
            Apolice.apolices = [];
            Apolice.proximoId = 1;
        }
    }


    static salvarJSON() {
        fs.writeFileSync('apolices.json', JSON.stringify(Apolice.apolices, null, 2));
        console.log("apolices.json salvo!");
    }
}


module.exports = Apolice;

