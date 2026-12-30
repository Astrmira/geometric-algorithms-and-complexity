"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={banks:[],physicalBalls:0,physicalPowers:0,fullTraceLabels:0,interiorOwnerChecks:0,actualNearestChecks:0,trueWeightedPowerChecks:0,netThresholdChecks:0,netBallChecks:0,nestedChecks:0,weightedThresholdChecks:0,weightedBallChecks:0,unbufferedInteriorLabels:0,crossingEndpointPairs:0,candidateCrossingBalls:0,candidateCrossingPowers:0,varianceIdentities:0,oppositeOutsideComparisons:0,productOrderChecks:0,closedVarianceIdentities:0,closedOutsideComparisons:0,closedBoundaryPowers:0,gridBanks:[]};
const e0=v(1,0,0),e1=v(0,1,0),e2=v(0,0,1);
const frames=[[e0,e1,e2],[v(q(3,5),q(4,5),0),v(q(-4,5),q(3,5),0),e2],[v(q(3,5),0,q(4,5)),e1,v(q(-4,5),0,q(3,5))],[v(q(1,3),q(2,3),q(2,3)),v(q(2,3),q(1,3),q(-2,3)),v(q(-2,3),q(2,3),q(-1,3))]];
const zero=q(0),min=(a,b)=>a.cmp(b)<=0?a:b,key=x=>x.map(a=>a.str()).join("|");
for(let F of frames)for(let i=0;i<3;i++)for(let j=0;j<3;j++)A(dot(F[i],F[j]).eq(i===j?1:0),"orthonormal frame");
function power(x,c,r2){return r2.sub(norm(sub(x,c)))}
function identity(p,c,r2,U,a,b){
 let m=power(p,c,r2),z1=power(add(p,scale(U,a.neg())),c,r2),z2=power(add(p,scale(U,b)),c,r2);
 let avg=z1.mul(b).add(z2.mul(a)).div(a.add(b));A(avg.eq(m.sub(a.mul(b))),"exact barycentric power identity");return [z1,z2,a.mul(b),m]
}
function allNets(P,Tr,G,closed){
 let N=P.length,prev=null;
 for(let k=1;k<=N;k++){
  let net=new Set(),nested=new Set(),t=k-2;
  if(k<=2)for(let i=0;i<N;i++){net.add(i);nested.add(i)}else{
   let d=1;while(2*d<=t)d*=2;
   for(let g of G)for(let i=0;i<g.length;i++){if((i+1)%t===0)net.add(g[i]);if((i+1)%d===0)nested.add(g[i]);}
   A(net.size*t<=N&&nested.size*d<=N,"integer sharp budgets");
  }
  if(prev){A([...nested].every(i=>prev.has(i)),"nested decreasing");result.nestedChecks++}prev=nested;
  for(let T of Tr)if(T.length>=k){A(T.some(i=>net.has(i))&&T.some(i=>nested.has(i)),"all actual full trace thresholds");result.netBallChecks++}
  result.netThresholdChecks++;
 }
 for(let w of [P.map((_,i)=>(i*7+3)%11),P.map((_,i)=>i%8===0?57:1),P.map((_,i)=>i%5===0?0:1)]){
  let W=w.reduce((a,b)=>a+b,0);
  for(let r=1;r<=W;r++){
   let net=new Set();for(let i=0;i<N;i++)if(4*w[i]>=r)net.add(i);
   for(let g of G){let a=0;for(let i of g){a+=w[i];if(2*a>=r){net.add(i);a=0}}}
   A(net.size*r<=6*W,"weighted linear bound");
   for(let T of Tr){let mass=T.reduce((a,i)=>a+w[i],0);if(mass>=r){A(T.some(i=>net.has(i)),"weighted actual full trace hit");result.weightedBallChecks++}}
   result.weightedThresholdChecks++;
  }
 }
}
for(let L of [q(1),dyad(70),q(1n<<70n)])for(let F of frames)for(let exp0 of [2,11]){
 let p=scale(v(q(13,17),q(-11,19),q(23,29)),L),P=[],ids=new Map(),bank=[];
 const insert=x=>{let ky=key(x);if(!ids.has(ky)){ids.set(ky,P.length);P.push(x)}return ids.get(ky)};
 const coords=[[],[],[]];
 for(let j=9;j>=0;j--)coords[0].push(dyad(exp0*j).mul(L).neg());
 coords[0].push(q(0));for(let j=9;j>=0;j--)coords[0].push(dyad(exp0*j).mul(L));
 coords[0].sort((a,b)=>a.cmp(b));for(let j=1;j<3;j++)for(let t=0;t<=8;t++)coords[j].push(L.mul(q(t,4)));
 const I=coords.map((T,j)=>T.map(t=>insert(add(p,scale(F[j],t)))));
 let gmin=coords.flatMap(T=>T.slice(1).map((t,i)=>t.sub(T[i]))).reduce(min),eps=gmin.pow(2).div(100);
 let H=L.pow(2).div(gmin).mul(8),off=[scale(add(F[1],F[2]),H.neg()),scale(F[2],H.neg()),scale(F[1],H.neg())];
 let owner=new Map(),G=Array.from({length:3},()=>new Set()),Tr=[];
 for(let j=0;j<3;j++)for(let l=0;l<I[j].length;l++)for(let h=l;h<I[j].length;h++){
  let a=coords[j][l],b=coords[j][h],mid=a.add(b).div(2),rad=b.sub(a).div(2),c=add(p,add(scale(F[j],mid),off[j])),rr=norm(off[j]).add(rad.pow(2)).add(eps),actual=[];
  for(let i=0;i<P.length;i++){if(power(P[i],c,rr).cmp(0)>0)actual.push(i);result.physicalPowers++}
  let expect=I[j].slice(l,h+1);A(actual.slice().sort((a,b)=>a-b).join(",")===expect.slice().sort((a,b)=>a-b).join(","),"exact intended full trace");
  result.physicalBalls++;result.fullTraceLabels+=actual.length;Tr.push(expect);
  for(let x=l+1;x<h;x++){
   let id=I[j][x],z=coords[j][x],aa=z.sub(coords[j][x-1]),bb=coords[j][x+1].sub(z),[f1,f2,ab,m]=identity(P[id],c,rr,F[j],aa,bb);
   A(f1.cmp(0)>0&&f2.cmp(0)>0&&m.cmp(ab)>0,"actual internal nearest-side power inequality");
   result.actualNearestChecks+=2;result.trueWeightedPowerChecks++;
   if(owner.has(id))A(owner.get(id)===j,"actual owner unique");else owner.set(id,j);G[j].add(id);result.interiorOwnerChecks++;
   if(min(z.sub(a),b.sub(z)).cmp(max(aa,bb))<0)result.unbufferedInteriorLabels++;
  }
 }
 let p0=ids.get(key(p));A(owner.get(p0)===0&&I[1][0]===p0&&I[2][0]===p0,"allowed actual crossing shared endpoint");
 result.crossingEndpointPairs+=2;
 G=G.map((g,j)=>I[j].filter(i=>g.has(i)));A(G.reduce((a,g)=>a+g.length,0)<=P.length,"global owner incidence");
 allNets(P,Tr,G);
 result.banks.push({scale:L.str(),lacunarity:exp0,sites:P.length,balls:Tr.length,ownerLabels:G.map(g=>g.length)})
}
// Candidate actual balls centered in the plane of two crossing lines with both side neighbors.
// Exact classification plus independent product inequalities; no presumption that a candidate is a full trace.
for(let F of frames)for(let a of [dyad(50),q(1,8),q(1),q(3)])for(let b of [dyad(40),q(1,7),q(2)])for(let aa of [dyad(43),q(1,9),q(2)])for(let bb of [dyad(37),q(1,5),q(4)]){
 let p=v(q(11,17),q(23,29),q(-5,7)),P=[p,add(p,scale(F[0],a.neg())),add(p,scale(F[0],b)),add(p,scale(F[1],aa.neg())),add(p,scale(F[1],bb))],owners=new Set();
 for(let cx of [q(-8),q(-1),q(0),q(1),q(9)])for(let cy of [q(-5),q(0),q(6)]){
  const c=add(p,add(scale(F[0],cx),scale(F[1],cy))),ds=P.map(x=>norm(sub(x,c))).sort((a,b)=>a.cmp(b));
  for(let i=0;i<ds.length;i++){
   const rr=i+1<ds.length?ds[i].add(ds[i+1]).div(2):ds[i].add(q(1));
   let f=P.map(x=>power(x,c,rr));result.candidateCrossingPowers+=f.length;result.candidateCrossingBalls++;
   let X=identity(p,c,rr,F[0],a,b),Y=identity(p,c,rr,F[1],aa,bb);result.varianceIdentities+=2;
   let closedR=ds[i],cf=P.map(x=>power(x,c,closedR));result.closedBoundaryPowers+=cf.filter(x=>x.eq(0)).length;
   let CX=identity(p,c,closedR,F[0],a,b),CY=identity(p,c,closedR,F[1],aa,bb);result.closedVarianceIdentities+=2;
   for(let [j,S,T] of [[0,CX,CY],[1,CY,CX]])if(S[0].cmp(0)>=0&&S[1].cmp(0)>=0&&T[0].cmp(0)<0&&T[1].cmp(0)<0){
    A(cf[0].cmp(0)>=0&&S[3].cmp(S[2])>=0&&T[3].cmp(T[2])<0&&S[2].cmp(T[2])<0,"closed hit weak outside strict");
    owners.add(j);result.closedOutsideComparisons++;
   }
   for(let [j,S,T] of [[0,X,Y],[1,Y,X]]){
    if(S[0].cmp(0)>0&&S[1].cmp(0)>0&&T[0].cmp(0)<=0&&T[1].cmp(0)<=0){
     A(f[0].cmp(0)>0,"convex midpoint hit");A(S[3].cmp(S[2])>0&&T[3].cmp(T[2])<=0,"strict own and weak outside variance");
     A(S[2].cmp(T[2])<0,"literal exact strict product ordering");owners.add(j);result.oppositeOutsideComparisons++;result.productOrderChecks++;
    }
   }
  }
 }
 A(owners.size<=1,"no bank has two internal full line owners");
}
// Verify small finite versions of the cited linear r-uniform grid inventory.
for(let M of [7,11,13,17])for(let r of [4,6]){
 const n=r*M,N=n*n,H=Math.floor(M/2),pair=new Set(),deg=Array(N).fill(0);let E=0;
 const id=(x,y)=>(x-1)*n+y-1;
 for(let h=1;h<=H;h++)for(let x=1;x<=n/2;x++)for(let y=1;y<=M;y++){
  let I=[];for(let t=0;t<r;t++){let xx=x+t*h,yy=y+t*M;A(xx>=1&&xx<=n&&yy>=1&&yy<=n,"actual grid trace label");I.push(id(xx,yy))}
  A(y-M<1&&y+r*M>n,"exact y endpoint range");
  for(let i=0;i<I.length;i++){deg[I[i]]++;for(let j=i+1;j<I.length;j++){let k0=[I[i],I[j]].sort((a,b)=>a-b).join(",");A(!pair.has(k0),"linear distinct grid edges");pair.add(k0)}}E++;
 }
 A(deg.reduce((a,b)=>a+b,0)===r*E&&r*E*2===N*H&&Math.max(...deg)<=H,"grid degree");
 result.gridBanks.push({prime:M,r,sites:N,edges:E,pairChecks:pair.size,interiorDemand:E*(r-2),violatesFullCollinear:E*(r-2)>N})
}
text(JSON.stringify(result,null,2));
