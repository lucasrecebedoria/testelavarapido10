document.getElementById('toRegister')?.addEventListener('click', ()=>{
  window.location.href='register.html';
});
document.getElementById('toLogin')?.addEventListener('click', ()=>{
  window.location.href='index.html';
});

document.getElementById('loginForm')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const matricula=document.getElementById('matricula').value;
  const senha=document.getElementById('senha').value;
  const email = matricula+'@movebuss.local';
  try{
    await auth.signInWithEmailAndPassword(email, senha);
    window.location.href='dashboard.html';
  } catch(err){ alert(err.message); }
});

document.getElementById('registerForm')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const matricula=document.getElementById('matricula').value;
  const senha=document.getElementById('senha').value;
  const email=matricula+'@movebuss.local';
  try{
    await auth.createUserWithEmailAndPassword(email, senha);
    await db.collection('usuarios').doc(matricula).set({email:email, createdAt:new Date()});
    alert('Registrado com sucesso!');
    window.location.href='index.html';
  } catch(err){ alert(err.message); }
});
