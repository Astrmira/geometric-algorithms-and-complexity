function control(){let s=0x826d451;function rnd(k){s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)%k}const mod=(x,p)=>(x%p+p)%p;
function add(B,w,p){let v=w.map(x=>mod(x,p));for(let i=0;i<v.length;i++)if(v[i]){let u=B.get(i);if(u){let c=v[i];for(let j=i;j<v.length;j++)v[j]=mod(v[j]-c*u[j],p)}else{let c=v[i]===1?1:p===3?2:1;for(let j=i;j<v.length;j++)v[j]=mod(v[j]*c,p);B.set(i,v);return true}}return false}
function contained(B,v,p){let w=v.slice();for(let i=0;i<w.length;i++)if(w[i]){let u=B.get(i);if(!u)return false;let c=w[i];for(let j=i;j<w.length;j++)w[j]=mod(w[j]-c*u[j],p)}return true}
function choices(qs){let a=[[]];for(let q of qs)a=a.flatMap(x=>Array.from({length:q},(_,i)=>x.concat(i)));return a}
let maxFront=0,tests=0,exact=0,checks=0,policies=0,repeatBanks=0,nonbijective=0,rankSum={};
for(let trial=0;trial<240;trial++){let n=2+rnd(6),g=2+rnd(5),qs=Array.from({length:g},()=>2+rnd(2)),order=Array.from({length:g},(_,i)=>i),repeat=rnd(5);for(let i=0;i<repeat;i++)order.splice(rnd(order.length+1),0,rnd(g));let J=qs.map((q,i)=>i).filter(i=>order.filter(j=>j===i).length>1);if(J.length)repeatBanks++;let perms=trial%3===0;
 let T=order.map(i=>Array.from({length:qs[i]},()=>{if(!perms)return Array.from({length:n},()=>rnd(n));let a=Array.from({length:n},(_,i)=>i);for(let j=n-1;j>0;j--){let k=rnd(j+1);[a[j],a[k]]=[a[k],a[j]]}return a}));if(T.some(layer=>layer.some(t=>new Set(t).size<n)))nonbijective++;
 let all=choices(qs),states=all.map(a=>{let v=0;for(let l=0;l<order.length;l++)v=T[l][a[order[l]]][v];return v});policies+=all.length;
 const shared=choices(J.map(i=>qs[i])),N=shared.length*n;let sj=new Map(shared.map((a,i)=>[a.join(","),i]));
 for(let p of [2,3]){let coeff=states.map(x=>Array.from({length:n},(_,j)=>Number(j===x)));let index=new Map(all.map((a,i)=>[a.join(","),i]));
   for(let g0=0;g0<g;g0++)for(let i=0;i<all.length;i++)if(all[i][g0]){let a=all[i].slice();a[g0]=0;let b=index.get(a.join(","));coeff[i]=coeff[i].map((x,j)=>mod(x-coeff[b][j],p))}
   for(let D=0;D<=3;D++){let direct=new Map();for(let j=0;j<all.length;j++)if(all[j].filter(Boolean).length>D)add(direct,coeff[j],p);
let W=Array.from({length:D+2},()=>new Map()),front=[],qa=[[]];add(W[0],Array.from({length:n},(_,i)=>Number(i===0)),p);
function motion(v,source,l,mode,getIndex){let out=Array(source.length*n).fill(0);for(let i=0;i<source.length;i++){let j=getIndex(i),m=mode(i);for(let k=0;k<n;k++){let c=v[j*n+k],dest=T[l][m][k];out[i*n+dest]=mod(out[i*n+dest]+c,p)}}return out}
for(let l=0;l<order.length;l++){let i=order[l],first=order.indexOf(i)===l,last=order.lastIndexOf(i)===l,Y=Array.from({length:D+2},()=>new Map());
 if(first&&last){for(let d=0;d<=D+1;d++)for(let v of W[d].values()){let a=motion(v,qa,l,()=>0,j=>j);add(Y[d],a,p);for(let z=1;z<qs[i];z++){let b=motion(v,qa,l,()=>z,j=>j);add(Y[Math.min(D+1,d+1)],b.map((x,k)=>mod(x-a[k],p)),p)}}}
 else if(first){let q2=qa.flatMap(a=>Array.from({length:qs[i]},(_,z)=>a.concat(z)));for(let d=0;d<=D+1;d++)for(let v of W[d].values())add(Y[d],motion(v,q2,l,j=>q2[j].at(-1),j=>Math.floor(j/qs[i])),p);front.push(i);qa=q2;maxFront=Math.max(maxFront,front.length)}
 else if(last){let j=front.indexOf(i),nf=front.filter(x=>x!==i),q2=choices(nf.map(x=>qs[x])),lut=new Map(qa.map((a,i)=>[a.join(","),i]));function slice(v,z){return motion(v,q2,l,()=>z,k=>{let a=q2[k].slice();a.splice(j,0,z);return lut.get(a.join(","))})}
  for(let d=0;d<=D+1;d++)for(let v of W[d].values()){let a=slice(v,0);add(Y[d],a,p);for(let z=1;z<qs[i];z++){let b=slice(v,z);add(Y[Math.min(D+1,d+1)],b.map((x,k)=>mod(x-a[k],p)),p)}}front=nf;qa=q2;
 }else{let j=front.indexOf(i);for(let d=0;d<=D+1;d++)for(let v of W[d].values())add(Y[d],motion(v,qa,l,k=>qa[k][j],j=>j),p)}
 W=Y;
}
if(front.length)throw Error("open frontier");let got=W[D+1];
    if(got.size!==direct.size)throw Error("rank mismatch "+trial);for(let v of got.values()){checks++;if(!contained(direct,v,p))throw Error("extra")}for(let v of direct.values()){checks++;if(!contained(got,v,p))throw Error("miss")}rankSum[p]=(rankSum[p]||0)+got.size;exact++;
   }
 }
 tests++;
}
return{maxFront,tests,repeatBanks,nonbijective,policies,exactDegreeFieldBanks:exact,checks,rankSum}}
if(typeof require!=="undefined")console.log(JSON.stringify(control(),null,2));