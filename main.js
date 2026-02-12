const prompt = require("prompt-sync")();
const Seguradora = require("./seguradora.js");
const Apolice = require("./apolice.js");
const Tomador = require("./tomador.js");
const Segurado = require("./segurado.js");

//JSON
Seguradora.carregarJSON();
Apolice.carregarJSON();
Segurado.carregarJSON();
Tomador.carregarJSON();

//tipo de seguro e periodicidade

const tipoSeguro = {
    vida: Symbol("vida"),
    casa: Symbol("casa"),
    carro: Symbol("carro")
}

const periodicidade = {
    mensal: Symbol("mensal"),
    anual: Symbol("anual")
}

//MENU PRINCIPAL + DASHBOARD:

function dashboard() {
    console.log("------------DASHBOARD------------");

    let apolicesAtivas = 0;
    let apolicesInativas = 0;

    // Contagem total de apólices
    for (let i = 0; i < Apolice.apolices.length; i++) {
        if (Apolice.apolices[i].ativo === true) {
            apolicesAtivas++;
        } else {
            apolicesInativas++;
        }
    }

    console.log("Há", apolicesAtivas, "apólices ativas.");
    console.log("Há", apolicesInativas, "apólices inativas.");
    console.log("---------------------------------");

    // Por seguradora
    for (let i = 0; i < Seguradora.seguradoras.length; i++) {
        let seguradoraNome = Seguradora.seguradoras[i].nome.toLowerCase();
        let qtdApolices = 0;
        let somaValores = 0;

        for (let j = 0; j < Apolice.apolices.length; j++) {
            if (Apolice.apolices[j].ativo === true && Apolice.apolices[j].seguradora.toLowerCase() === seguradoraNome) {
                qtdApolices++;
                somaValores += Apolice.apolices[j].valorSegurado;
            }
        }

        let valorMedio;
        if (qtdApolices > 0) {
            valorMedio = (somaValores / qtdApolices).toFixed(2) + "€";
        } else {
            valorMedio = "0€";
        }
        console.log("Seguradora:", Seguradora.seguradoras[i].nome, ", Apólices ativas:", qtdApolices, ", Valor médio segurado:", valorMedio);
    }

    console.log("---------------------------------");

    // Por tipo de seguro
    let tipos = ["vida", "casa", "carro"];
    for (let t = 0; t < tipos.length; t++) {
        let tipoAtual = tipos[t];
        let qtdApolices = 0;
        let somaValores = 0;

        for (let j = 0; j < Apolice.apolices.length; j++) {
            if (Apolice.apolices[j].ativo === true && Apolice.apolices[j].tipoSeguro === tipoAtual) {
                qtdApolices++;
                somaValores += Apolice.apolices[j].valorSegurado;
            }
        }

        let valorMedio;
        if (qtdApolices > 0) {
            valorMedio = (somaValores / qtdApolices).toFixed(2) + "€";
        } else {
            valorMedio = "0€";
        }
        console.log("Tipo:", tipoAtual, ", Apólices ativas:", qtdApolices, ", Valor médio segurado:", valorMedio);
    }
}


dashboard();



let opcaoPrincipal = 0;
while (opcaoPrincipal !== 7) {
    console.log("--------MENU---------");
    console.log("1-Gerir Apólices"); 
    console.log("2-Gerir Seguradoras");
    console.log("3-Gerir Segurados");
    console.log("4-Gerir Tomadores");
    console.log("5-Relatórios"); 
    console.log("6-Mostrar Dashboard")
    console.log("7-Sair");
    opcaoPrincipal = parseInt(prompt("Escolha uma opção do Menu:"));

    switch (opcaoPrincipal) {
        case 1:
            menuGerirApolices();
            break;
        case 2:
            menuGerirSeguradoras();
            break;
        case 3:
            menuGerirSegurados();
            break;
        case 4:
            menuGerirTomadores();
            break;
        case 5:
            menuRelatorios();
            break;
        case 6:
            dashboard();
            break;
        case 7:
            console.log("Adeus!");
            Seguradora.salvarJSON();
            Apolice.salvarJSON();
            Segurado.salvarJSON();  
            Tomador.salvarJSON(); 
            break;
        default:
            console.log('Opção inválida.');
            break;
    }
}

//Menu Gerir Seguradoras


function inserirSeguradoras() {
    let validacoes = false;
    
    while (!validacoes) {
        // valida se o ID existe
        let idValido = false;
        let id;
        
        while (!idValido) {
            // gera ID automaticamente
            id = Seguradora.proximoId++;
            let existeId = false;

            for (let i = 0; i < Seguradora.seguradoras.length; i++) {
                if (Seguradora.seguradoras[i].seguradoraId === id) {
                    existeId = true;
                    break;
                }
            }
            
            if (existeId) {
                console.log("Já existe este ID, a gerar outro.");
            } else {
                idValido = true;
            }
        }

        // valida nome 
        let nomeValido = false;
        let nome;
        
        while (!nomeValido) {
            nome = prompt("Nome: ").trim();  
            
            if (nome.length === 0) {         
                console.log("Nome obrigatório, não pode estar vazio.");
                continue;                    
            }
            
            let nomeExiste = false;

            for (let i = 0; i < Seguradora.seguradoras.length; i++) {
                if (Seguradora.seguradoras[i].nome.toLowerCase().trim() === nome.toLowerCase().trim()) {
                    nomeExiste = true;
                    break;
                }
            }

            if (nomeExiste) {
                console.log("Já existe esta seguradora.");
            } else {
                nomeValido = true;
            }
        }

        // valida contacto
        let contactoValido = false;
        let contacto;
        while (!contactoValido) {
            let contactoInput = prompt("Contacto: ").trim();
            
            if (contactoInput.length === 0) {
                console.log("Contacto obrigatório.");
                continue;
            }
            
            contacto = parseInt(contactoInput);
            if (!isNaN(contacto)) {
                contactoValido = true;
            } else {
                console.log("Contacto deve ser número.");
            }
        }

        // valida morada  
        let moradaValida = false;
        let morada;
        while (!moradaValida) {
            morada = prompt("Morada: ").trim();
            
            if (morada.length === 0) {
                console.log("Morada obrigatória.");
            } else {
                moradaValida = true;
            }
        }

        const novaSeguradora = new Seguradora(
            id,
            nome,
            contacto,
            morada
        );

        novaSeguradora.Inserir();
        Seguradora.salvarJSON();
        console.log("Seguradora criada!");
        validacoes = true;
    }

    Seguradora.Listar();
}



function listarSeguradoras(){
    
    let opcao = 0;
    
    while (opcao !== 3) {
        console.log("--------Listar Seguradoras---------");
        console.log("1-Ver por ID"); 
        console.log("2-Ver todas as seguradoras");
        console.log("3-Sair");
        opcao = parseInt(prompt("Escolha uma opção do Menu:"));

        switch (opcao) {
            case 1:
                let id = parseInt(prompt("ID da seguradora: "));
                let encontrado = false;
    
                for (let i = 0; i < Seguradora.seguradoras.length; i++) {
        
                        if (Seguradora.seguradoras[i].seguradoraId === id) {
                        console.log(Seguradora.seguradoras[i]);
                        encontrado = true;
                        break;
                    }
                }
    
                if (!encontrado) {
                    console.log("Não existe seguradora com esse ID.");
                }
                break;
            
            case 2:
                console.log("--------Seguradoras com apólices ativas---------");
                let encontrouSeguradora = false;
                
                for (let i = 0; i < Seguradora.seguradoras.length; i++) {
                    let nomeSeguradora = Seguradora.seguradoras[i].nome.toLowerCase();
                    let temApoliceAtiva = false;
                    
                     for (let j = 0; j < Apolice.apolices.length; j++) { 
                        if (Apolice.apolices[j].ativo === true && Apolice.apolices[j].seguradora.toLowerCase() === nomeSeguradora) {
                            temApoliceAtiva = true;
                            break;
                        }
                    }
                    
                    //if (temApoliceAtiva === true) {
                        encontrouSeguradora = true;
                        console.log(Seguradora.seguradoras[i]);
                    //}
                }
                
                if (encontrouSeguradora === false) {
                    console.log("Nenhuma seguradora com apólice ativa encontrada.");
                }
                break;
            case 3:
                break;              
            default:
                console.log('Opção inválida.');
                break;
        }
    } 
}


function atualizarSeguradoras() {
    let validacoes = false;
    
    while (!validacoes) {
        // valida se o ID existe
        let idValido = false;
        let atualizarID;
        
        while (!idValido) {
            let idInput = prompt("Qual o ID da Seguradora que deseja atualizar?").trim();
            
            if (idInput.length === 0) {
                console.log("ID obrigatório.");
                continue;
            }
            
            atualizarID = parseInt(idInput);
            if (isNaN(atualizarID)) {
                console.log("ID deve ser número.");
                continue;
            }
            
            let existeID = false;

            for (let i = 0; i < Seguradora.seguradoras.length; i++) {
                if (Seguradora.seguradoras[i].seguradoraId === atualizarID) {
                    existeID = true;
                    break;
                }
            }
            
            if (!existeID) {
                console.log("Não existe seguradora com este ID, insira outro.");
            } else {
                idValido = true;
            }
        }

        // valida novo nome
        let nomeValido = false;
        let novoNome;
        while (!nomeValido) {
            novoNome = prompt("Novo nome: ").trim();
            
            if (novoNome.length === 0) {
                console.log("Nome obrigatório.");
            } else {
                nomeValido = true;
            }
        }

        // valida novo contacto
        let contactoValido = false;
        let novoContacto;
        while (!contactoValido) {
            let contactoInput = prompt("Novo contacto: ").trim();
            
            if (contactoInput.length === 0) {
                console.log("Contacto obrigatório.");
                continue;
            }
            
            novoContacto = parseInt(contactoInput);
            if (!isNaN(novoContacto)) {
                contactoValido = true;
            } else {
                console.log("Contacto deve ser número.");
            }
        }

        // valida nova morada
        let moradaValida = false;
        let novaMorada;
        while (!moradaValida) {
            novaMorada = prompt("Nova morada: ").trim();
            
            if (novaMorada.length === 0) {
                console.log("Morada obrigatória.");
            } else {
                moradaValida = true;
            }
        }

        let novosDados = {
            nome: novoNome,
            contacto: novoContacto,
            morada: novaMorada
        };

        Seguradora.Atualizar(atualizarID, novosDados);
        Seguradora.salvarJSON();
        console.log("Seguradora atualizada!");
        validacoes = true;
    }

    Seguradora.Listar();
}



function removerSeguradoras() {
    let remover = false;

    while (!remover) {

        let removerID = parseInt(prompt("Qual o ID da Seguradora que deseja remover?"));
        let existeID = false;
        let temApolicesAtivas = false;

        // verifica se a seguradora existe
        for (let i = 0; i < Seguradora.seguradoras.length; i++) {  
            if (removerID === Seguradora.seguradoras[i].seguradoraId) {  
                existeID = true;
                
                // verificação de apólices ativas
                let nomeSeguradora = Seguradora.seguradoras[i].nome.toLowerCase();  
                
                for (let j = 0; j < Apolice.apolices.length; j++) {
                    if (Apolice.apolices[j].seguradora.toLowerCase() === nomeSeguradora && Apolice.apolices[j].ativo === true) {
                        temApolicesAtivas = true;
                        break; 
                    }
                }
                
                break;  
            }
        }
        
        if (!existeID) {
            console.log("Não existe seguradora com esse Id");

        } else if (temApolicesAtivas) {
            console.log("Esta seguradora tem apólices ativas então não pode ser removida.");

        } else {
                Seguradora.Remover(removerID);  
                Seguradora.salvarJSON();        
                remover = true;
                console.log("Seguradora removida");
        } 
    }    

    Seguradora.Listar();  
}

function ativarInativarSeguradora() {
    let operacaoConcluida = false;

    while (!operacaoConcluida) {
        let id = parseInt(prompt("ID da seguradora: "));
        let seguradoraEncontrada = null;

        // procura seguradora
        for (let i = 0; i < Seguradora.seguradoras.length; i++) {
            if (Seguradora.seguradoras[i].seguradoraId === id) {
                seguradoraEncontrada = Seguradora.seguradoras[i];
                break;
            }
        }

        if (seguradoraEncontrada === null) {
            console.log("Não existe seguradora com esse ID.");
            return;
        }

        console.log("Estado atual:", seguradoraEncontrada.ativo ? "ATIVA" : "INATIVA");
        console.log("1 - Ativar seguradora");
        console.log("2 - Inativar seguradora");

        let opcao = prompt("Escolha: ");

        if (opcao === "1") {
            if (seguradoraEncontrada.ativo === true) {
                console.log("A seguradora já está ativa.");
            } else {
                seguradoraEncontrada.ativo = true;
                Seguradora.salvarJSON();
                console.log("Seguradora ativada com sucesso!");
            }
            operacaoConcluida = true;

        } else if (opcao === "2") {
            if (seguradoraEncontrada.ativo === false) {
                console.log("A seguradora já está inativa.");
            } else {
                seguradoraEncontrada.ativo = false;
                Seguradora.salvarJSON();
                console.log("Seguradora inativada com sucesso!");
            }
            operacaoConcluida = true;

        } else {
            console.log("Opção inválida.");
        }
    }

    Seguradora.Listar();
}

function menuGerirSeguradoras() {
    let opcao = 0;
    
    while (opcao !== 6) {
        console.log("--------Gerir Seguradoras---------");
        console.log("1-Inserir"); 
        console.log("2-Procurar por ID e Listar");
        console.log("3-Atualizar");
        console.log("4-Ativar/Inativar");
        console.log("5-Remover");
        console.log("6-Sair");
        opcao = parseInt(prompt("Escolha uma opção do Menu:"));

        switch (opcao) {
            case 1:
                inserirSeguradoras();
                break;
            case 2:
                listarSeguradoras();
                break;
            case 3:
                atualizarSeguradoras();
                break;
            case 4:
                ativarInativarSeguradora();
                break;
            case 5:
                removerSeguradoras();
                break;
            case 6:
                break;               
            default:
                console.log('Opção inválida.');
                break;
        }
    }
}

//MENU GERIR TOMADORES

function inserirTomadores() {
    let validacoes = false;
    
    while (!validacoes) {
        // valida se o ID existe 
        let idValido = false;
        let id;
        
        while (!idValido) {
            // gera ID automaticamente
            id = Tomador.proximoId++;
            let existeId = false;

            for (let i = 0; i < Tomador.tomadores.length; i++) {
                if (Tomador.tomadores[i].tomadorId === id) {
                    existeId = true;
                    break;
                }
            }
            
            if (existeId) {
                console.log("Já existe este ID, a gerar outro.");
            } else {
                idValido = true;
            }
        }
        
        // valida nome
        let nomeValido = false;
        let nome;
        while (!nomeValido) {
            nome = prompt("Nome:").trim();
            
            if (nome.length === 0) {
                console.log("Nome obrigatório.");
            } else {
                nomeValido = true;
            }
        }

        // valida data nascimento
        let dataValida = false;
        let dataNascimento;
        while (!dataValida) {
            dataNascimento = prompt("Data de Nascimento aaaa-mm-dd:").trim();
            
            if (dataNascimento.length === 0) {
                console.log("Data de nascimento obrigatória.");
                continue;
            }
            
            // valida formato aaaa-mm-dd
            let regexData = /^\d{4}-\d{2}-\d{2}$/;
            if (regexData.test(dataNascimento)) {
                dataValida = true;
            } else {
                console.log("Formato inválido. Use: aaaa-mm-dd");
            }
        }

        // valida contacto
        let contactoValido = false;
        let contacto;
        while (!contactoValido) {
            let contactoInput = prompt("Contacto: ").trim();
            
            if (contactoInput.length === 0) {
                console.log("Contacto obrigatório.");
                continue;
            }
            
            contacto = parseInt(contactoInput);
            if (!isNaN(contacto)) {
                contactoValido = true;
            } else {
                console.log("Contacto deve ser número.");
            }
        }

        // valida morada
        let moradaValida = false;
        let morada;
        while (!moradaValida) {
            morada = prompt("Morada: ").trim();
            
            if (morada.length === 0) {
                console.log("Morada obrigatória.");
            } else {
                moradaValida = true;
            }
        }

        const novoTomador = new Tomador(
            id,
            nome,
            dataNascimento,
            contacto,
            morada
        );
        
        novoTomador.Inserir();
        Tomador.salvarJSON();
        console.log("Tomador criado!");
        validacoes = true;
    }
    
    Tomador.Listar();
}


function listarTomadores(){
    
    let opcao = 0;
    
    while (opcao !== 3) {
        console.log("--------Listar Tomadores---------");
        console.log("1-Ver por ID"); 
        console.log("2-Ver todos os tomadores");
        console.log("3-Sair");
        opcao = parseInt(prompt("Escolha uma opção do Menu:"));

        switch (opcao) {
            case 1:
                let id = parseInt(prompt("ID do tomador: "));
                let encontrado = false;
    
                for (let i = 0; i < Tomador.tomadores.length; i++) {
        
                    if (Tomador.tomadores[i].tomadorId === id) {
                        console.log(Tomador.tomadores[i]);
                        encontrado = true;
                        break;
                    }
                }
    
                if (!encontrado) {
                    console.log("Não existe tomador com esse ID.");
                }
                break;
            
            case 2:
                console.log("--------Tomadores com apólices ativas---------");
                let encontrouTomador = false;
                
                for (let i = 0; i < Tomador.tomadores.length; i++) {
                    let temApoliceAtiva = false;
                    
                    for (let j = 0; j < Apolice.apolices.length; j++) {
                        if (Apolice.apolices[j].ativo === true && Apolice.apolices[j].tomador === Tomador.tomadores[i].nome) {
                            temApoliceAtiva = true;
                            break;
                        }
                    }
                    
                    //if (temApoliceAtiva === true) {
                        encontrouTomador = true;
                        console.log(Tomador.tomadores[i]);
                    //}
                }
                
                if (encontrouTomador === false) {
                    console.log("Nenhum tomador com apólice ativa encontrado.");
                }
                break;
            case 3:
                break;              
            default:
                console.log('Opção inválida.');
                break;
        }
    } 
}

function atualizarTomadores() {
    let validacoes = false;
    
    while (!validacoes) {
        // valida se o ID existe
        let idValido = false;
        let atualizarID;
        
        while (!idValido) {
            let idInput = prompt("Qual o ID do Tomador que deseja atualizar?").trim();
            
            if (idInput.length === 0) {
                console.log("ID obrigatório.");
                continue;
            }
            
            atualizarID = parseInt(idInput);
            if (isNaN(atualizarID)) {
                console.log("ID deve ser número.");
                continue;
            }
            
            let existeID = false;

            for (let i = 0; i < Tomador.tomadores.length; i++) {
                if (Tomador.tomadores[i].tomadorId === atualizarID) {
                    existeID = true;
                    break;
                }
            }
            
            if (!existeID) {
                console.log("Não existe tomador com este ID, insira outro.");
            } else {
                idValido = true;
            }
        }

        // valida novo nome
        let nomeValido = false;
        let novoNome;
        while (!nomeValido) {
            novoNome = prompt("Novo nome: ").trim();
            
            if (novoNome.length === 0) {
                console.log("Nome obrigatório.");
            } else {
                nomeValido = true;
            }
        }

        // valida nova data nascimento
        let dataValida = false;
        let novaData;
        while (!dataValida) {
            novaData = prompt("Nova Data de Nascimento aaaa-mm-dd:").trim();
            
            if (novaData.length === 0) {
                console.log("Data de nascimento obrigatória.");
                continue;
            }
            
            // valida formato aaaa-mm-dd
            let regexData = /^\d{4}-\d{2}-\d{2}$/;
            if (regexData.test(novaData)) {
                dataValida = true;
            } else {
                console.log("Formato inválido. Use: aaaa-mm-dd");
            }
        }

        // valida novo contacto
        let contactoValido = false;
        let novoContacto;
        while (!contactoValido) {
            let contactoInput = prompt("Novo contacto: ").trim();
            
            if (contactoInput.length === 0) {
                console.log("Contacto obrigatório.");
                continue;
            }
            
            novoContacto = parseInt(contactoInput);
            if (!isNaN(novoContacto)) {
                contactoValido = true;
            } else {
                console.log("Contacto deve ser número.");
            }
        }

        // valida nova morada
        let moradaValida = false;
        let novaMorada;
        while (!moradaValida) {
            novaMorada = prompt("Nova morada: ").trim();
            
            if (novaMorada.length === 0) {
                console.log("Morada obrigatória.");
            } else {
                moradaValida = true;
            }
        }

        let novosDados = {
            nome: novoNome,
            dataDeNascimento: novaData,
            contacto: novoContacto,
            morada: novaMorada
        };

        Tomador.Atualizar(atualizarID, novosDados);
        Tomador.salvarJSON();
        console.log("Tomador atualizado!");
        validacoes = true;
    }

    Tomador.Listar();
}



function removerTomadores() {
    let remover = false;

    while (!remover) {

        let removerID = parseInt(prompt("Qual o ID do Tomador que deseja remover?"));
        let existeID = false;
        let temApolicesAtivas = false;

        // verifica se o tomador existe
        for (let i = 0; i < Tomador.tomadores.length; i++) {  
            if (removerID === Tomador.tomadores[i].tomadorId) {  
                existeID = true;
                
                // verificação de apólices ativas
                let nomeTomador = Tomador.tomadores[i].nome;  
                
                for (let j = 0; j < Apolice.apolices.length; j++) {
                    if (Apolice.apolices[j].tomador === nomeTomador && Apolice.apolices[j].ativo === true) {
                        temApolicesAtivas = true;
                        break; 
                    }
                }
                
                break;  
            }
        }
        
        if (!existeID) {
            console.log("Não existe tomador com esse ID");

        } else if (temApolicesAtivas) {
            console.log("Não pode remover: existem apólices ativas vinculadas a este tomador.");

        } else {
                Tomador.Remover(removerID);  
                Tomador.salvarJSON();        
                remover = true;
                console.log("Tomador removido com sucesso!");
        } 
    }    

    Tomador.Listar();
}


function menuGerirTomadores() {
    let opcao = 0;
    
    while (opcao !== 5) {
        console.log("--------Gerir Tomadores---------");
        console.log("1-Inserir"); 
        console.log("2-Procurar por ID e Listar");
        console.log("3-Atualizar");
        console.log("4-Remover");
        console.log("5-Sair");
        opcao = parseInt(prompt("Escolha uma opção do Menu:"));

        switch (opcao) {
            case 1:
                inserirTomadores();
                break;
            case 2:
                listarTomadores();
                break;
            case 3:
                atualizarTomadores();
                break;
            case 4:
                removerTomadores();
                break;
            case 5:
                break;               
            default:
                console.log('Opção inválida.');
                break;
        }
    }
}

//MENU GERIR SEGURADOS

function inserirSegurados() {
    let validacoes = false;
    
    while(!validacoes) {
        // valida se o ID existe 
        let idValido = false;
        let id;
        
        while(!idValido) {
            id = Segurado.proximoId++;
            let existeId = false;

            for (let i = 0; i < Segurado.segurados.length; i++) {
                if (Segurado.segurados[i].seguradoId === id) {
                    existeId = true;
                    break;
                }
            }
            
            if (existeId) {
                console.log("Já existe este ID, insira outro.");
            } else {
                idValido = true;
            }
        }
        
        // valida nome
        let nomeValido = false;
        let nome;
        while (!nomeValido) {
            nome = prompt("Nome:").trim();
            
            if (nome.length === 0) {
                console.log("Nome obrigatório.");
            } else {
                nomeValido = true;
            }
        }

        // valida data nascimento
        let dataValida = false;
        let dataNascimento;
        while (!dataValida) {
            dataNascimento = prompt("Data de Nascimento aaaa-mm-dd:").trim();
            
            if (dataNascimento.length === 0) {
                console.log("Data de nascimento obrigatória.");
                continue;
            }
            
            // valida formato aaaa-mm-dd
            let regexData = /^\d{4}-\d{2}-\d{2}$/;
            if (regexData.test(dataNascimento)) {
                dataValida = true;
            } else {
                console.log("Formato inválido. Use: aaaa-mm-dd");
            }
        }

        // valida contacto
        let contactoValido = false;
        let contacto;
        while (!contactoValido) {
            let contactoInput = prompt("Contacto: ").trim();
            
            if (contactoInput.length === 0) {
                console.log("Contacto obrigatório.");
                continue;
            }
            
            contacto = parseInt(contactoInput);
            if (!isNaN(contacto)) {
                contactoValido = true;
            } else {
                console.log("Contacto deve ser número.");
            }
        }

        // valida morada
        let moradaValida = false;
        let morada;
        while (!moradaValida) {
            morada = prompt("Morada: ").trim();
            
            if (morada.length === 0) {
                console.log("Morada obrigatória.");
            } else {
                moradaValida = true;
            }
        }

        const novoSegurado = new Segurado(
            id,
            nome,
            dataNascimento,
            contacto,
            morada
        );
        
        novoSegurado.Inserir();
        Segurado.salvarJSON();
        console.log("Segurado criado!");
        validacoes = true;
    }
    
    Segurado.Listar();
}


function listarSegurados(){
    
    let opcao = 0;
    
    while (opcao !== 3) {
        console.log("--------Listar Segurados---------");
        console.log("1-Ver por ID"); 
        console.log("2-Ver todos os segurados");
        console.log("3-Sair");
        opcao = parseInt(prompt("Escolha uma opção do Menu:"));

        switch (opcao) {
            case 1:
                let id = parseInt(prompt("ID do segurado: "));
                let encontrado = false;
    
                for (let i = 0; i < Segurado.segurados.length; i++) {
        
                    if (Segurado.segurados[i].seguradoId === id) {
                        console.log(Segurado.segurados[i]);
                        encontrado = true;
                        break;
                    }
                }
    
                if (!encontrado) {
                    console.log("Não existe segurado com esse ID.");
                }
                
                break;
            
            case 2:
                console.log("--------Segurados com apólices ativas---------");
                let encontrouSeg = false;
                
                for (let i = 0; i < Segurado.segurados.length; i++) {
                    let temApoliceAtiva = false;
                    
                    for (let j = 0; j < Apolice.apolices.length; j++) {
                        if (Apolice.apolices[j].ativo === true && 
                            Apolice.apolices[j].segurado === Segurado.segurados[i].nome) {
                            temApoliceAtiva = true;
                            break;
                        }
                    }
                    
                    //if (temApoliceAtiva === true) {
                        encontrouSeg = true;
                        console.log(Segurado.segurados[i]);
                    //}
                }
                
                if (encontrouSeg === false) {
                    console.log("Nenhum segurado com apólice ativa encontrado.");
                }
                
                break;

            case 3:
                break;              
            default:
                console.log('Opção inválida.');
                break;
        }
    } 
}

function atualizarSegurados() {
    let validacoes = false;
    
    while (!validacoes) {
        // valida se o ID existe
        let idValido = false;
        let atualizarID;
        
        while (!idValido) {
            let idInput = prompt("Qual o ID do Segurado que deseja atualizar?").trim();
            
            if (idInput.length === 0) {
                console.log("ID obrigatório.");
                continue;
            }
            
            atualizarID = parseInt(idInput);
            if (isNaN(atualizarID)) {
                console.log("ID deve ser número.");
                continue;
            }
            
            let existeID = false;

            for (let i = 0; i < Segurado.segurados.length; i++) {
                if (Segurado.segurados[i].seguradoId === atualizarID) {
                    existeID = true;
                    break;
                }
            }
            
            if (!existeID) {
                console.log("Não existe segurado com este ID, insira outro.");
            } else {
                idValido = true;
            }
        }

        // valida novo nome
        let nomeValido = false;
        let novoNome;
        while (!nomeValido) {
            novoNome = prompt("Novo nome: ").trim();
            
            if (novoNome.length === 0) {
                console.log("Nome obrigatório.");
            } else {
                nomeValido = true;
            }
        }

        // valida nova data nascimento
        let dataValida = false;
        let novaData;
        while (!dataValida) {
            novaData = prompt("Nova data de Nascimento aaaa-mm-dd:").trim();
            
            if (novaData.length === 0) {
                console.log("Data de nascimento obrigatória.");
                continue;
            }
            
            // valida formato aaaa-mm-dd
            let regexData = /^\d{4}-\d{2}-\d{2}$/;
            if (regexData.test(novaData)) {
                dataValida = true;
            } else {
                console.log("Formato inválido. Use: aaaa-mm-dd");
            }
        }

        // valida novo contacto
        let contactoValido = false;
        let novoContacto;
        while (!contactoValido) {
            let contactoInput = prompt("Novo contacto: ").trim();
            
            if (contactoInput.length === 0) {
                console.log("Contacto obrigatório.");
                continue;
            }
            
            novoContacto = parseInt(contactoInput);
            if (!isNaN(novoContacto)) {
                contactoValido = true;
            } else {
                console.log("Contacto deve ser número.");
            }
        }

        // valida nova morada
        let moradaValida = false;
        let novaMorada;
        while (!moradaValida) {
            novaMorada = prompt("Nova morada: ").trim();
            
            if (novaMorada.length === 0) {
                console.log("Morada obrigatória.");
            } else {
                moradaValida = true;
            }
        }

        let novosDados = {
            nome: novoNome,
            dataDeNascimento: novaData,
            contacto: novoContacto,
            morada: novaMorada
        };

        Segurado.Atualizar(atualizarID, novosDados);
        Segurado.salvarJSON();
        console.log("Segurado atualizado!");
        validacoes = true;
    }

    Segurado.Listar();
}



function removerSegurados() {
    let remover = false;

    while (!remover) {

        let removerID = parseInt(prompt("Qual o ID do Segurado que deseja remover?"));
        let existeID = false;
        let temApolicesAtivas = false;

        // verifica se o segurado existe
        for (let i = 0; i < Segurado.segurados.length; i++) {  
            if (removerID === Segurado.segurados[i].seguradoId) {  
                existeID = true;
                
                // verificação de apólices ativas
                let nomeSegurado = Segurado.segurados[i].nome;  
                
                for (let j = 0; j < Apolice.apolices.length; j++) {
                    if (Apolice.apolices[j].segurado === nomeSegurado && Apolice.apolices[j].ativo === true) {
                        temApolicesAtivas = true;
                        break; 
                    }
                }
                
                break;  
            }
        }
        
        if (!existeID) {
            console.log("Não existe segurado com esse ID");

        } else if (temApolicesAtivas) {
            console.log("Não pode remover: existem apólices ativas vinculadas a este segurado.");

        } else {
                Segurado.Remover(removerID);  
                Segurado.salvarJSON();        
                remover = true;
                console.log("Segurado removido com sucesso!");
        } 
    }    

    Segurado.Listar();
}


function menuGerirSegurados() {
    let opcao = 0;
    
    while (opcao !== 5) {
        console.log("--------Gerir Segurados---------");
        console.log("1-Inserir"); 
        console.log("2-Procurar por ID e Listar");
        console.log("3-Atualizar");
        console.log("4-Remover");
        console.log("5-Sair");
        opcao = parseInt(prompt("Escolha uma opção do Menu:"));

        switch (opcao) {
            case 1: inserirSegurados(); break;
            case 2: listarSegurados(); break;
            case 3: atualizarSegurados(); break;
            case 4: removerSegurados(); break;
            case 5: break;
            default: console.log('Opção inválida.'); break;
        }
    }
}

//MENU GERIR APÓLICES

function inserirApolices() {
    let validacoes = false;

    while (!validacoes) {
        // Gera ID único automaticamente
        let idValido = false;
        let id;
        
        while (!idValido) {
            id = Apolice.proximoId++;
            let existeId = false;

            for (let i = 0; i < Apolice.apolices.length; i++) {
                if (Apolice.apolices[i].apoliceId === id) {
                    existeId = true;
                    break;
                }
            }
            
            if (!existeId) {
                idValido = true;
            }
        }

        // Valida seguradora
        let seguradoraValida = false;
        let seguradoraInput;
        
        while (!seguradoraValida) {
            seguradoraInput = prompt("Seguradora:").trim();
            
            if (seguradoraInput.length === 0) {
                console.log("Seguradora obrigatória.");
                continue;
            }
            
            seguradoraInput = seguradoraInput.toLowerCase().trim();
            let existeSeguradora = false;

            for (let i = 0; i < Seguradora.seguradoras.length; i++) {
                if (Seguradora.seguradoras[i].nome.toLowerCase().trim() === seguradoraInput) {
                    existeSeguradora = true;
                    break;
                }
            }

            if (!existeSeguradora) {
                console.log("Seguradora não existe. Escolha uma existente.");
            } else {
                seguradoraValida = true;
            }
        }

        // Valida tipo de seguro
        let tipoValido = false;
        let tipoInput;
        
        while (!tipoValido) {
            tipoInput = prompt("Seguro de vida, casa ou carro:").trim();
            
            if (tipoInput.length === 0) {
                console.log("Tipo de seguro obrigatório.");
                continue;
            }
            
            tipoInput = tipoInput.toLowerCase().trim();
            if (tipoInput === "vida" || tipoInput === "casa" || tipoInput === "carro") {
                tipoValido = true;
            } else {
                console.log("Tipo inválido. Insira: vida, casa ou carro.");
            }
        }

        // Valida tomador
        let tomadorValido = false;
        let tomadorInput;
        
        while (!tomadorValido) {
            tomadorInput = prompt("Nome do Tomador:").trim();
            
            if (tomadorInput.length === 0) {
                console.log("Tomador obrigatório.");
                continue;
            }
            
            let existeTomador = false;

            for (let i = 0; i < Tomador.tomadores.length; i++) {
                if (Tomador.tomadores[i].nome.toLowerCase().trim() === tomadorInput.toLowerCase().trim()) {
                    existeTomador = true;
                    break;
                }
            }

            if (!existeTomador) {
                console.log("Tomador não existe. Crie primeiro ou insira outro.");
            } else {
                tomadorValido = true;
            }
        }

        // Valida segurado
        let seguradoValido = false;
        let seguradoInput;
        
        while (!seguradoValido) {
            seguradoInput = prompt("Nome do Segurado:").trim();
            
            if (seguradoInput.length === 0) {
                console.log("Segurado obrigatório.");
                continue;
            }
            
            let existeSegurado = false;

            for (let i = 0; i < Segurado.segurados.length; i++) {
                if (Segurado.segurados[i].nome.toLowerCase().trim() === seguradoInput.toLowerCase().trim()) {
                    existeSegurado = true;
                    break;
                }
            }

            if (!existeSegurado) {
                console.log("Segurado não existe. Crie primeiro ou insira outro.");
            } else {
                seguradoValido = true;
            }
        }

        // Valor segurado 
        let valorSeguradoValido = false;
        let valorSegurado;
        
        while (!valorSeguradoValido) {
            let valorInput = prompt("Valor do seguro:").trim();
            
            if (valorInput.length === 0) {
                console.log("Valor do seguro obrigatório.");
                continue;
            }
            
            valorSegurado = parseFloat(valorInput);
            if (!isNaN(valorSegurado) && valorSegurado > 0) {
                valorSeguradoValido = true;
            } else {
                console.log("Valor do seguro deve ser número maior que 0.");
            }
        }

        // Valor prémio 
        let valorPremioValido = false;
        let valorPremio;
        
        while (!valorPremioValido) {
            let premioInput = prompt("Valor do prémio:").trim();
            
            if (premioInput.length === 0) {
                console.log("Valor do prémio obrigatório.");
                continue;
            }
            
            valorPremio = parseFloat(premioInput);
            if (!isNaN(valorPremio) && valorPremio > 0) {
                valorPremioValido = true;
            } else {
                console.log("Valor do prémio deve ser número maior que 0.");
            }
        }

        // Periodicidade 
        let periodicidadeValida = false;
        let periodicidade;
        
        while (!periodicidadeValida) {
            periodicidade = prompt("Periodicidade (mensal/anual):").trim();
            
            if (periodicidade.length === 0) {
                console.log("Periodicidade obrigatória.");
                continue;
            }
            
            periodicidade = periodicidade.toLowerCase().trim();
            if (periodicidade === "mensal" || periodicidade === "anual") {
                periodicidadeValida = true;
            } else {
                console.log("Periodicidade inválida. Insira: mensal ou anual.");
            }
        }

        // Estado 
        let estadoValido = false;
        let ativo;
        
        while (!estadoValido) {
            let estado = prompt("Estado (ativo/inativo):").trim();
            
            if (estado.length === 0) {
                console.log("Estado obrigatório.");
                continue;
            }
            
            estado = estado.toLowerCase().trim();
            if (estado === "ativo") {
                ativo = true;
                estadoValido = true;
            } else if (estado === "inativo") {
                ativo = false;
                estadoValido = true;
            } else {
                console.log("Insira: ativo ou inativo.");
            }
        }

        // Cria e insere apólice
        const novaApolice = new Apolice(
            id,
            seguradoraInput,
            tipoInput,
            tomadorInput,
            seguradoInput,
            valorSegurado,
            valorPremio,
            periodicidade,
            ativo
        );

        novaApolice.Inserir();
        Apolice.salvarJSON();
        console.log("Apólice criada com sucesso!");
        validacoes = true;
    }

    Apolice.Listar();
}


function listarApolices(){
    
    let opcao = 0;
    
    while (opcao !== 3) {
        console.log("--------Listar Apólices---------");
        console.log("1-Ver por ID"); 
        console.log("2-Ver todas as apólices");
        console.log("3-Sair");
        opcao = parseInt(prompt("Escolha uma opção do Menu:"));

        switch (opcao) {
            case 1:
                let id = parseInt(prompt("ID da Apólice: "));
                let encontrado = false;
    
                for (let i = 0; i < Apolice.apolices.length; i++) {
        
                    if (Apolice.apolices[i].apoliceId === id) {
                        console.log(Apolice.apolices[i]);
                        encontrado = true;
                        break;
                    }
                }
    
                if (!encontrado) {
                    console.log("Não existe apólice com esse ID.");
                }
                break;
            case 2:
                Apolice.Listar();
                break;
            case 3:
                break;              
            default:
                console.log('Opção inválida.');
                break;
        }
    } 
}

function atualizarApolices() {
    let validacoes = false;
    
    while (!validacoes) {
        // valida se o ID da apólice existe
        let idValido = false;
        let atualizarID;
        
        while (!idValido) {
            let idInput = prompt("ID da Apólice a atualizar: ").trim();
            
            if (idInput.length === 0) {
                console.log("ID obrigatório.");
                continue;
            }
            
            atualizarID = parseInt(idInput);
            if (isNaN(atualizarID)) {
                console.log("ID deve ser número.");
                continue;
            }
            
            let existeID = false;

            for (let i = 0; i < Apolice.apolices.length; i++) {
                if (Apolice.apolices[i].apoliceId === atualizarID) {
                    existeID = true;
                    break;
                }
            }
            
            if (!existeID) {
                console.log("Não existe apólice com este ID, insira outro.");
            } else {
                idValido = true;
            }
        }

        // valida seguradora
        let seguradoraValida = false;
        let seguradora;
        
        while (!seguradoraValida) {
            let seguradoraInput = prompt("Seguradora: ").trim();
            
            if (seguradoraInput.length === 0) {
                console.log("Seguradora obrigatória.");
                continue;
            }
            
            seguradora = seguradoraInput.toLowerCase().trim();
            let seguradoraExiste = false;

            for (let i = 0; i < Seguradora.seguradoras.length; i++) {
                if (Seguradora.seguradoras[i].nome.toLowerCase().trim() === seguradora) {
                    seguradoraExiste = true;
                    break;
                }
            }
            
            if (!seguradoraExiste) {
                console.log("Esta seguradora não existe, insira outra.");
            } else {
                seguradoraValida = true;
            }
        }

        // valida tipo de seguro
        let tipoValido = false;
        let tipoSeguro;
        
        while (!tipoValido) {
            let tipoInput = prompt("Tipo de seguro (vida/casa/carro): ").trim();
            
            if (tipoInput.length === 0) {
                console.log("Tipo de seguro obrigatório.");
                continue;
            }
            
            tipoInput = tipoInput.toLowerCase().trim();
            if (tipoInput === "vida" || tipoInput === "casa" || tipoInput === "carro") {
                tipoSeguro = tipoInput;
                tipoValido = true;
            } else {
                console.log("Tipo inválido. Insira: vida, casa ou carro.");
            }
        }

        // valida tomador
        let tomadorValido = false;
        let tomador;
        
        while (!tomadorValido) {
            tomador = prompt("Nome do Tomador: ").trim();
            
            if (tomador.length === 0) {
                console.log("Tomador obrigatório.");
                continue;
            }
            
            let tomadorExiste = false;

            for (let i = 0; i < Tomador.tomadores.length; i++) {
                if (Tomador.tomadores[i].nome.toLowerCase().trim() === tomador.toLowerCase().trim()) {
                    tomadorExiste = true;
                    break;
                }
            }
            
            if (!tomadorExiste) {
                console.log("Tomador não existe. Crie primeiro ou insira outro nome.");
            } else {
                tomadorValido = true;
            }
        }

        // valida segurado
        let seguradoValido = false;
        let segurado;
        
        while (!seguradoValido) {
            segurado = prompt("Nome do Segurado: ").trim();
            
            if (segurado.length === 0) {
                console.log("Segurado obrigatório.");
                continue;
            }
            
            let seguradoExiste = false;

            for (let i = 0; i < Segurado.segurados.length; i++) {
                if (Segurado.segurados[i].nome.toLowerCase().trim() === segurado.toLowerCase().trim()) {
                    seguradoExiste = true;
                    break;
                }
            }
            
            if (!seguradoExiste) {
                console.log("Segurado não existe. Crie primeiro ou insira outro nome.");
            } else {
                seguradoValido = true;
            }
        }

        // valor segurado
        let valorSeguradoValido = false;
        let valorSegurado;
        
        while (!valorSeguradoValido) {
            let valorInput = prompt("Valor segurado: ").trim();
            
            if (valorInput.length === 0) {
                console.log("Valor segurado obrigatório.");
                continue;
            }
            
            valorSegurado = parseFloat(valorInput);
            if (!isNaN(valorSegurado) && valorSegurado > 0) {
                valorSeguradoValido = true;
            } else {
                console.log("Valor deve ser número maior que 0.");
            }
        }

        // valor prémio
        let valorPremioValido = false;
        let valorPremio;
        
        while (!valorPremioValido) {
            let premioInput = prompt("Valor prémio: ").trim();
            
            if (premioInput.length === 0) {
                console.log("Valor prémio obrigatório.");
                continue;
            }
            
            valorPremio = parseFloat(premioInput);
            if (!isNaN(valorPremio) && valorPremio > 0) {
                valorPremioValido = true;
            } else {
                console.log("Valor do prémio deve ser número maior que 0.");
            }
        }

        // periodicidade
        let periodicidadeValida = false;
        let periodicidade;
        
        while (!periodicidadeValida) {
            let periodicidadeInput = prompt("Periodicidade (mensal/anual): ").trim();
            
            if (periodicidadeInput.length === 0) {
                console.log("Periodicidade obrigatória.");
                continue;
            }
            
            periodicidade = periodicidadeInput.toLowerCase().trim();
            if (periodicidade === "mensal" || periodicidade === "anual") {
                periodicidadeValida = true;
            } else {
                console.log("Insira: mensal ou anual.");
            }
        }

        // estado
        let estadoValido = false;
        let ativo;
        
        while (!estadoValido) {
            let estadoInput = prompt("Estado (ativo/inativo): ").trim();
            
            if (estadoInput.length === 0) {
                console.log("Estado obrigatório.");
                continue;
            }
            
            let estado = estadoInput.toLowerCase().trim();
            if (estado === "ativo") {
                ativo = true;
                estadoValido = true;
            } else if (estado === "inativo") {
                ativo = false;
                estadoValido = true;
            } else {
                console.log("Insira: ativo ou inativo.");
            }
        }

        // atualiza
        let novosDados = {
            seguradora: seguradora,
            tipoSeguro: tipoSeguro,
            tomador: tomador,
            segurado: segurado,
            valorSegurado: valorSegurado,
            valorPremio: valorPremio,
            periodicidade: periodicidade,
            ativo: ativo
        };

        Apolice.Atualizar(atualizarID, novosDados);
        Apolice.salvarJSON();
        console.log("Apólice atualizada com sucesso!");
        validacoes = true;
    }

    Apolice.Listar();
}

function ativarInativarApolice() {
    let operacaoConcluida = false;

    while (!operacaoConcluida) {
        let id = parseInt(prompt("ID da apólice: "));
        let apoliceEncontrada = null;

        // procura apólice
        for (let i = 0; i < Apolice.apolices.length; i++) {
            if (Apolice.apolices[i].apoliceId === id) {
                apoliceEncontrada = Apolice.apolices[i];
                break;
            }
        }

        if (apoliceEncontrada === null) {
            console.log("Não existe apólice com esse ID.");
            return;
        }

        console.log("Estado atual:", apoliceEncontrada.ativo ? "ATIVA" : "INATIVA");
        console.log("1 - Ativar apólice");
        console.log("2 - Inativar apólice");

        let opcao = prompt("Escolha: ");

        if (opcao === "1") {
            if (apoliceEncontrada.ativo === true) {
                console.log("A apólice já está ativa.");
            } else {
                apoliceEncontrada.ativo = true;
                Apolice.salvarJSON();
                console.log("Apólice ativada com sucesso!");
            }
            operacaoConcluida = true;

        } else if (opcao === "2") {
            if (apoliceEncontrada.ativo === false) {
                console.log("A apólice já está inativa.");
            } else {
                apoliceEncontrada.ativo = false;
                Apolice.salvarJSON();
                console.log("Apólice inativada com sucesso!");
            }
            operacaoConcluida = true;

        } else {
            console.log("Opção inválida.");
        }
    }

    Apolice.Listar();
}

/*function removerApolices() { // fazer validações aqui
    let removerID = parseInt(prompt("Qual o ID da Apolice que deseja remover?"));

    // validação igual ao removerSeguradora
    if (Apolice.apolices.some(a => a.apoliceId === removerID && a.ativo === true)) {
        return console.log("Não pode remover: apólice ativa.");
    }

    if (Apolice.Remover(removerID)) {
        Apolice.salvarJSON();
        console.log("Apólice removida com sucesso!");
    } else {
        console.log("Não existe apólice com esse Id");
    }

    Apolice.Listar();
}
*/


function menuGerirApolices() {
    let opcao = 0;
    
    while (opcao !== 5) {
        console.log("--------Gerir Apólices---------");
        console.log("1-Inserir"); 
        console.log("2-Procurar por ID e Listar");
        console.log("3-Atualizar");
        console.log("4-Ativar/Inativar");
        /*console.log("4-Remover");*/
        console.log("5-Sair");
        opcao = parseInt(prompt("Escolha uma opção do Menu:"));

        switch (opcao) {
            case 1:
                inserirApolices();
                break;
            case 2:
                listarApolices();
                break;
            case 3:
                atualizarApolices();
                break;
            /*case 4:
                removerApolices();
                break;*/
            case 4:
                ativarInativarApolice();
                break;
            case 5:
                break;               
            default:
                console.log('Opção inválida.');
                break;
        }
    }
}

//Menu Relatorios

function relApolicesPremios(){
    console.log("1-Por Seguradora");
    console.log("2-Por Tipo");
    
    let opcao = parseInt(prompt("Opção: "));  

    if (opcao === 1) {
        // por seguradora
        for (let i = 0; i < Seguradora.seguradoras.length; i++) {
            let seguradoraNome = Seguradora.seguradoras[i].nome.toLowerCase();
            let totalSeguradora = 0;
            
            console.log("\nSeguradora:", Seguradora.seguradoras[i].nome);
            
            for (let j = 0; j < Apolice.apolices.length; j++) {
                if (Apolice.apolices[j].ativo === true && Apolice.apolices[j].seguradora.toLowerCase() === seguradoraNome) {
                    let premioAnual;
                    
                    if (Apolice.apolices[j].periodicidade === "mensal") {
                        premioAnual = Apolice.apolices[j].valorPremio * 12;
                    } else {
                        premioAnual = Apolice.apolices[j].valorPremio;
                    }
                    
                    console.log("Apólice", Apolice.apolices[j].apoliceId, "Tomador:", Apolice.apolices[j].tomador, "Prémio anual:", premioAnual.toFixed(2) + "€");  
                    totalSeguradora += premioAnual;
                }
            }
            console.log("Total seguradora:", totalSeguradora.toFixed(2) + "€"); 
        }
        
    } else if (opcao === 2) {
        // por tipo
        let tipos = ["vida", "casa", "carro"];
        
        for (let t = 0; t < tipos.length; t++) {
            let tipo = tipos[t];
            let totalTipo = 0;
            
            console.log("\nTipo:", tipo);
            
            for (let j = 0; j < Apolice.apolices.length; j++) {
                if (Apolice.apolices[j].ativo === true && 
                    Apolice.apolices[j].tipoSeguro === tipo) {
                    
                    let premioAnual;
                    if (Apolice.apolices[j].periodicidade === "mensal") {
                        premioAnual = Apolice.apolices[j].valorPremio * 12;
                    } else {
                        premioAnual = Apolice.apolices[j].valorPremio;
                    }
                    
                    console.log("Apólice", Apolice.apolices[j].apoliceId, 
                               "Seguradora:", Apolice.apolices[j].seguradora,
                               "Prémio anual:", premioAnual.toFixed(2) + "€");  
                    totalTipo += premioAnual;
                }
            }
            console.log("Total tipo:", totalTipo.toFixed(2) + "€");  
        }
    }
}

function calcularIdade(dataNascimento) {
    let hoje = new Date();
    let nascimento = new Date(dataNascimento + 'T00:00:00');
    
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    let mes = hoje.getMonth() - nascimento.getMonth();
    
    // Se ainda não fez anos este ano
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }
    
    return idade;
}

function relEntidades(){
    //tomadores com apólices ativas
    for (let i = 0; i < Tomador.tomadores.length; i++) {
        let temApoliceAtiva = false;
        
        // Verifica se o tomador tem apólice ativa
        for (let j = 0; j < Apolice.apolices.length; j++) {
            if (Apolice.apolices[j].ativo === true && Apolice.apolices[j].tomador === Tomador.tomadores[i].nome) {
                temApoliceAtiva = true;
                break;
            }
        }
        
        if (temApoliceAtiva) {
            let tomador = Tomador.tomadores[i];
            let idade = calcularIdade(tomador.dataDeNascimento);
            console.log("TOMADOR- ");
            console.log("Nome:", tomador.nome);
            console.log("Idade:", idade, "anos");
            console.log("Contacto:", tomador.contacto);
            console.log("Morada:", tomador.morada);
        }
    }

    //segurados com apólices ativas 
    for (let i = 0; i < Segurado.segurados.length; i++) {
        let temApoliceAtiva = false;
        
        // Verifica se este segurado tem apólice ativa
        for (let j = 0; j < Apolice.apolices.length; j++) {
            if (Apolice.apolices[j].ativo === true && Apolice.apolices[j].segurado === Segurado.segurados[i].nome) {
                temApoliceAtiva = true;
                break;
            }
        }
        
        if (temApoliceAtiva) {
            let segurado = Segurado.segurados[i];
            let idade = calcularIdade(segurado.dataDeNascimento);
            console.log("SEGURADO- ");
            console.log("Nome:", segurado.nome);
            console.log("Idade:", idade, "anos");
            console.log("Contacto:", segurado.contacto);
            console.log("Morada:", segurado.morada);
        }
    }
}

function menuRelatorios() {
    let opcao = 0;
    
    while (opcao !== 3) {
        console.log("--------Relatórios---------");
        console.log("1-Apólices e Prémios"); 
        console.log("2-Entidades");
        console.log("3-Sair");
        opcao = parseInt(prompt("Escolha uma opção do Menu:"));

        switch (opcao) {
            case 1:
                relApolicesPremios();
                break;
            case 2:
                relEntidades();
                break;
            case 3:
                break;           
            default:
                console.log('Opção inválida.');
                break;
        }
    }
}


