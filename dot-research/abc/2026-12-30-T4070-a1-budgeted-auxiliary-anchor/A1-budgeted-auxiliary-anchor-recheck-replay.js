'use strict';
let checks=0;const ck=x=>{if(!x)throw Error('assert '+checks);checks++};
const abs=x=>x<0n?-x:x,max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b,sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>a.reduce((s,x)=>s+x*x,0n),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),L1=a=>a.reduce((s,x)=>s+abs(x),0n),Li=a=>a.reduce((s,x)=>max(s,abs(x)),0n);
function physical(P,q,edges,known){let c=P.map(p=>p.map(x=>(x<0n?-1n:1n)*((abs(x)+8n)/16n)*16n)),R=P.map((p,i)=>sub(p,c[i])),f=P.map(p=>norm(sub(p,q))),h=P.map((p,i)=>norm(q)+norm(p)-2n*dot(q,c[i])),x=f.map((v,i)=>v-h[i]),e=R.map(r=>2n*L1(q)*Li(r)),l=x.map((v,i)=>known.includes(i)?v:max(-e[i],-h[i])),u=x.map((v,i)=>known.includes(i)?v:e[i]),n=P.length,zero=n;
 let D=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===j?0n:null));
 for(let i=0;i<n;i++){ck(x[i]===-2n*dot(q,R[i])&&l[i]<=x[i]&&x[i]<=u[i]);D[zero][i]=u[i];D[i][zero]=-l[i]}
 for(let [i,j] of edges){let w=2n*L1(q)*Li(sub(R[i],R[j]));D[i][j]=D[j][i]=w;ck(abs(x[i]-x[j])<=w)}
 for(let k=0;k<=n;k++)for(let i=0;i<=n;i++)if(D[i][k]!==null)for(let j=0;j<=n;j++)if(D[k][j]!==null){let a=D[i][k]+D[k][j];if(D[i][j]===null||a<D[i][j])D[i][j]=a}
 for(let i=0;i<=n;i++)ck(D[i][i]===0n);
 return {f,h,gap:(i,j)=>h[i]-h[j]+D[j][i]};
}
function account(costs){
 let levels=costs.map(()=>0),load=costs.map(a=>a.map(()=>0)),C=0,Z=0,charges=[],purchases=[],zero=0,side=0;
 const get=([i,j])=>costs[i][j-1],credit=([i,j])=>load[i][j-1],valid=([i,j])=>levels[i]+1===j&&j<=costs[i].length,rem=A=>get(A)-credit(A);
 const L=()=>load.reduce((s,r,i)=>s+r.slice(levels[i]).reduce((v,x)=>v+x,0),0),slack=()=>2*Z-C-L(),next=()=>costs.flatMap((a,i)=>levels[i]<a.length?[[i,levels[i]+1]]:[]);
 function inv(){ck(slack()>=0);ck(load.every((r,i)=>r.every((v,k)=>v>=0&&v<=costs[i][k])));ck(C===costs.reduce((s,a,i)=>s+a.slice(0,levels[i]).reduce((r,x)=>r+x,0),0))}
 function charge(A){ck(A.length===1||A.length===2&&A[0][0]!==A[1][0]);ck(A.every(valid));let d=Math.min(...A.map(rem));if(!d)zero++;else{Z+=d;for(let [i,j] of A)load[i][j-1]+=d;charges.push({A,d})}inv()}
 function buy(A,isSide=false){ck(valid(A));let delta=rem(A);ck(isSide?delta<=slack():delta===0);C+=get(A);levels[A[0]]++;purchases.push({A,side:isSide});if(isSide)side++;inv()}
 function finish(){let opt=Infinity,valids=0,vecs=0,V=[];function enumr(i,w){if(i===costs.length){vecs++;if(charges.every(c=>c.A.some(([j,k])=>V[j]>=k))){valids++;opt=Math.min(opt,w)}return}for(let j=0;j<=costs[i].length;j++){V.push(j);enumr(i+1,w+costs[i].slice(0,j).reduce((s,x)=>s+x,0));V.pop()}}enumr(0,0);ck(Z<=opt&&C<=2*Z);return {C,Z,L:L(),slack:slack(),charges:charges.length,zero,purchases:purchases.length,side,levels,opt,valids,vecs}}
 inv();return {charge,buy,next,rem,slack,finish,valid};
}
let q=[1008n,0n],P=[[1028n,0n],[1040n,0n],[1060n,0n]],base=physical(P,q,[[0,2]],[]),after=physical(P,q,[[0,2]],[2]);ck(base.gap(0,1)===15504n&&after.gap(0,1)===-624n);
let success=[],failure=[];
for(let M of [1,4,100,1000]){let A=account([[M],[1],[1]]);A.charge([[0,1]]);ck(A.slack()===M);A.buy([2,1],true);let z=A.finish();ck(z.C===1&&z.opt===M&&z.levels[0]===0);success.push({M,before:Number(base.gap(0,1)),after:Number(after.gap(0,1)),...z});
 let F=account([[M],[1],[1]]);F.charge([[0,1]]);F.buy([2,1],true);let noEdge=physical(P,q,[],[2]);ck(noEdge.gap(0,1)>0n);F.buy([0,1]);let g=F.finish();ck(g.C===M+1&&g.C<=2*g.opt);failure.push({M,...g})}
const P4=[[1028n,0n],[1088n,0n],[1059n,0n],[1040n,0n]],B4=physical(P4,q,[[0,2]],[]),R4=physical(P4,q,[[0,2]],[2]);ck(B4.gap(0,1)>0n&&R4.gap(0,1)<0n&&R4.gap(0,3)>0n);
let S=account([[100],[1],[1],[1]]);S.charge([[0,1]]);S.buy([2,1],true);S.charge([[0,1]]);S.buy([0,1]);let revisit=S.finish();ck(revisit.zero===1&&revisit.C===101&&revisit.opt===100);revisit.before=Number(B4.gap(0,1));revisit.firstAfter=Number(R4.gap(0,1));revisit.secondAfter=Number(R4.gap(0,3));
let seed=987654321;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let random=[];
for(let t=0;t<160;t++){let costs=Array.from({length:4+t%3},()=>Array.from({length:1+rnd(3)},()=>1+rnd(25))),A=account(costs),k=0;
 while(A.next().length&&k++<30){let N=A.next(),a=N[rnd(N.length)],rest=N.filter(x=>x[0]!==a[0]),W=rest.length&&rnd(3)!==0?[a,rest[rnd(rest.length)]]:[a];A.charge(W);
   // Arbitrary side-read accounting controls, not a simulated score certificate.
   let made=0;
   for(let j=0;j<3;j++){let cand=A.next().filter(B=>!W.some(C=>C[0]===B[0]&&C[1]===B[1])&&A.rem(B)<=A.slack());if(cand.length&&rnd(2)===0){A.buy(cand[rnd(cand.length)],true);made++}}
   // A possible external certificate can permit deferral; otherwise buy a saturated current witness.
   if(!made||rnd(2)===0){let sat=W.filter(C=>A.valid(C)&&A.rem(C)===0);ck(sat.length>0);A.buy(sat[rnd(sat.length)])}
 }
 random.push(A.finish())
}
const agg=random.reduce((s,x)=>{for(let k of ['C','Z','L','slack','charges','zero','purchases','side','opt','valids','vecs'])s[k]=(s[k]||0)+x[k];return s},{});
console.log(JSON.stringify({checks,success,failure,revisit,random,agg}));
