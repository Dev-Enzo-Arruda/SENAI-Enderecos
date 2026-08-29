const form = document.getElementById('formulario');
const enderecos = document.getElementById('enderecos');

// 1. Carrega os dados salvos no LocalStorage ao abrir a página
let listaEnderecos = JSON.parse(localStorage.getItem('enderecos')) || [];
renderizarTabela();

function renderizarTabela() {
    enderecos.innerHTML = '';
    listaEnderecos.forEach(item => {
        enderecos.innerHTML += `
        <tr>
            <td>${item.cep}</td>
            <td>${item.rua}</td>
            <td>${item.bairro}</td>
            <td>${item.cidade}</td>
            <td>${item.uf}</td>
            <td>${item.numero}</td>
            <td>${item.complemento}</td>
        </tr>`;
    });
}

function meu_callback(conteudo) {
    if (!("erro" in conteudo)) {
        document.getElementById('rua').value = conteudo.logradouro;
        document.getElementById('bairro').value = conteudo.bairro;
        document.getElementById('cidade').value = conteudo.localidade;
        document.getElementById('uf').value = conteudo.uf;
    } else {
        form.reset();
        alert("CEP não encontrado.");
    }
}

function pesquisacep(valor) {
    var cep = valor.replace(/\D/g, '');

    if (cep != "") {
        var validacep = /^[0-9]{8}$/;

        if (validacep.test(cep)) {
            document.getElementById('rua').value = "...";
            document.getElementById('bairro').value = "...";
            document.getElementById('cidade').value = "...";
            document.getElementById('uf').value = "...";

            var script = document.createElement('script');
            script.src = 'https://viacep.com.br/ws/' + cep + '/json/?callback=meu_callback';
            document.body.appendChild(script);
        } else {
            form.reset();
            alert("Formato de CEP inválido.");
        }
    } else {
        form.reset();
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (form.cep.value.trim() === '' || form.numero.value.trim() === '') {
        alert('Preencha os campos obrigatórios!');
        return;
    }

    const complementoTexto = form.complemento.value.trim() === '' ? '-' : form.complemento.value;

    // 2. Cria o objeto do novo endereço
    const novoEndereco = {
        cep: form.cep.value,
        rua: form.rua.value,
        bairro: form.bairro.value,
        cidade: form.cidade.value,
        uf: form.uf.value,
        numero: form.numero.value,
        complemento: complementoTexto
    };

    // 3. Salva no array e grava no LocalStorage
    listaEnderecos.push(novoEndereco);
    localStorage.setItem('enderecos', JSON.stringify(listaEnderecos));

    // 4. Atualiza a tabela na tela
    renderizarTabela();

    form.reset();
    form.classList.add('oculto');
});

// 5. Limpa a tabela visualmente e apaga o LocalStorage
function limparTabela() {
    listaEnderecos = [];
    localStorage.removeItem('enderecos');
    renderizarTabela();
}

function exportarCSV() {
    if (listaEnderecos.length === 0) {
        alert('Não há endereços para exportar.');
        return;
    }

    const colunas = [
        ['CEP', 'cep'],
        ['Rua', 'rua'],
        ['Bairro', 'bairro'],
        ['Cidade', 'cidade'],
        ['UF', 'uf'],
        ['Número', 'numero'],
        ['Complemento', 'complemento']
    ];

    const escaparCampo = (valor) => {
        const textoOriginal = String(valor ?? '');
        const texto = /^[=+\-@]/.test(textoOriginal) ? `'${textoOriginal}` : textoOriginal;
        return `"${texto.replace(/"/g, '""')}"`;
    };

    const linhas = [
        colunas.map(([titulo]) => escaparCampo(titulo)).join(';'),
        ...listaEnderecos.map((endereco) =>
            colunas.map(([, chave]) => escaparCampo(endereco[chave])).join(';')
        )
    ];

    const conteudo = '\uFEFF' + linhas.join('\r\n');
    const arquivo = new Blob([conteudo], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'enderecos.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
// --- LÓGICA DO MODO ESCURO ---
const btnTema = document.getElementById('btn-tema');

// Aplica o tema salvo assim que a página carrega
if (localStorage.getItem('tema') === 'escuro') {
    document.body.classList.add('dark-mode');
    if (btnTema) btnTema.textContent = '☀️ Modo Claro';
}

function alternarTema() {
    document.body.classList.toggle('dark-mode');
    const ehEscuro = document.body.classList.contains('dark-mode');
    
    if (btnTema) {
        btnTema.textContent = ehEscuro ? '☀️ Modo Claro' : '🌙 Modo Escuro';
    }
    
    // Salva a preferência do usuário
    localStorage.setItem('tema', ehEscuro ? 'escuro' : 'claro');
}