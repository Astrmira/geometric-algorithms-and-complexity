'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const z=R(0),one=R(1),two=R(2);
const A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),N=a=>R(-a[0],a[1]),S=(a,b)=>A(a,N(b)),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>R(a[0]**BigInt(k),a[1]**BigInt(k));
const C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0;};
const dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),z),scale=(a,r)=>a.map(x=>M(x,r)),add=(a,b)=>a.map((x,i)=>A(x,b[i])),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>C(x,b[i])===0),f=a=>a.map(String),vec=a=>a.map(x=>R(x)),num=a=>Number(a[0])/Number(a[1]);
function chk(v,s){if(!v)throw Error(s);}
function rationalCone(u){const s=A(one,M(u,u));return[D(S(one,M(u,u)),s),D(M(two,u),s)];}
const conj=a=>[a[0],N(a[1])],cxmul=(a,b)=>[S(M(a[0],b[0]),M(a[1],b[1])),A(M(a[0],b[1]),M(a[1],b[0]))];
function unitWeights(k){if(k===1)return[one];const t=R(1,2*k),s=M(R(k-1),M(t,t));return[...Array(k-1).fill(D(M(two,t),A(one,s))),D(S(one,s),A(one,s))];}
function harm(P,k){let all=[];for(let u of P){let x=[one,z],row=[];for(let l=1;l<=k;l++){x=cxmul(x,u);row.push(x);}all.push(row)}return all;}
function trigProduct(P,S0,k){
 const eps=R(1,2n*(2n*BigInt(P.length+1)**2n)**BigInt(k));
 let L=new Map([[0,[one,z]]]);
 for(let i of S0){
   let u=P[i],F=new Map([[-1,scale(u,R(-1,2))],[0,[one,z]],[1,scale(conj(u),R(-1,2))]]);
   let T=new Map();
   for(let[a,x]of L)for(let[b,y]of F){let c=a+b,val=cxmul(x,y);T.set(c,add(T.get(c)??[z,z],val));}L=T;
 }
 let c0=S(eps,(L.get(0)??[z,z])[0]);chk(C(c0,z)<0&&C((L.get(0)??[z,z])[1],z)===0,'constant term');
 let co=[];for(let l=1;l<=k;l++){let [a,b]=L.get(l)??[z,z];co.push([M(R(-2),a),M(two,b)]);}
 return {c0,co,eps};
}
function sets(m,k){let out=[];function rec(s,j){out.push(s.slice());if(s.length===k)return;for(let i=j;i<m;i++){s.push(i);rec(s,i+1);s.pop()}}rec([],0);return out;}
function checkSparse(m,k){
 let P=Array.from({length:m},(_,i)=>rationalCone(R(i+1,m+1))),V=harm(P,k),w=unitWeights(k),w1=unitWeights(k+1);
 const Q=V.map(a=>a.flatMap((u,i)=>scale(u,w[i]))),Q1=V.map(a=>[...a.flatMap((u,i)=>scale(u,w1[i])),w1[k]]);
 for(const q of Q.concat(Q1))chk(C(dot(q,q),one)===0,'unit norm');
 let signs=0,targets=0,strictConstant=0,minMargin=null,collisions=0;
 let tUsed=[],tUsed1=[];
 function check(Q,T,S0,complement,used){
   // Empty subset can yield origin; perturb only if a literal coordinate collision occurs.
   let original=T;
   if(T.every(v=>C(v,z)===0)||Q.some(q=>eq(T,q))||used.some(q=>eq(T,q))){
     collisions++;for(let i=1;;i++){let candidate=T.slice();candidate[0]=A(candidate[0],R(1,2n**BigInt(80+i)));
      if(!candidate.every(v=>!C(v,z))&&!Q.some(q=>eq(candidate,q))&&!used.some(q=>eq(candidate,q))&&Q.every((q,j)=>(C(M(two,dot(q,candidate)),one)>0)===(complement?!S0.includes(j):S0.includes(j)))){T=candidate;break;}
      chk(i<1000,'target perturb failed');
     }
   }
   used.push(T);
   for(let i=0;i<m;i++){let s=S(M(two,dot(Q[i],T)),one),yes=complement?!S0.includes(i):S0.includes(i);chk(C(s,z)===(yes?1:-1),'wrong strict sign');signs++;let a=C(s,z)>0?s:N(s);if(!minMargin||C(a,minMargin)<0)minMargin=a;}
   targets++;
 }
 for(let S0 of sets(m,k)){
   let {c0,co,eps}=trigProduct(P,S0,k);strictConstant++;
   let t=co.flatMap(([a,b],i)=>[D(a,M(R(-2),M(w[i],c0))),D(b,M(R(-2),M(w[i],c0)))]);
   check(Q,t,S0,false,tUsed);
   for(let p of [1,-1]){
     let sign=R(p),t1=co.flatMap(([a,b],i)=>[D(M(sign,a),M(two,w1[i])),D(M(sign,b),M(two,w1[i]))]);t1.push(D(A(one,M(sign,c0)),M(two,w1[k])));
     check(Q1,t1,S0,p<0,tUsed1);
   }
 }
 return{m,k,targets,signs,strictConstant,collisions,minMargin:f(minMargin)};
}
function obstruction(){
 let V=[[30,-18],[37,16],[38,8],[42,13]].map(vec),T=[[R(18,699),R(2,699)],[R(22,969),R(12,969)],[R(72,2544),R(-32,2544)]],S0=[[2,3],[1,3],[0,3]];
 let Q=V.map(v=>scale(v,D(two,dot(v,v))));let signs=[];
 for(let j=0;j<T.length;j++){chk(!Q.some(q=>eq(q,T[j])),'original target collides');let r=V.map(v=>S(dot(v,T[j]),one));for(let i=0;i<V.length;i++)chk(C(r[i],z)===(S0[j].includes(i)?1:-1),'planar sign');signs.push(r.map(f));}
 let orders=[[0,1,2,3],[0,1,3,2],[0,2,1,3]],fail=0;
 for(let order of orders){let bad=S0.some(set=>order.reduce((n,v,i)=>n+(set.includes(v)!==set.includes(order[(i+1)%4])?1:0),0)>2);chk(bad,'circular realization');fail++;}
 let Q3=[[1,0,0],[R(-3,5),R(4,5),z],[R(-3,5),R(-4,5),z],[0,0,1]].map(x=>x.map(a=>Array.isArray(a)?a:R(a)));
 let T3=S0.map(s=>[...Q3[s.find(i=>i!==3)].slice(0,2),one]);for(let q of Q3)chk(C(dot(q,q),one)===0,'3D unit');
 for(let j=0;j<T3.length;j++)for(let i=0;i<Q3.length;i++)chk(C(M(two,dot(T3[j],Q3[i])),one)===(S0[j].includes(i)?1:-1),'3D sign');
 return{V:V.map(v=>v.map(f)),T:T.map(t=>t.map(f)),Q:Q.map(q=>q.map(f)),signs,circularOrdersRejected:fail,unit3D:Q3.map(q=>q.map(f)),unit3DTargets:T3.map(t=>t.map(f))};
}
function fourSquares(n){let m=Math.floor(Math.sqrt(n));for(let a=0;a<=m;a++)for(let b=0;b<=m;b++)for(let c=0;c<=m;c++){let v=n-a*a-b*b-c*c,d=Math.floor(Math.sqrt(Math.max(v,0)));if(v>=0&&d*d===v)return[a,b,c,d];}throw Error('four squares');}
function rationalLift(){
 let V=[[30,-18],[37,16],[38,8],[42,13]].map(vec),T=[[R(18,699),R(2,699)],[R(22,969),R(12,969)],[R(72,2544),R(-32,2544)]],P=[R(1),R(2),R(7),R(3,5)],S0=[[2,3],[1,3],[0,3]],lambda=R(1,1000),Q=[];
 for(let i=0;i<V.length;i++){
   let c=P[i],r2=D(R(4),c),N0=Number(r2[0]*r2[1]),s0=fourSquares(N0),p=s0.map(x=>R(x,r2[1]));
   chk(C(dot(p,p),r2)===0,'rational base radius');
   let target=V[i].map(x=>num(M(x,lambda)));target.push(Math.sqrt(num(r2)-target.reduce((s,v)=>s+v*v,0)),0);
   if(target.reduce((s,v,j)=>s+v*num(p[j]),0)>0)p=scale(p,R(-1));
   let w=target.map((v,j)=>R(BigInt(Math.round((v-num(p[j]))*2**40)),2n**40n));
   let vv=sub(p,scale(w,D(M(two,dot(p,w)),dot(w,w))));
   chk(C(dot(vv,vv),r2)===0,'rational retraction exact norm');
   let q=scale(vv,D(two,r2));chk(C(dot(q,q),c)===0,'prescribed squared price');Q.push(q);
 }
 let Tnew=T.map(t=>[...scale(t,D(one,lambda)),z,z]);
 for(let j=0;j<Tnew.length;j++)for(let i=0;i<Q.length;i++)chk(C(M(two,dot(Tnew[j],Q[i])),P[i])===(S0[j].includes(i)?1:-1),'price lift sign');
 return{prices:P.map(f),Q:Q.map(q=>q.map(f)),T:Tnew.map(t=>t.map(f))};
}
const data={obstruction:obstruction(),sparse:[[3,1],[5,2],[7,3],[9,4],[11,5]].map(([m,k])=>checkSparse(m,k)),rationalLift:rationalLift()};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;