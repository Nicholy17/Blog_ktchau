/**
 * ATIVIDADE 3: REGRESSÃO LINEAR
 * 
 * DADOS: Anos de estudo (X) vs Salário (y)
 * MÉTODO: Fórmula matricial β = (XᵀX)⁻¹Xᵀy
 */

// 📊 DADOS DE EXEMPLO (substitua pelos dados reais quando tiver X.txt e y.txt)
const x_vals = [1.0, 1.1, 1.2, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0];
const y_vals = [1143, 1200, 1300, 3000, 3500, 4100, 4800, 5200, 5800, 6500, 7200, 8000, 8800, 9500, 10200, 11000];

function calcularRegressao() {
    const n = x_vals.length;
    
    // 📐 CÁLCULO DOS SOMATÓRIOS
    const sumX = x_vals.reduce((a, b) => a + b, 0);
    const sumY = y_vals.reduce((a, b) => a + b, 0);
    const sumXX = x_vals.reduce((a, b) => a + b * b, 0);
    const sumXY = x_vals.reduce((a, b, i) => a + b * y_vals[i], 0);
    
    // 🧮 FÓRMULA MATRICIAL: β = (XᵀX)⁻¹Xᵀy
    const det = n * sumXX - sumX * sumX;
    const a = (sumY * sumXX - sumX * sumXY) / det; // Intercepto
    const b = (n * sumXY - sumX * sumY) / det;     // Inclinação
    
    // 📈 PREVISÕES
    const y_pred = x_vals.map(x => a + b * x);
    
    // 📊 CÁLCULO DO R² (Coeficiente de Determinação)
    const y_mean = sumY / n;
    const ss_tot = y_vals.reduce((sum, y) => sum + Math.pow(y - y_mean, 2), 0);
    const ss_res = y_vals.reduce((sum, y, i) => sum + Math.pow(y - y_pred[i], 2), 0);
    const rQuadrado = 1 - (ss_res / ss_tot);
    
    // 🎯 EXIBIÇÃO DOS RESULTADOS
    document.getElementById('resultados').style.display = 'block';
    document.getElementById('equacao').innerText = `y = ${a.toFixed(2)} + ${b.toFixed(2)}x`;
    document.getElementById('rQuadrado').innerText = rQuadrado.toFixed(4);
    document.getElementById('impactoSalario').innerText = b.toFixed(2);
    
    // 📉 GERAÇÃO DO GRÁFICO
    Plotly.newPlot('chart3', [
        {
            x: x_vals, 
            y: y_vals, 
            mode: 'markers', 
            name: 'Dados Observados', 
            marker: {
                size: 10, 
                color: '#764ba2',
                line: {
                    color: '#ffffff',
                    width: 2
                }
            }
        },
        {
            x: x_vals, 
            y: y_pred, 
            mode: 'lines', 
            name: 'Reta de Regressão', 
            line: {
                color: '#667eea', 
                width: 4,
                dash: 'solid'
            }
        }
    ], {
        title: 'Regressão Linear: Anos de Estudo vs Salário',
        xaxis: {
            title: 'Anos de Estudo',
            gridcolor: '#f0f0f0'
        },
        yaxis: {
            title: 'Salário (R$)',
            gridcolor: '#f0f0f0'
        },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: '#ffffff',
        showlegend: true,
        legend: {
            x: 0,
            y: 1,
            bgcolor: 'rgba(255,255,255,0.8)'
        }
    }, {
        responsive: true
    });
}

// Executa automaticamente ao carregar a página
document.addEventListener('DOMContentLoaded', calcularRegressao);