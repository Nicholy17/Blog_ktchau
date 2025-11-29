/**
 * ATIVIDADE 1: COTAÇÃO DO DÓLAR - MARÇO/2016
 * 
 * FUNÇÃO: buscarDadosDolar()
 * OBJETIVO: Consulta API do Banco Central e gera gráfico
 * DATA ESPECÍFICA: 03/2016 (conforme instruções)
 */

async function buscarDadosDolar() {
    // Data fixa conforme solicitado: Março de 2016
    const ano = "2016";
    const mes = "03";
    const ultimoDia = new Date(ano, mes, 0).getDate(); // Calcula último dia do mês
    
    const loading = document.getElementById('loading1');
    loading.style.display = 'block';

    // 🔗 CONSTRUÇÃO DA URL DA API
    const dtInicio = `'${mes}/01/${ano}'`;
    const dtFim = `'${mes}/${ultimoDia}/${ano}'`;
    const url = `https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoDolarPeriodo(dataInicial=@dataInicial,dataFinalCotacao=@dataFinalCotacao)?@dataInicial=${dtInicio}&@dataFinalCotacao=${dtFim}&$top=100&$format=json`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        
        // 🗂️ PROCESSAMENTO DOS DADOS
        const cotacoesMap = {};
        data.value.forEach(d => {
            const dataFormatada = new Date(d.dataHoraCotacao);
            const dia = dataFormatada.getDate();
            cotacoesMap[dia] = d.cotacaoCompra;
        });

        // 📈 PREENCHIMENTO DE LACUNAS (GAP FILLING)
        let datas = [], valores = [], ultimoVal = null;
        for(let i = 1; i <= ultimoDia; i++) {
            let val = cotacoesMap[i];
            if(val) ultimoVal = val;      // Mantém último valor válido
            else val = ultimoVal;         // Preenche com último valor conhecido
            
            if(val) {
                datas.push(`${i.toString().padStart(2,'0')}/${mes}/${ano}`);
                valores.push(val);
            }
        }

        if(valores.length === 0) throw new Error("Sem dados para o período.");

        // 📊 GERAÇÃO DO GRÁFICO
        Plotly.newPlot('chart1', [{
            x: datas, 
            y: valores, 
            type: 'scatter', 
            mode: 'lines+markers',
            name: 'Dólar Comercial', 
            line: {color: '#667eea', width: 3}, 
            marker: {color: '#764ba2', size: 6}
        }], { 
            title: `Cotação do Dólar - Março/2016`, 
            xaxis: {
                title: 'Dias do Mês',
                tickangle: -45
            },
            yaxis: {
                title: 'Valor em R$'
            }
        }, {responsive: true});

    } catch (e) { 
        alert("Erro ao carregar dados: " + e.message); 
    } 
    finally { 
        loading.style.display = 'none'; 
    }
}

// Executa automaticamente ao carregar a página
document.addEventListener('DOMContentLoaded', buscarDadosDolar);