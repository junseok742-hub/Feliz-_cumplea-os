// PERSONALIZA AQUÍ: escribe el nombre entre las comillas
const NOMBRE = "";
document.getElementById("nombre").textContent = NOMBRE;

const intro=document.getElementById("intro"), c=document.querySelector("canvas"), x=c.getContext("2d");
let piezas=[];
function medir(){c.width=innerWidth;c.height=innerHeight}
addEventListener("resize",medir);medir();
function confeti(){
  const col=["#ec8fa6","#93d3cc","#f2c66d","#a9c98f","#b9a6d3"];
  piezas=Array.from({length:90},(_,i)=>({x:Math.random()*c.width,y:Math.random()*c.height-c.height,v:.6+Math.random()*1.4,a:Math.random()*6,c:col[i%5]}));
  (function cae(){
    x.clearRect(0,0,c.width,c.height);
    for(const p of piezas){
      p.y+=p.v;p.a+=.03;p.x+=Math.sin(p.a)*.5;
      if(p.y>c.height){p.y=-10;p.x=Math.random()*c.width}
      x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-3,-2,7,4);x.restore();
    }
    requestAnimationFrame(cae);
  })();
}
intro.addEventListener("click",()=>{
  intro.classList.add("abre");
  boton.hidden=false;
  musica.play().catch(()=>{});
  setTimeout(()=>{document.body.classList.remove("cerrado");confeti()},1200);
},{once:true});
const ob=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&e.target.classList.add("ver")),{threshold:.1});
document.querySelectorAll(".rev").forEach(e=>ob.observe(e));

// Música
const musica=document.getElementById("musica"), boton=document.getElementById("sonido");
musica.volume=0.6;
boton.addEventListener("click",()=>musica.paused?musica.play():musica.pause());
musica.addEventListener("play",()=>boton.textContent="🔊");
musica.addEventListener("pause",()=>boton.textContent="🔇");
