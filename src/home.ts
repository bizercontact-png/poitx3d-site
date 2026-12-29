import "./home.css";

const NS = "http://www.w3.org/2000/svg";
const mesh = document.querySelector<SVGGElement>("#surface-mesh");
const menuButton = document.querySelector<HTMLButtonElement>("#menu-toggle");
const navigation = document.querySelector<HTMLElement>("#site-nav");
const year = document.querySelector<HTMLElement>("#year");

function project(u:number,v:number):[number,number,number]{
  const major=1.28,minor=.48;
  const x=(major+minor*Math.cos(v))*Math.cos(u);
  const y=(major+minor*Math.cos(v))*Math.sin(u);
  const z=minor*Math.sin(v);
  const ax=1.06,ay=-.34;
  const ry=y*Math.cos(ax)-z*Math.sin(ax);
  const rz=y*Math.sin(ax)+z*Math.cos(ax);
  const rx=x*Math.cos(ay)+rz*Math.sin(ay);
  const depth=-x*Math.sin(ay)+rz*Math.cos(ay);
  return [380+(rx-ry)*112,260+(rx+ry)*43-depth*112,depth];
}

function drawCurve(points:[number,number,number][],opacity:number,highlight:boolean):void{
  if(!mesh||points.length<2)return;
  const path=document.createElementNS(NS,"path");
  path.setAttribute("d",points.map(([x,y],i)=>`${i===0?"M":"L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" "));
  path.setAttribute("fill","none");
  path.setAttribute("stroke",highlight?"#078b79":"#83978e");
  path.setAttribute("stroke-width",highlight?"2.1":"1.25");
  path.setAttribute("stroke-opacity",opacity.toFixed(2));
  mesh.append(path);
}

function buildSurface():void{
  if(!mesh||mesh.childElementCount)return;
  const segments=96;
  const rings=13;
  const meridians=19;
  for(let j=0;j<rings;j++){
    const v=2*Math.PI*j/rings;
    const points:[number,number,number][]=[];
    for(let i=0;i<=segments;i++)points.push(project(2*Math.PI*i/segments,v));
    const depth=points.reduce((sum,p)=>sum+p[2],0)/points.length;
    drawCurve(points,.16+Math.max(0,Math.min(1,(depth+1.5)/3))*.34,j===2||j===9);
  }
  for(let j=0;j<meridians;j++){
    const u=2*Math.PI*j/meridians;
    const points:[number,number,number][]=[];
    for(let i=0;i<=segments;i++)points.push(project(u,2*Math.PI*i/segments));
    const depth=points.reduce((sum,p)=>sum+p[2],0)/points.length;
    drawCurve(points,.12+Math.max(0,Math.min(1,(depth+1.5)/3))*.25,j===3||j===12);
  }
}
buildSurface();

menuButton?.addEventListener("click",()=>{
  const open=navigation?.classList.toggle("is-open")??false;
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.setAttribute("aria-label",open?"Close menu":"Open menu");
});
navigation?.querySelectorAll<HTMLAnchorElement>("a").forEach(link=>link.addEventListener("click",()=>{
  navigation.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded","false");
}));
if(year)year.textContent=String(new Date().getFullYear());
