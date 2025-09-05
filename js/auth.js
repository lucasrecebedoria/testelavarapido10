function login(){
  const matricula=document.getElementById('matricula').value;
  const senha=document.getElementById('senha').value;
  const email=matricula+'@movebuss.local';
  auth.signInWithEmailAndPassword(email, senha).then(()=>{
    window.location='dashboard.html';
  }).catch(alert);
}
function register(){
  const matricula=document.getElementById('matricula').value;
  const senha=document.getElementById('senha').value;
  const email=matricula+'@movebuss.local';
  auth.createUserWithEmailAndPassword(email, senha).then(()=>{
    db.collection('usuarios').doc(matricula).set({matricula:matricula});
    alert('Usuário registrado');
    window.location='index.html';
  }).catch(alert);
}
function logout(){auth.signOut().then(()=>window.location='index.html');}
function alterarSenha(){
  const nova=prompt('Nova senha:');
  if(nova) auth.currentUser.updatePassword(nova).then(()=>alert('Senha alterada'));
}
