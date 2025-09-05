function salvarLavagem(){
  const prefixo=document.getElementById('prefixo').value;
  const tipo=document.getElementById('tipo').value;
  const data=document.getElementById('data').value;
  db.collection('relatorios').add({
    prefixo, tipo, data, hora:new Date().toLocaleTimeString('pt-BR')
  });
  alert('Lavagem registrada');
}
function exportarPDF(tipo){ alert('Exportar PDF '+tipo); }
