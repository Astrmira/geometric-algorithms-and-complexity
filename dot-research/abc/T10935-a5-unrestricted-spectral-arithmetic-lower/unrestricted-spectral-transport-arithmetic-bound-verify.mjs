let assertions=0,banks=0,thresholds=0,vectors=0;function ok(x){assertions++;if(!x)throw Error('assert '+assertions)}
let seed=731311;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n},sum=a=>a.reduce((s,x)=>s+x,0),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
for(let K=2;K<=15;K++)for(let M=K;M<=K+5;M++)for(let rep=0;rep<24;rep++){let d=2+rand(21),U=Array.from({length:M},()=>Array(K).fill(0));for(let r of U)for(let j=0;j<d;j++)r[rand(K)]++;let m=Array.from({length:K},(_,i)=>U.reduce((s,r)=>s+r[i],0)),n=Array(K).fill(0),L=0,move=0;for(let r of U){let p=Math.max(...r),i=r.indexOf(p);n[i]++;let l=d*d-dot(r,r);L+=l;move+=d-p;ok((d-p)*d<=l);}ok(move*d<=L);
let pos=0,neg=0;for(let i=0;i<K;i++){pos+=Math.max(0,m[i]-d*n[i]);neg+=Math.max(0,d*n[i]-m[i]);}ok(pos===neg);ok(pos<=move);ok(d*pos<=L);ok(d*neg<=L);
for(let q=0;q<=3;q++)for(let x=1;x<d;x++){let I=Array.from({length:K},(_,i)=>i).filter(i=>m[i]>=q*d+x),lo=I.filter(i=>n[i]<=q),hi=I.filter(i=>n[i]>=q+1);ok(lo.length*x<=pos);ok(sum(hi.map(i=>Math.max(0,(q+1)*d-m[i])))<=neg);let gap=I.length*(q+1)-M;ok(x*d*gap<=L);thresholds++;}
for(let j=0;j<10;j++){let x=Array.from({length:K},()=>rand(13)-6),p=U.map(r=>dot(r,x)),diag=0;for(let i=0;i<K;i++)diag+=m[i]*x[i]**2*d;let raw=dot(p,p),center=M*raw-dot(m,x)**2;ok(raw<=diag);ok(center>=0);ok(center<=M*diag);vectors++;}
banks++;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}let q1=8n,d1=5n; // e_bound=1+3/7=10/7, C=28/25
ok(q1*7n*25n===d1*10n*28n);ok(11n*5n*49n===7n*7n*55n);
console.log(JSON.stringify({assertions,banks,thresholds,quadraticVectors:vectors}));