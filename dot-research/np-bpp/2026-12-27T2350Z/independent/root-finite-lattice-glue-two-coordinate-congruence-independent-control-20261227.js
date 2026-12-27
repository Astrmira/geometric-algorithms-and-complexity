// Independent finite arithmetic control for orthogonal two-coordinate lattice glue.
// Ordinary primitive congruence ax+by=0 mod m, actual U and V coordinate projections.
// For each affine restriction U in u*offset + u*h Z, enumerate exact V image and compare index.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a*b/gcd(a,b);
let checks=0,strict=0,total=0,affine=0;
for(let m=2;m<=12;m++)for(let a=0;a<m;a++)for(let b=0;b<m;b++)if(gcd(gcd(a,b),m)===1){
 const M=m*12;
 let U=[],V=[],KU=[];
 for(let x=0;x<M;x++){
  if((a*x)%m===0)KU.push(x);
  if(Array.from({length:m},(_,y)=>(a*x+b*y)%m===0).some(Boolean))U.push(x);
  if(Array.from({length:m},(_,y)=>(a*y+b*x)%m===0).some(Boolean))V.push(x);
 }
 const u=U[1]||M,v=V[1]||M,ku=KU[1]||M;
 for(let h=1;h<=5;h++)for(let off=0;off<h;off++){
  const len=lcm(m,u*h);let proj=[];const yLimit=len;
  for(let y=0;y<yLimit;y++){let ok=false;for(let x=u*off;x<len;x+=u*h)if((a*x+b*y)%m===0){ok=true;break;}if(ok)proj.push(y);}
  if(!proj.length)throw Error("empty");let g=yLimit;for(const y of proj)g=gcd(g,y-proj[0]);
  const predicted=gcd(u*h,ku)/u;
  if(g/v!==predicted)throw Error(JSON.stringify({m,a,b,h,off,u,v,ku,g,predicted}));
  if(proj.some(y=>(y-proj[0])%g!==0)||proj.length!==yLimit/g)throw Error("coset");
  checks++;if(predicted>1)strict++;if(predicted===h&&h>1)total++;if(proj[0]%g!==0)affine++;
 }
}
console.log(JSON.stringify({checks,strict,total,affine}));
