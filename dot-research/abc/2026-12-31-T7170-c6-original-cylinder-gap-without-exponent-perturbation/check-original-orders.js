"use strict";

function types(s,B=54){
 let out=new Map(),v=Array(s).fill(0);
 function go(i){
  if(i===s){let vals=[];for(let a=0;a<s;a++)for(let b=0;b<s;b++)vals.push(2*v[a]+v[b]);let u=[...new Set(vals)].sort((a,b)=>a-b),key=vals.map(x=>u.indexOf(x)).join(',');if(!out.has(key))out.set(key,v.slice());return;}
  for(let g=1;g<=B;g++){v[i]=v[i-1]+g;go(i+1)}
 }
 if(s===1)out.set('0',[0]);else go(1);
 return [...out.values()];
}
const lex=(a,b)=>{for(let i=0;i<a.length;i++)if(a[i]!=b[i])return a[i]-b[i];return 0};
const rev=(a,b)=>{for(let i=2;i>=0;i--)if(a[i]!=b[i])return a[i]-b[i];return 0};
function weak(s){let out=[],a=[0,0,0,0];function go(i){if(i==4){if(new Set(a).size==s)out.push(a.slice());return}for(let j=0;j<s;j++){a[i]=j;go(i+1)}}go(0);return out}
const ww=[];for(let s=1;s<=4;s++)ww.push(...weak(s));
const Hs=ww.filter(a=>a.every((x,i)=>!i||a[i-1]<=x));
function ctx(P){
 const d=new Uint8Array(25),sg=new Int8Array(25);for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
   let a=P[i],b=P[j],l=a[2]!=b[2]?2:a[1]!=b[1]?1:0;d[i*5+j]=l;sg[i*5+j]=Math.sign(b[l]-a[l])}
 return [d,sg]}
function tcoef(d,J){let c=[0,0,0];for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)c[d[J[a]*5+J[b]]]++;return c}
function tsg(s,J){return s[J[0]*5+J[1]]*s[J[0]*5+J[2]]*s[J[1]*5+J[2]]}
const AF=[[1,2,3],[0,2,3],[0,1,3],[0,1,2]],LF=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)LF.push([i,j,[0,1,2,3,4].filter(k=>k!=i&&k!=j)]);
function af(P){let [d,s]=ctx(P),mn,ans=0;for(let i=0;i<4;i++){let q=tcoef(d,AF[i]).map((v,k)=>v+2*P[i][k]);
 if(!mn||lex(q,mn)<0){mn=q;ans=((i+3)%2?-1:1)*tsg(s,AF[i])}}return ans}
function lf(P){let [d,s]=ctx(P),mn,m2,mi,ans=0;
 for(let [i,j,J] of LF){let b=P[i].map((v,k)=>2*v+P[j][k]),q=tcoef(d,J).map((v,k)=>v+2*b[k]);
  let c=mn?lex(q,mn):0;let c2=mn&&c==0?lex(b,m2):0;
  if(!mn||c<0||c==0&&(c2<0||c2==0&&i>mi)){mn=q;m2=b;mi=i;ans=((i+j)%2?-1:1)*tsg(s,J)}}return ans}
function check(P,offs=[1,-1,2,-2]){
 const a=af(P);for(let e=0;e<4;e++)for(let k=2;k>=0;k--)for(let d of offs){let q=P[e].slice();q[k]+=d;let Q=P.concat([q]).sort(lex);let sg=lf(Q)*a*(Q.indexOf(q)%2?-1:1);if(sg<0)return [e,k,d]}return null
}

function lfStrict(P){
 let [d,s]=ctx(P),mn,signs=[];
 for(let [i,j,J] of LF){
  let q=tcoef(d,J).map((v,k)=>v+4*P[i][k]+2*P[j][k]);
  let c=mn?lex(q,mn):-1,sg=((i+j)%2?-1:1)*tsg(s,J);
  if(c<0){mn=q;signs=[sg]}else if(c==0)signs.push(sg);
 }
 return signs.every(s=>s==signs[0])?signs[0]:0
}
function checkStrict(P){
 const a=af(P);
 for(let [k,d] of [[2,1],[2,-1],[1,1]]){
  let q=P[0].slice();q[k]+=d;let Q=P.concat([q]).sort(lex);
  if(lfStrict(Q)*a*(Q.indexOf(q)%2?-1:1)<0)return [0,k,d];
 }
 for(let e=0;e<4;e++)for(let k=2;k>=0;k--)for(let d of [1,-1,2,-2]){
  let q=P[e].slice();q[k]+=d;let Q=P.concat([q]).sort(lex);if(lfStrict(Q)*a*(Q.indexOf(q)%2?-1:1)<0)return [e,k,d];
 }
 return null
}

const T=[[]];
for(let s=1;s<=4;s++)T.push(types(s,54));
const typeCounts=T.slice(1).map(x=>x.length);
if(JSON.stringify(typeCounts)!=="[1,1,7,197]")throw Error("signature counts");
let n=0,patterns=0,skip=0,counts={};
for(let H of Hs)for(let R of ww)for(let J of ww){
 let P=H.map((h,i)=>[10*h,10*R[i],10*J[i]]);
 if(P.some((p,i)=>i&&lex(p,P[i-1])<=0))continue;
 if(new Set(J).size===4){skip++;continue}patterns++;
 for(let r of T[Math.max(...R)+1])for(let j of T[Math.max(...J)+1]){
  let Q=H.map((h,i)=>[10*h,10*r[R[i]],10*j[J[i]]]);n++;
  const s=af(Q);let good=false;
  for(const [k,d] of [[2,1],[2,-1],[1,1]]){
   const q=Q[0].slice();q[k]+=d;const U=Q.concat([q]).sort(lex);
   if(lfStrict(U)*s*(U.indexOf(q)%2?-1:1)<0){
    const key=[0,k,d].join(",");counts[key]=(counts[key]??0)+1;good=true;break;
   }
  }
  if(!good)throw Error("uncovered tied-minimum representative "+JSON.stringify(Q));
 }
}
console.log(JSON.stringify({weighted_sum_order_types:typeCounts,repeat_low_weak_patterns:patterns,distinct_low_analytic_patterns:skip,checked_representatives:n,first_negative_outsider:counts,uncovered:0,tied_minima_same_sign_required:true}));
