auth.onAuthStateChanged(user=>{
  if(!user) window.location.href='index.html';
});

document.getElementById('logoutBtn').addEventListener('click', ()=>auth.signOut());
document.getElementById('changePasswordBtn').addEventListener('click', ()=>{
  const newPass=prompt('Digite a nova senha:');
  if(newPass) auth.currentUser.updatePassword(newPass);
});

document.getElementById('lavagemForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const prefixo='55'+document.getElementById('prefixo').value;
  const tipo=document.getElementById('tipo').value;
  const data=document.getElementById('data').value;
  const hora=new Date().toLocaleTimeString('pt-BR');
  await db.collection('relatorios').add({prefixo,tipo,data,hora,createdAt:new Date(),user:auth.currentUser.email});
});

// Carregar painel de prefixos
function carregarPainel(){
  const painel=document.getElementById('painelPrefixos');
  painel.innerHTML='';
  for(let i=1;i<=559;i++){addPrefixo(painel,'55'+String(i).padStart(3,'0'));}
  for(let i=900;i<=1000;i++){addPrefixo(painel,'55'+String(i).padStart(3,'0'));}
}
function addPrefixo(container, prefixo){
  const div=document.createElement('div');
  div.textContent=prefixo;
  container.appendChild(div);
}
carregarPainel();
