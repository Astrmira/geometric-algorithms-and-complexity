
'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')};let seed=0x3571703;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function key(x){return x.join(',');}
function test(d,Q){let w=Array.from({length:d},()=>1+rand(5)),L=Array.from({length:d},()=>{let M=new Map;for(let i=0,n=rand(90);i<n;i++){let p=w.map(x=>1+rand(4*x));M.set(key(p),p);}return M;}),O=new Map,P=new Map;for(let r=0;r<d;r++)for(let p of L[r].values()){O.set(key(p),p);P.set(key(p),p);let q=p.slice();q[r]+=w[r];P.set(key(q),q);}
let D=new Map;for(let i=0,n=rand(100);i<n;i++){let p=w.map(x=>1+rand(x));D.set(key(p),p);P.set(key(p),p);}let F=new Map;for(let p of O.values()){let t=p.map((x,i)=>(x-1)%w[i]+1),m=p.map((x,i)=>(x-t[i])/w[i]),k=key(t),s=m.reduce((a,b)=>a+b,0),old=F.get(k);if(!old||old.s<s)F.set(k,{p,s});}
let used=new Set;for(let p of D.values()){let k=key(p),f=F.get(k),y=p;if(f){let i=L.findIndex(M=>M.has(key(f.p)));A(i>=0);y=f.p.slice();y[i]+=w[i];}let z=key(y);A(P.has(z)&&!O.has(z)&&!used.has(z)&&y.every((v,i)=>v>=p[i]));used.add(z);Q.injected++;}A(P.size>=O.size+D.size);Q.cases++;Q.old+=O.size;Q.extra+=P.size-O.size;Q.D+=D.size;
for(let k=0;k<3;k++){let t=w.map(x=>rand(3*x)+1),f=p=>p.every((x,i)=>x>=t[i])?(p.reduce((s,x)=>s+x,0)+1):0,sum=M=>[...M.values()].reduce((s,p)=>s+f(p),0);A(sum(P)>=sum(O)+sum(D));Q.weighted++;}}
let Q={cases:0,injected:0,old:0,extra:0,D:0,weighted:0};for(let d=2;d<=5;d++)for(let i=0;i<1000;i++)test(d,Q);console.log(JSON.stringify(Q,null,2));