const out=(()=>{

const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denom");if(d<0n){n=-n;d=-d};let g=gcd(n,d);return[n/g,d/g]};
const ad=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>q(-a[0],a[1]),su=(a,b)=>ad(a,ng(b)),mu=(a,b)=>q(a[0]*b[0],a[1]*b[1]),di=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mu(a,a),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(su(a,b)),eq=(a,b)=>cmp(a,b)===0,show=a=>a[1]===1n?String(a[0]):String(a[0])+'/'+String(a[1]);
const N=9,anc=N,rows=[...Array.from({length:3},(_,i)=>[3*i,3*i+1,3*i+2]),...Array.from({length:3},(_,j)=>[j,3+j,6+j]),...Array.from({length:3},(_,k)=>Array.from({length:3},(_,i)=>3*i+(i+k)%3))],
col=Array.from({length:N},(_,v)=>(Math.floor(v/3)+v%3)%3),
z0=[...col.map(x=>x===0?1:-1),1],z1=[...col.map(x=>x===1?1:-1),1],
G1=z0.map((a,i)=>z0.map(b=>q(a*b))),
G2=z0.map((a,i)=>z0.map((b,j)=>q(a*b+z1[i]*z1[j],2))),
mix=(G,e)=>G.map((r,i)=>r.map((a,j)=>ad(mu(su(q(1),e),a),i===j?e:q(0))));
function ev(G,name,Lbest){
 let R=q(0);for(let r of rows){let t=[...r,anc];for(let i of t)for(let j of t)R=ad(R,G[i][j]);}
 const C=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>su(G[i][j],mu(G[i][anc],G[j][anc]))));let e1=q(0),e2=q(0),sum=q(0),best=null,pos=0;
 for(let i=0;i<N;i++){const d=C[i][i];if(sg(d)<0)throw Error('center diagonal');e1=ad(e1,d);if(!sg(d))continue;pos++;let L=q(0);for(let j=0;j<N;j++)L=ad(L,su(C[j][j],di(sq(C[i][j]),d)));if(sg(L)<0)throw Error('negative L');sum=ad(sum,mu(d,L));if(!best||cmp(L,best.L)<0)best={i,L,d};}
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let D=su(mu(C[i][i],C[j][j]),sq(C[i][j]));if(sg(D)<0)throw Error('center minor');e2=ad(e2,D);}
 if(!eq(sum,mu(q(2),e2)))throw Error('volume identity');const rank1=!best;if(rank1)best={i:null,L:q(0),d:q(1)};
 if(cmp(best.L,mu(q(2),Lbest))>0)throw Error('best-plane upper');
 const d=best.d,P=[],Z=[];
 for(let i=0;i<=N;i++){let a=G[anc][i],b=rank1||i===anc?q(0):C[best.i][i];if(!sg(a)&&!sg(b)){Z.push(i);a=q(1);b=q(0)}P.push([a,b])}
 const cross=(u,v)=>sg(su(mu(u[0],v[1]),mu(u[1],v[0]))),neg=u=>u.map(ng),canon=u=>sg(u[1])<0||(!sg(u[1])&&sg(u[0])<0)?neg(u):u,add=(u,v)=>[ad(u[0],v[0]),ad(u[1],v[1])],dot=(u,v)=>sg(ad(mu(u[0],v[0]),di(mu(u[1],v[1]),d)));
 let events=P.map(u=>canon([ng(u[1]),mu(d,u[0])])).sort((u,v)=>-cross(u,v)),E=[];for(let v of events)if(!E.length||cross(E[E.length-1],v))E.push(v);
 let states=[],bestB=Infinity,bits=null;
 for(let i=0;i<E.length;i++){
  let u=E[i],v=i+1<E.length?E[i+1]:neg(E[0]),dir=E.length===1?[ng(u[1]),mu(d,u[0])]:add(u,v);
  let anchorSign=dot(P[anc],dir);if(!anchorSign)throw Error('anchor boundary');
  let x=P.slice(0,N).map(p=>{let t=dot(p,dir);if(!t)throw Error('boundary');return Number(t===anchorSign)});
  let B=rows.filter(r=>r.reduce((s,i)=>s+x[i],0)!==1).length;states.push(B);if(B<bestB){bestB=B;bits=x;}
 }
 let pre=bits.reduce((s,i)=>s+i,0),trim=Math.max(0,pre-N/3),need=trim,selected=[];
 for(let i=0;i<N;i++)if(bits[i]){if(need){need--;bits[i]=0}else selected.push(i);}
 let W=selected.length,D=rows.filter(r=>r.reduce((s,i)=>s+bits[i],0)%2===0).length;
 if(W>N/3||D>3*bestB||3*trim>2*bestB)throw Error("legal trim theorem");
 return{name,R:show(R),Lbest:show(Lbest),positiveCenteredDiagonals:pos,e1:show(e1),e2:show(e2),weightedLeakSum:show(sum),anchorPartner:best.i,selectedLeak:show(best.L),fallbackZeroProjections:Z,events:E.length,states,B:bestB,preW:pre,trim,W,D,selected,rank1}
}
return {rows,controls:[ev(G1,'rank1 exact anchor Gram',q(0)),ev(G2,'rank2 exact two-true-word Gram',q(0)),ev(mix(G2,q(1,100)),'synthetic eps1/100 identity perturbation',q(1097,10000)),ev(Array.from({length:10},(_,i)=>Array.from({length:10},(_,j)=>q(i===j?1:0))),'synthetic identity zero-projection fallback',q(8))]}

})();
console.log(JSON.stringify(out,null,2));
