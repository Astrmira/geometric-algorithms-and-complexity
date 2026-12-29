'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let r=a%b;a=b;b=r;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return[a/g,b/g];}
const A=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),M=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),eq=(x,y)=>x[0]===y[0]&&x[1]===y[1],N=x=>Q(-x[0],x[1]);
const chk=(v,s)=>{if(!v)throw Error(s);};
let rows=[],tot=Q(0),ph=[Q(0),Q(0),Q(0)],pw=[Q(0),Q(0),Q(0)];
for(let k=0;k<8;k++){
 let w=[k&1,(k>>1)&1,(k>>2)&1],S=w.reduce((a,b)=>a+b,0),p=Q(2**S,27),h=S?w.map(x=>Q(x,S)):[Q(1),Q(0),Q(0)];
 // compensate fixed h0 in the w=000 case via the two pair modes.
 if(k===3){h[0]=A(h[0],Q(-1,12));h[1]=A(h[1],Q(1,12));}
 if(k===5){h[0]=A(h[0],Q(-1,12));h[2]=A(h[2],Q(1,12));}
 chk(h.every(x=>x[0]>=0n)&&eq(h.reduce(A,Q(0)),Q(1)),'conditional distribution');
 for(let i=0;i<3;i++){
   if(h[i][0])chk(w[i]===1||k===0&&i===0,'available geometric certificate');
   ph[i]=A(ph[i],M(p,h[i]));pw[i]=A(pw[i],M(p,Q(w[i])));
 }
 tot=A(tot,p);rows.push({w,p:p.map(String),h:h.map(x=>x.map(String))});
}
chk(eq(tot,Q(1))&&ph.every(x=>eq(x,Q(1,3)))&&pw.every(x=>eq(x,Q(2,3))),'exact desired marginals');
let ports=0;
for(let dmask=0;dmask<8;dmask++)for(let bmask=0;bmask<8;bmask++){
 let a=Array.from({length:3},(_,i)=>(dmask>>i)&1),b=Array.from({length:3},(_,i)=>(bmask>>i)&1),w=a.map((x,i)=>x+b[i]===2?0:1);
 let h=a.indexOf(0);if(h<0){h=w.indexOf(1);if(h<0)h=0;}
 chk(w[h]===1||w.every(z=>z===0)&&h===0,'needed H row certificate');
 chk(a[h]===Math.min(...a),'selected minimal actual port');
 for(let i=0;i<3;i++)chk(w[i]+(1-w[i])*(a[i]+b[i])===Math.max(1,a[i]+b[i]),'exact wire correction');
 ports++;
}
const data={probability:rows,meanH:ph.map(x=>x.map(String)),meanW:pw.map(x=>x.map(String)),localBooleanCases:ports};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;