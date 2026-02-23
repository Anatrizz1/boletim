    let notasSalvas = [];
        function calcularMedia() {
            const nomeAluno = document.getElementById('nomeAluno').value.trim();
            const nota1 = parseFloat(document.getElementById('nota1').value);
            const nota2 = parseFloat(document.getElementById('nota2').value);

            if (isNaN(nota1) || isNaN(nota2)) {
                alert('Por favor, insira valores válidos para as notas.');
                return;
            }

            const media = (nota1 + nota2) / 2;

            let ficha = {
                nome: nomeAluno,
                media: media
             };
            notasSalvas.push(ficha);

            const novoItem = document.createElement('li');
            //novoItem.textContent = `Nota final: ${media.toFixed(2)} 🎓`;
            if (media >=7) {
                novoItem.textContent = `${ficha.nome} - Nota final: ${media.toFixed(2)} 🎓`;
            } else if (media >= 5) {
                novoItem.textContent = `${ficha.nome} - Nota final: ${media.toFixed(2)} ⚠️`;
            } else {
                novoItem.textContent = `${ficha.nome} - Nota final: ${media.toFixed(2)} ❌`;
            }
            listaElement.appendChild(novoItem);
            document.getElementById('resultado').textContent = `A média é: ${media.toFixed(2)}`;
            const resultadoElement = document.getElementById('resultado');
        if (media >= 7) {
            resultadoElement.textContent += ' - Aprovado';
            resultadoElement.style.color = 'green';
        } else if (media >= 5) {
            resultadoElement.textContent += ' - Recuperação';
            resultadoElement.style.color = 'orange';
        } else {
            resultadoElement.textContent += ' - Reprovado';
            resultadoElement.style.color = 'red';
        }  
    }
        document.getElementById('nota2').addEventListener('keydown', function(event) {
            if (event.key === 'Enter') {
                calcularMedia();
            }
        });
        const listaElement = document.getElementById('historico');

        function calcularMediaTurma() {
            if (notasSalvas.length === 0) {
                alert('Nenhuma nota foi calculada ainda.');
                return;
            }
            let soma = 0;
            for (let i = 0; i < notasSalvas.length; i++) {
                soma += notasSalvas[i].media;
            }
            let mediaGeral = soma / notasSalvas.length;
            document.getElementById('mediaTurma').textContent = `A média da turma é: ${mediaGeral.toFixed(2)}`;
        }