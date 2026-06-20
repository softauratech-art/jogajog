
function toggleDark(){
  document.body.classList.toggle('dark');
}
function toast(message){
  const existing = document.querySelector('.toast');
  if(existing) existing.remove();
  const div = document.createElement('div');
  div.className='toast';
  div.textContent=message;
  Object.assign(div.style,{
    position:'fixed',left:'50%',bottom:'22px',transform:'translateX(-50%)',
    background:'#04261d',color:'#fff',padding:'12px 16px',borderRadius:'999px',
    fontWeight:'800',boxShadow:'0 14px 35px rgba(0,0,0,.22)',zIndex:'9999'
  });
  document.body.appendChild(div);
  setTimeout(()=>div.remove(),2200);
}
function fakeProgress(){
  toast('Prototype action preview');
}
