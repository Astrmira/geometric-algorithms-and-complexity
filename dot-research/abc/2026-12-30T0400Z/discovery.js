function dLiftSearch(n=16,opt={}){
 let V=Array.from({length:n},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=q=>q.reduce((s,i)=>s|1<<i,0),Q6=ch(V,6),Qm=Q6.map(bit),T=ch(V,3).map(bit),F=ch(V,5).map(q=>ch(q,3).map(bit)),cnt=new Uint8Array(1<<n),calls=0,seed=opt.seed||23417839,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296};
 function shuf(){let A=V.slice();for(let i=n-1;i>0;i--){let j=Math.floor(rand()*(i+1));[A[i],A[j]]=[A[j],A[i]]}let P=new Int8Array(n);A.forEach((v,i)=>P[v]=i);return Array.from(P)}
 function sign(P,a,b,c){let x=(P[b]-P[a]+n)%n,y=(P[c]-P[a]+n)%n;return x<y?1:-1}
 function evalCat(P,H,details=false){calls++;cnt.fill(0);for(let i=0;i<Q6.length;i++){let Q=Q6[i],a=Q[0],b=Q[1],c=Q[2],d=Q[3],e=Q[4],f=Q[5],s=H[e],t=H[d],o=sign(P,a,b,c),m=0;if(s*sign(P,b,c,d)>0)m|=1<<a;if(-s*sign(P,a,c,d)>0)m|=1<<b;if(s*sign(P,a,b,d)>0)m|=1<<c;if(-s*o>0)m|=1<<d;if(t*o>0)m|=1<<e;else m|=1<<f;cnt[m]=1;cnt[Qm[i]^m]=1}let h=0,hh=[];for(let i=0;i<F.length;i++)if(F[i].every(t=>cnt[t])){h++;if(details)hh.push(i)}let t=0;for(let m of T)if(!cnt[m])t++;if(t!==n*(n-3))throw Error("neighborly count "+t);return{holes:h,triples:t,...(details?{hh}: {})}}
 let best={holes:1e9},R=[],hist={};for(let it=0;it<(opt.trials||10000);it++){let P=shuf(),H=V.map(i=>rand()<.5?-1:1),r=evalCat(P,H);hist[r.holes]=(hist[r.holes]||0)+1;if(r.holes<best.holes){best={...r,P,H,it};notify({it,holes:r.holes})}R.push({...r,P,H,it});R.sort((a,b)=>a.holes-b.holes);if(R.length>10)R.pop();if(!r.holes)break}
 let first=best;
 for(let run=0;run<(opt.runs||10)&&best.holes;run++){let X=R[run%R.length],P=X.P.slice(),H=X.H.slice(),cur=X.holes;
 for(let it=0;it<(opt.steps||1000);it++){let A=P.slice(),B=H.slice();if(rand()<.72){let i=Math.floor(rand()*n),j=Math.floor(rand()*n);[A[i],A[j]]=[A[j],A[i]]}else{let i=3+Math.floor(rand()*(n-4));B[i]*=-1}let r=evalCat(A,B),temp=4*(1-it/(opt.steps||1000))+.2;if(r.holes<=cur||rand()<Math.exp((cur-r.holes)/temp)){P=A;H=B;cur=r.holes}if(cur<best.holes){best={holes:cur,triples:n*(n-3),P:P.slice(),H:H.slice(),run,it};notify({run,it,holes:cur})}if(!cur)break}
 }
 return{first,best,R,hist,calls}
}
