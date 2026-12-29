function control(){let s=0x826d451;function rnd(k){s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)%k}const mod=(x,p)=>(x%p+p)%p;
function add(B,w,p){let v=w.map(x=>mod(x,p));for(let i=0;i<v.length;i++)if(v[i]){let u=B.get(i);if(u){let c=v[i];for(let j=i;j<v.length;j++)v[j]=mod(v[j]-c*u[j],p)}else{let c=v[i]===1?1:p===3?2:1;for(let j=i;j<v.length;j++)v[j]=mod(v[j]*c,p);B.set(i,v);return true}}return false}
function contained(B,v,p){let w=v.slice();for(let i=0;i<w.length;i++)if(w[i]){let u=B.get(i);if(!u)return false;let c=w[i];for(let j=i;j<w.length;j++)w[j]=mod(w[j]-c*u[j],p)}return true}
function choices(qs){let a=[[]];for(let q of qs)a=a.flatMap(x=>Array.from({length:q},(_,i)=>x.concat(i)));return a}
let tests=0,exact=0,checks=0,policies=0,repeatBanks=0,nonbijective=0,rankSum={};
for(let trial=0;trial<180;trial++){let n=2+rnd(6),g=2+rnd(5),qs=Array.from({length:g},()=>2+rnd(2)),order=Array.from({length:g},(_,i)=>i),repeat=rnd(3);for(let i=0;i<repeat;i++)order.splice(rnd(order.length+1),0,rnd(g));let J=qs.map((q,i)=>i).filter(i=>order.filter(j=>j===i).length>1);if(J.length)repeatBanks++;let perms=trial%3===0;
 let T=order.map(i=>Array.from({length:qs[i]},()=>{if(!perms)return Array.from({length:n},()=>rnd(n));let a=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let k=rnd(j+1);[a[j],a[k]]=[a[k],a[j]]}return a}));if(T.some(layer=>layer.some(t=>new Set(t).size<n)))nonbijective++;
 let all=choices(qs),states=all.map(a=>{let v=0;for(let l=0;l<order.length;l++)v=T[l][a[order[l]]][v];return v});policies+=all.length;
 const shared=choices(J.map(i=>qs[i])),N=shared.length*n;let sj=new Map(shared.map((a,i)=>[a.join(","),i]));
 for(let p of [2,3]){let coeff=states.map(x=>Array.from({length:n},(_,j)=>Number(j===x)));let index=new Map(all.map((a,i)=>[a.join(","),i]));
   for(let g0=0;g0<g;g0++)for(let i=0;i<all.length;i++)if(all[i][g0]){let a=all[i].slice();a[g0]=0;let b=index.get(a.join(","));coeff[i]=coeff[i].map((x,j)=>mod(x-coeff[b][j],p))}
   for(let D=0;D<=3;D++){let direct=new Map();for(let j=0;j<all.length;j++)if(all[j].filter(Boolean).length>D)add(direct,coeff[j],p);let W=Array.from({length:D+2},()=>new Map());add(W[0],Array.from({length:N},(_,i)=>Number(i%n===0)),p);
    function apply(v,l,a,b){let z=Array(N).fill(0);for(let i=0;i<N;i++){let base=Math.floor(i/n)*n,k=i%n,m=a;if(b!==null)m=shared[Math.floor(i/n)][b];let dest=T[l][m][k];z[base+dest]=mod(z[base+dest]+v[i],p);if(b===null&&a!==0){let orig=T[l][0][k];z[base+orig]=mod(z[base+orig]-v[i],p)}}return z}
    for(let l=0;l<order.length;l++){let i=order[l],j=J.indexOf(i),Y=Array.from({length:D+2},()=>new Map());for(let d=0;d<=D+1;d++)for(let w of W[d].values()){add(Y[d],apply(w,l,0,j<0?null:j),p);if(j<0)for(let a=1;a<qs[i];a++)add(Y[Math.min(D+1,d+1)],apply(w,l,a,null),p)}W=Y}
    let got=new Map();for(let d=0;d<=D+1;d++)for(let v of W[d].values()){let C=shared.map((_,i)=>v.slice(i*n,(i+1)*n));for(let j=0;j<J.length;j++)for(let i=0;i<shared.length;i++)if(shared[i][j]){let a=shared[i].slice();a[j]=0;let z=sj.get(a.join(","));C[i]=C[i].map((x,k)=>mod(x-C[z][k],p))}
     for(let i=0;i<shared.length;i++)if(d===D+1||d+shared[i].filter(Boolean).length>D)add(got,C[i],p)}
    if(got.size!==direct.size)throw Error("rank mismatch "+trial);for(let v of got.values()){checks++;if(!contained(direct,v,p))throw Error("extra")}for(let v of direct.values()){checks++;if(!contained(got,v,p))throw Error("miss")}rankSum[p]=(rankSum[p]||0)+got.size;exact++;
   }
 }
 tests++;
}
return{tests,repeatBanks,nonbijective,policies,exactDegreeFieldBanks:exact,checks,rankSum}}
if(typeof require!=="undefined")console.log(JSON.stringify(control(),null,2));