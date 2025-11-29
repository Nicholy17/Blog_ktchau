/**
 * ATIVIDADE 2: MONITORAMENTO DE FROTA - LINHA 8000
 * COM ÍCONES PERSONALIZADOS DE ÔNIBUS
 */

// 🗺️ INICIALIZAÇÃO DO MAPA DE SÃO PAULO
const map = L.map('map').setView([-23.5505, -46.6333], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors | Dados simulados para demonstração'
}).addTo(map);

let markersLayer = L.layerGroup().addTo(map);

// 🎨 ÍCONES PERSONALIZADOS
// Ícone de parada (pino azul tradicional)
const iconeParada = L.icon({
    iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
    iconSize: [20, 32],
    iconAnchor: [10, 32],
    shadowSize: [30, 30],
    shadowAnchor: [10, 32]
});

// Ícone de ônibus personalizado (usando emoji/símbolo com fundo)
const iconeOnibus = L.divIcon({
    html: `
        <div style="
            background: #e74c3c; 
            color: white; 
            border: 3px solid white;
            border-radius: 50%; 
            width: 40px; 
            height: 40px; 
            display: flex; 
            align-items: center; 
            justify-content: center;
            font-size: 18px;
            font-weight: bold;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
        ">
            🚌
        </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    className: 'icone-onibus-animado'
});

// 🚏 DADOS REALISTAS DA LINHA 8000 - PARADAS PRINCIPAIS
const paradasLinha8000 = [
    { np: "Terminal Parque Dom Pedro", ed: "Centro - Rua 25 de Março", py: -23.5420, px: -46.6310 },
    { np: "Praça da Sé", ed: "Centro Histórico", py: -23.5505, px: -46.6333 },
    { np: "Viaduto do Chá", ed: "Centro - Anhangabaú", py: -23.5453, px: -46.6362 },
    { np: "Av. Paulista - Shopping Cidade", ed: "Consolação", py: -23.5630, px: -46.6540 },
    { np: "Rua Augusta", ed: "Consolação", py: -23.5560, px: -46.6600 },
    { np: "Rua da Consolação", ed: "República", py: -23.5470, px: -46.6500 },
    { np: "Largo do Arouche", ed: "República", py: -23.5410, px: -46.6450 },
    { np: "Terminal Bandeira", ed: "Centro - Rua da Bandeira", py: -23.5475, px: -46.6375 }
];

// 🚍 SIMULAÇÃO DE ÔNIBUS EM MOVIMENTO
let onibusAtivos = [
    { id: "B8001", py: -23.5430, px: -46.6320, v: 25, rota: 0, direcao: "▶️" },
    { id: "B8002", py: -23.5520, px: -46.6350, v: 30, rota: 2, direcao: "▶️" },
    { id: "B8003", py: -23.5580, px: -46.6580, v: 15, rota: 5, direcao: "◀️" },
    { id: "B8004", py: -23.5480, px: -46.6480, v: 20, rota: 3, direcao: "▶️" }
];

function iniciarMonitoramento() {
    const status = document.getElementById('statusSptrans');
    const errorDiv = document.getElementById('errorSptrans');

    status.style.display = 'block';
    status.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Atualizando posições dos ônibus...';
    errorDiv.style.display = 'none';
    
    // 🔄 ATUALIZAR POSIÇÕES DOS ÔNIBUS (simulação de movimento)
    onibusAtivos.forEach(onibus => {
        const proximaParada = (onibus.rota + 1) % paradasLinha8000.length;
        const paradaAtual = paradasLinha8000[onibus.rota];
        const proximaParadaObj = paradasLinha8000[proximaParada];
        
        // Movimentar em direção à próxima parada
        const dx = (proximaParadaObj.px - paradaAtual.px) * 0.08;
        const dy = (proximaParadaObj.py - paradaAtual.py) * 0.08;
        
        onibus.px += dx;
        onibus.py += dy;
        
        // Determinar direção baseada no movimento
        onibus.direcao = dx > 0 ? "▶️" : "◀️";
        
        // Se chegou perto da próxima parada, avança para a próxima
        const distancia = Math.sqrt(Math.pow(proximaParadaObj.px - onibus.px, 2) + Math.pow(proximaParadaObj.py - onibus.py, 2));
        if (distancia < 0.001) {
            onibus.rota = proximaParada;
        }
        
        // Velocidade variável
        onibus.v = 20 + Math.random() * 20;
    });

    // 🗺️ LIMPAR E RECRIAR MARCADORES
    markersLayer.clearLayers();

    // 📍 ADICIONAR PARADAS (Marcadores Azuis tradicionais)
    paradasLinha8000.forEach((parada, index) => {
        L.marker([parada.py, parada.px], {
            icon: iconeParada
        }).addTo(markersLayer).bindPopup(`
            <div style="text-align: center; min-width: 200px;">
                <h4 style="margin: 0; color: #667eea;">🚏 ${parada.np}</h4>
                <p style="margin: 8px 0; font-size: 14px;">${parada.ed}</p>
                <div style="background: #f0f8ff; padding: 8px; border-radius: 5px;">
                    <strong>Linha 8000</strong><br>
                    <small>Parada ${index + 1} de ${paradasLinha8000.length}</small>
                </div>
            </div>
        `);
    });

    // 🚍 ADICIONAR ÔNIBUS (Ícones personalizados de ônibus)
    onibusAtivos.forEach(onibus => {
        const paradaProxima = paradasLinha8000[onibus.rota];
        const paradaAtual = paradasLinha8000[onibus.rota];
        
        L.marker([onibus.py, onibus.px], {
            icon: iconeOnibus
        }).addTo(markersLayer).bindPopup(`
            <div style="text-align: center; min-width: 240px;">
                <div style="background: #e74c3c; color: white; padding: 10px; border-radius: 8px 8px 0 0;">
                    <h4 style="margin: 0; font-size: 16px;">${onibus.direcao} Ônibus ${onibus.id}</h4>
                </div>
                <div style="padding: 12px;">
                    <p style="margin: 5px 0; font-size: 14px;">
                        <strong>Linha 8000 - Centro</strong>
                    </p>
                    <div style="background: #fff3cd; padding: 8px; border-radius: 5px; margin: 8px 0;">
                        <strong>Velocidade: ${Math.round(onibus.v)} km/h</strong><br>
                        <small>📍 Próxima parada: ${paradaProxima.np}</small>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 12px; color: #666; margin-top: 8px;">
                        <span><i class="fas fa-road"></i> Em movimento</span>
                        <span><i class="fas fa-clock"></i> ${new Date().toLocaleTimeString()}</span>
                    </div>
                </div>
            </div>
        `);
    });

    // ✅ ATUALIZAR STATUS
    status.innerHTML = `
        <span style="color:green">
            <i class="fas fa-check-circle"></i> Mapa atualizado! 
            ${onibusAtivos.length} ônibus ativos na Linha 8000
        </span>
        <br><small style="color: #666;">Próxima atualização automática em 30 segundos</small>
    `;

    // 🎯 CENTRALIZAR MAPA NA PRIMEIRA PARADA
    if (paradasLinha8000.length > 0) {
        map.setView([paradasLinha8000[0].py, paradasLinha8000[0].px], 13);
    }
}

// 🎯 INICIAR AUTOMATICAMENTE AO CARREGAR A PÁGINA
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        iniciarMonitoramento();
        // 🔄 ATUALIZAR AUTOMATICAMENTE A CADA 30 SEGUNDOS
        setInterval(iniciarMonitoramento, 30000);
    }, 1000);
});

// 🖱️ BOTÃO DE ATUALIZAÇÃO MANUAL (já está no HTML)