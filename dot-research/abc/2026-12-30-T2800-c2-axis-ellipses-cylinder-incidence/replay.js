"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
let result={banks:[],physicalSignChecks:0,goodDomainSigns:0,goodGroups:0,badAssignments:0,retentionChecks:0,maxDepth:0,quarticLeadingChecks:0,terminalSmall:0};
function partition(P,ids,axis,b){let L=ids.slice().sort((i,j)=>P[i][axis].cmp(P[j][axis]));let blocks=[],of=new Map(),size=Math.ceil(ids.length/Math.min(b,ids.length));for(let i=0;i<L.length;i+=size){let s=L.slice(i,i+size),j=blocks.length;blocks.push(s);for(let k of s)of.set(k,j)}let cuts=[];for(let i=0;i<blocks.length-1;i++)cuts.push(P[blocks[i].at(-1)][axis].add(P[blocks[i+1][0]][axis]).div(2));let bin=x=>{if(x.cmp(P[L[0]][axis])<0)return -1;if(x.cmp(P[L.at(-1)][axis])>0)return blocks.length;let i=0;while(i<cuts.length&&x.cmp(cuts[i])>=0)i++;return i};return{blocks,of,bin}}
function run(P,queries,b,kind){
 let root=P.map((_,i)=>i),Q=[],minRoot=1e9;
 for(let E of queries){let pieces=[];for(let [l,r] of E.domains)for(let sign of [-1,1]){let ids=root.filter(i=>P[i][0].cmp(l)>0&&P[i][0].cmp(r)<0&&P[i][1].sub(E.h).cmp(0)*sign>=0&&E.hit[i]);pieces.push({E,l,r,sign,ids})}
  let p=pieces.sort((a,b)=>b.ids.length-a.ids.length)[0],k=E.hit.filter(Boolean).length;if(k<12)continue;assert(p.ids.length*pieces.length>=k,"root piece");result.retentionChecks++;minRoot=Math.min(minRoot,p.ids.length);Q.push({...p,hit:new Set(p.ids)})}
 let masses=[],depth=0,term=0,good=0,bad=0,gg=0,rec=(ids,L,h)=>{
  if(!L.length)return;depth=Math.max(depth,h);masses[h]=(masses[h]||0)+ids.length;
  let B0=partition(P,ids,0,b),B1=partition(P,ids,1,b),G=new Map(),C=new Map();
  for(let item of L){let {E,l,r,sign,hit}=item,left=B0.bin(l),right=B0.bin(r),mid=B1.bin(E.h),safe=i=>B0.of.get(i)>left&&B0.of.get(i)<right&&(sign>0?B1.of.get(i)>mid:B1.of.get(i)<mid),marks=ids.filter(i=>hit.has(i)),s=marks.filter(safe);
   if(s.length*2>=marks.length){let key=[left,right,mid,sign].join(",");if(!G.has(key))G.set(key,[]);G.get(key).push({item,safe,marks,s});good++;result.retentionChecks++;continue;}
   let candidates=[[0,left],[0,right],[1,mid]].filter(([a,j])=>j>=0&&j<(a?B1:B0).blocks.length).map(([a,j])=>({a,j,list:(a?B1:B0).blocks[j].filter(i=>hit.has(i))})).sort((a,b)=>b.list.length-a.list.length);
   assert(candidates.length&&candidates[0].list.length*6>=marks.length,"bad retention");result.retentionChecks++;
   let {a,j}=candidates[0],B=a?B1:B0,child=B.blocks[j];if(child.length===ids.length){assert(ids.length<=1&&marks.length<=1);term++;result.terminalSmall++;continue}
   let key=a+":"+j;if(!C.has(key))C.set(key,{child,list:[]});C.get(key).list.push(item);bad++;result.badAssignments++;
  }
  for(let group of G.values()){gg++;result.goodGroups++;let S=ids.filter(group[0].safe);for(let {item,safe,s} of group){assert(S.length===ids.filter(safe).length&&S.every(safe),"common domain code");assert(s.every(i=>S.includes(i)));for(let i of S){let p=P[i];assert(p[0].cmp(item.l)>0&&p[0].cmp(item.r)<0&&p[1].sub(item.E.h).cmp(0)*item.sign>0,"actual common domain");
    let q0=item.E.qfun(p[0]),v0=p[1].sub(item.E.h);assert(q0.cmp(0)>0,"defined graph");assert((v0.pow(2).cmp(q0)<0)===item.E.hit[i],"one-sided graph exact sign");result.goodDomainSigns++;}}}
  for(let {child,list} of C.values())rec(child,list,h+1);
 };
 if(Q.length)rec(root,Q,0);assert(good+term===Q.length);masses.forEach((x,i)=>assert(x<=P.length*2**i));result.maxDepth=Math.max(result.maxDepth,depth);result.banks.push({kind,N:P.length,b,queries:Q.length,minRoot,good,term,bad,groups:gg,depth,masses})
}
for(let seed=0;seed<3;seed++){
 let n=256,eps=dyad(64+seed*96),P=Array.from({length:n},(_,i)=>{let a=i<n/2?q(i+1).mul(eps):q(i-n/2+1,127),j=(i*73+17*seed)%n,b=j<n/2?q(j+1).mul(eps):q(j-n/2+1,91);return[a,b]}),U=P.map(p=>p[0]).sort((a,b)=>a.cmp(b)),V=P.map(p=>p[1]).sort((a,b)=>a.cmp(b)),Q=[];
 for(let j=0;j<80;j++){let ul=(j*13+seed*3)%200,ur=Math.min(255,ul+20+(j*7)%100),vl=(j*37+seed*19)%220,vr=Math.min(255,vl+8+(j*3)%40),u0=U[ul].add(U[ur]).div(2),a=U[ur].sub(U[ul]).div(2).mul(2),h=V[vl].add(V[vr]).div(2),b=V[vr].sub(V[vl]).div(2).mul(2),qfun=u=>b.pow(2).mul(q(1).sub(u.sub(u0).pow(2).div(a.pow(2))));if(j%3===0){u0=q(0);a=q(10);qfun=u=>b.pow(2).mul(q(1).sub(u.sub(u0).pow(2).div(a.pow(2))))}
  let hit=P.map(p=>{let z=p[1].sub(h).pow(2).cmp(qfun(p[0]))<0;result.physicalSignChecks++;return z});Q.push({h,domains:[[u0.sub(a),u0.add(a)]],qfun,hit})
 }
 run(P,Q,8,"axis ellipses, tiny rank scales");
}
for(let seed=0;seed<3;seed++){
 let n=256,eps=dyad(48+seed*64),P=Array.from({length:n},(_,i)=>[q(2*i+1-n,n),q((i*73+seed*17)%n-n/2,n).mul(eps)]),Q=[];
 for(let j=0;j<80;j++){
  let a=q(1+(j*7)%35,100),b=a.add(q(5+(j*13)%45,100)),h=q(j%7-3,10).mul(eps),cz,r2,domains,qfun;
  if(j%4===0){cz=q(1).add(b.pow(2)).sub(a.pow(2)).div(2);r2=cz.pow(2).add(a.pow(2).mul(b.pow(2)));domains=[[b.neg(),b]];qfun=u=>b.pow(2).sub(u.pow(2)).mul(a.pow(2).add(u.pow(2)))}
  else{cz=q(1).add(a.pow(2)).add(b.pow(2)).div(2);r2=cz.pow(2).sub(a.pow(2).mul(b.pow(2)));domains=[[b.neg(),a.neg()],[a,b]];qfun=u=>u.pow(2).sub(a.pow(2)).mul(b.pow(2).sub(u.pow(2)))}
  assert(r2.cmp(0)>0);let C=[h,q(0),cz],hit=P.map(p=>{let real=norm(sub([p[1],p[0],p[0].pow(2)],C)).sub(r2),aux=p[1].sub(h).pow(2).sub(qfun(p[0]));assert(real.eq(aux));result.physicalSignChecks++;return real.cmp(0)<0});Q.push({h,domains,qfun,hit,cz,r2})
 }
 for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){let A=Q[i],B1=Q[j];if(A.h.eq(B1.h))continue;let c2=A.cz.sub(B1.cz).div(B1.h.sub(A.h)),leading=c2.pow(2).add(1);assert(leading.cmp(0)>0,"nonidentical quartic");result.quarticLeadingChecks++}
 run(P,Q,8,"physical balls on parabolic cylinder, tiny x spread")
}
console.log(JSON.stringify(result,null,2));