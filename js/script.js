document.addEventListener("DOMContentLoaded", function(){
    const formTarefa = document.getElementById('formTarefa');
    const listaTarefas = document.getElementById('listaTarefas');
    const tarefasExistentes = document.querySelector(".tarefasExistentes");
    const fSituacao = document.getElementById('filtroSituacao');
    const fCategoria = document.getElementById('filtroCategoria');

    let vetorTarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

    function salvarDados(){
        localStorage.setItem("tarefas", JSON.stringify(vetorTarefas));
    }

    function filtrarTarefas(tarefa){

        if(fSituacao.value == "1" && tarefa.situacao == true){
            return false;
        }

        if(fSituacao.value == "2" && tarefa.situacao == false){
            return false;
        }

        if(fCategoria.value != "0" && tarefa.categoria != fCategoria.value){
            return false;
        }

        return true;
    }

    fSituacao.addEventListener('change', function(e){
        exibirTarefas();
    });

    fCategoria.addEventListener('change', function(e){
        exibirTarefas();
    });

    const excluirTarefa = function excluirTarefa(e){
        let tarefaID = e.target.id;
        let recebeR = 0;

        for(let r = 0; r < vetorTarefas.length; r++){
            if(vetorTarefas[r].id == tarefaID){
                recebeR = r;
                break;
            }
        }
        vetorTarefas.splice(recebeR,1);
        salvarDados();
        exibirTarefas();
    }

    function exibirTarefas(){

        if(vetorTarefas.length == 0 && document.getElementById('semTarefa') == null){
            let addTexto = document.createElement('p');
            
            addTexto.setAttribute("id", "semTarefa");
            addTexto.textContent = "Nenhuma tarefa está cadastrada";
            
            tarefasExistentes.appendChild(addTexto);
        }else{
            if(vetorTarefas.length > 0 && document.getElementById('semTarefa') != null){
                document.getElementById('semTarefa').remove();
            }
        }
        
        listaTarefas.innerHTML = "";

        for(let r = 0; r < vetorTarefas.length; r++){
            const addLi = document.createElement('li');
            const botaoExcluir = document.createElement('button');
            const botaoConcluir = document.createElement('button');
            const vetorPosicao = vetorTarefas[r];
            let status;

            if(filtrarTarefas(vetorPosicao) == false){
                continue;
            }

            botaoExcluir.setAttribute("id", vetorTarefas[r].id);
            botaoConcluir.setAttribute("id", vetorTarefas[r].id);

            if(vetorPosicao.situacao == false){
                status = "Pendente";
            }else{
                status = "Concluida";
            }

            addLi.textContent = vetorPosicao.descricao + " \u2022 " + 
            vetorPosicao.categoria + " Prioridade: " + vetorPosicao.prioridade + " " + 
            vetorPosicao.prazo + " " + status;
            let image = document.createElement("img");
            image.src = "imagens/lixeira.svg";
            image.alt = "icone lixo";
            image.classList.add("icone")
            botaoExcluir.appendChild(image);

            if(vetorPosicao.situacao == false){
                botaoConcluir.textContent = "Concluir";
            }else{
                botaoConcluir.textContent = "Desmarcar";
            }

            listaTarefas.appendChild(addLi);
            addLi.appendChild(botaoConcluir);
            addLi.appendChild(botaoExcluir);

            botaoExcluir.addEventListener("click", excluirTarefa);
            botaoConcluir.addEventListener("click", function(e){
                
                if(vetorPosicao.situacao == false){
                    vetorPosicao.situacao = true;
                }else{
                    vetorPosicao.situacao = false;
                }
                    salvarDados();
                    exibirTarefas();
            });
        }
    }

    exibirTarefas();

    formTarefa.addEventListener('submit', function(e){
        e.preventDefault();

        const descricao = document.getElementById('descricao').value;
        const categoria = document.getElementById('categoria').value;
        const prioridade = document.getElementById('prioridade').value;
        const prazo = document.getElementById('prazo').value;
        const idTarefa = crypto.randomUUID();

        const objetoTarefa = {
            descricao: descricao,
            categoria: categoria,
            prioridade: prioridade,
            prazo: prazo,
            situacao: false,
            id: idTarefa
        }
        
        vetorTarefas.push(objetoTarefa);
        salvarDados();
        exibirTarefas();
        formTarefa.reset();
    });
});