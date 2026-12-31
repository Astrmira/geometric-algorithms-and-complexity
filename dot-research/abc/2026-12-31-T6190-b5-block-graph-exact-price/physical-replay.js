'use strict';const A=require('assert/strict'),crypto=require('crypto'),HH=crypto.createHash('sha256');
const P=(x,y,e=0)=>{x=BigInt(x);y=BigInt(y);while(e>0&&!((x|y)&1n)){x>>=1n;y>>=1n;e--;}return {x,y,e};};
function scale(a,e){return [a.x<<BigInt(e-a.e),a.y<<BigInt(e-a.e)]}
function blend(a,b,k){let e=Math.max(a.e,b.e),[x,y]=scale(a,e),[u,v]=scale(b,e),z=1n<<BigInt(k);return P((z-1n)*x+u,(z-1n)*y+v,e+k)}
const mid=(a,b)=>blend(a,b,1);
function ori(a,b,c){let e=Math.max(a.e,b.e,c.e),[x,y]=scale(a,e),[u,v]=scale(b,e),[w,z]=scale(c,e);return (u-x)*(z-y)-(v-y)*(w-x)}
function cmpLin(a,b,d){let e=Math.max(a.e,b.e),z=scale(a,e)[d]-scale(b,e)[d];return z<0n?-1:z>0n?1:0}
function ons(a,b,c){return ori(a,b,c)===0n&&[0,1].every(d=>cmpLin(c,a,d)*cmpLin(c,b,d)<=0)}
const sign=z=>z<0n?-1:z>0n?1:0;
function cross(a,b,c,d){let p=ori(a,b,c),q=ori(a,b,d),r=ori(c,d,a),s=ori(c,d,b);return sign(p)*sign(q)<0&&sign(r)*sign(s)<0||p===0n&&ons(a,b,c)||q===0n&&ons(a,b,d)||r===0n&&ons(c,d,a)||s===0n&&ons(c,d,b)}
function convex(L){if(L.length<3)return true;for(let a=0;a<L.length;a++)for(let c=0;c<L.length;c++)if(c!==a&&c!==(a+1)%L.length&&ori(L[a],L[(a+1)%L.length],L[c])<=0n)return false;return true}
function alt(a,b,c,d){if(new Set([a,b,c,d]).size<4)return false;if(a>b)[a,b]=[b,a];return (a<c&&c<b)!==(a<d&&d<b)}
let T={stocks:0,maxN:0,maxBlocks:0,maxIncidence:0,maxSelected:0,paid:0,darts:0,edgeTests:0,relations:0,rows:0,fullRelations:0,brute:0,allSharedBigBlocks:0,nonLine:0,negativeOrders:0};
function opt(n,B){let I=Array.from({length:n},()=>[]);for(let i=0;i<B.length;i++)for(let v of B[i])I[v].push(i);let seen=Array(n).fill(false),SB=new Set;
function vdp(v,pa){A(!seen[v]);seen[v]=true;let D=[{z:0,S:[]},{z:1,S:[v]}];if(I[v].length<2)D[1].z=1e9;
for(let i of I[v])if(i!==pa){A(!SB.has(i));SB.add(i);let C=B[i],kids=C.filter(w=>w!==v).map(w=>vdp(w,i));let E=[[],[]];for(let bit=0;bit<2;bit++){let F=Array(3).fill(null);F[bit]={z:0,S:[]};for(let G of kids){let M=Array(3).fill(null);for(let c=0;c<3;c++)if(F[c])for(let w=0;w<2;w++){let k=Math.min(2,c+w),x={z:F[c].z+G[w].z,S:F[c].S.concat(G[w].S)};if(!M[k]||x.z<M[k].z)M[k]=x;}F=M;}let all=F.flatMap((x,c)=>x?[{z:x.z+Math.max(0,C.length-1-c),S:x.S}]:[]);E[bit]=all.reduce((a,b)=>a.z<=b.z?a:b);}
D=D.map((x,i)=>({z:x.z+E[i].z,S:x.S.concat(E[i].S)}));}return D;}
let z=0,S=[];for(let v=0;v<n;v++)if(!seen[v]){let D=vdp(v,-1),r=D[0].z<=D[1].z?D[0]:D[1];z+=r.z;S.push(...r.S);}
A.equal(SB.size,B.length);let F=new Set(S),value=S.length+B.reduce((v,C)=>v+Math.max(0,C.length-1-Math.min(2,C.filter(x=>F.has(x)).length)),0);A.equal(z,value);
let cuts=I.flatMap((L,i)=>L.length>1?[i]:[]);if(cuts.length<=15){let best=1e9;for(let m=0;m<1<<cuts.length;m++){let U=new Set(cuts.filter((_,i)=>m>>i&1)),x=U.size+B.reduce((v,C)=>v+Math.max(0,C.length-1-Math.min(2,C.filter(w=>U.has(w)).length)),0);best=Math.min(best,x);}A.equal(z,best);T.brute++;}
return {z,S,F,I};}
function run(order,blocks,tag){let n=order.length;A(n>=3);let inv=new Map(order.map((v,i)=>[v,i])),B=blocks.map(C=>C.map(v=>inv.get(v)).sort((a,b)=>a-b)),R=opt(n,B),{z,F,I}=R;let D=[];let H=Array.from({length:n},()=>Array(n).fill(false));for(let i=0;i<B.length;i++)for(let a of B[i])for(let b of B[i])if(a<b){A(!H[a][b]);H[a][b]=H[b][a]=true;D.push({a,b,i});}
for(let a of D)for(let b of D)if(a.i!==b.i)A(!alt(a.a,a.b,b.a,b.b));
let X=Array.from({length:n},(_,i)=>P(i,i*i)),Q=X.slice(),W=[],EE=[],ES=new Set,bank=0;
function edge(a,b,t){A.notEqual(a,b);let k=Math.min(a,b)+','+Math.max(a,b);A(!ES.has(k),'duplicate '+k);ES.add(k);EE.push({a,b,t});}
function pair(a,b){let p=Q.length,q=p+1;A.equal(p,n+2*bank++);Q.push(a,b);edge(p,q,'M');return[p,q]}
function link(a,b){A(a>=n||b>=n,'direct old edge');edge(a,b,'C')}

let ctr=mid(mid(X[0],X[1]),X[2]); // Strictly inside original polygon.
let ports=X.slice(),k=1;
while(true){let U=X.map((x,i)=>F.has(i)?blend(x,ctr,k):x);if(convex(U)&&U.every((x,i)=>ori(x,U[(i+1)%n],ctr)>0n)){ports=U;break;}A(++k<128);}
let vport=Array.from({length:n},(_,i)=>i);for(let v of F){let [p,q]=pair(mid(X[v],ports[v]),ports[v]);link(v,p);vport[v]=q;}
function local(C){let L=C.map(v=>({v:vport[v],s:F.has(v)})),m=L.length,kk=L.filter(x=>x.s).length,pre=bank;
if(kk===0&&m===2){let a=L[0].v,b=L[1].v,[p,q]=pair(blend(Q[a],Q[b],2),blend(Q[b],Q[a],2));link(a,p);link(b,q);}
else{
if(kk===0){let a=L[0].v,c=mid(Q[L[1].v],Q[L.at(-1).v]),k=1,qn;for(;;k++){A(k<128);qn=blend(Q[a],c,k);let U=L.map(x=>Q[x.v]);U[0]=qn;if(convex(U))break;}
let [p,q]=pair(mid(Q[a],qn),qn);link(a,p);L[0]={v:q,s:true};}
while(L.length>3){let n=L.length,h=L.filter(x=>x.s).length,j=-1;for(let k=0;k<n-1;k++){if(!L[k].s&&!L[k+1].s)continue;if(h===2&&L[k].s&&L[k+1].s)continue;j=k;break;}A(j>=0);let [a,b]=L.slice(j,j+2).map(x=>x.v),others=L.filter((_,i)=>i!==j&&i!==j+1).map(x=>Q[x.v]),M=mid(Q[a],Q[b]);let k=1,qn;
for(;;k++){A(k<128);qn=blend(M,others[0],k);
let U=L.map(x=>Q[x.v]);U.splice(j,2,qn);if(convex(U)&&others.every(c=>ori(Q[a],Q[b],c)>0n)){ /* Compare edge-side determinants at a common dyadic denominator. */ 
// Compare linear edge-side with exact common exponent
let e=Math.max(Q[a].e,Q[b].e,qn.e,...others.map(c=>c.e)),aa=scale(Q[a],e),bb=scale(Q[b],e),det=c=>{let cc=scale(c,e);return (bb[0]-aa[0])*(cc[1]-aa[1])-(bb[1]-aa[1])*(cc[0]-aa[0])};if(others.every(c=>det(c)>det(qn)))break;
}
}
let [p,q]=pair(mid(M,qn),qn);link(a,b);link(a,p);link(b,p);L.splice(j,2,{v:q,s:true});}
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let a=L[i],b=L[j];if(a.s||b.s)link(a.v,b.v);else{let [p,q]=pair(blend(Q[a.v],Q[b.v],2),blend(Q[b.v],Q[a.v],2));link(a.v,p);link(b.v,q);}}
}
A.equal(bank-pre,Math.max(0,m-1-Math.min(2,kk)));
}
for(let C of B)local(C);A.equal(bank,z);
// Exact geometrical entire physical graph plus a strictly larger polygonal rim; one dummy between old roots.
let rimStart=Q.length,rim=[];for(let i=0;i<n;i++){let d=Q.length;if(i+1<n)Q.push(P(2*(2*i+1),(2*i+1)*(2*i+1),2));else Q.push(P(n-1,8*n*n,1));rim.push(i,d);edge(i,d,'R');edge(d,(i+1)%n,'R');}
for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++)A(cmpLin(Q[i],Q[j],0)!==0||cmpLin(Q[i],Q[j],1)!==0,'coincident points');
A(convex(rim.map(v=>Q[v])));for(let i=n;i<rimStart;i++)for(let j=0;j<rim.length;j++)A(ori(Q[rim[j]],Q[rim[(j+1)%rim.length]],Q[i])>0n,'outside rim');
for(let i=0;i<EE.length;i++)for(let j=0;j<i;j++){let {a,b}=EE[i],{a:c,b:d}=EE[j];if([a,b].filter(v=>v===c||v===d).length===0)A(!cross(Q[a],Q[b],Q[c],Q[d]),'cross '+tag+' '+JSON.stringify([EE[i],EE[j]]));else{let u=a===c||a===d?a:b,x=a===u?b:a,y=c===u?d:c;A(!ons(Q[u],Q[x],Q[y])&&!ons(Q[u],Q[y],Q[x]),'overlap');}T.edgeTests++;}
let rot=Array.from({length:Q.length},()=>[]);for(let {a,b} of EE){rot[a].push(b);rot[b].push(a);}
function delta(a,b){let e=Math.max(a.e,b.e),x=scale(a,e),y=scale(b,e);return [y[0]-x[0],y[1]-x[1]];}
const half=([x,y])=>y>0n||y===0n&&x>=0n?0:1;
rot=rot.map((L,v)=>L.sort((a,b)=>{let x=delta(Q[v],Q[a]),y=delta(Q[v],Q[b]),h=half(x)-half(y),det=x[0]*y[1]-x[1]*y[0];return h||-sign(det)}));
let visited=new Set,faces=[];for(let a=0;a<Q.length;a++)for(let b of rot[a])if(!visited.has(a+','+b)){let u=a,v=b,L=[];do{let k=u+','+v;A(!visited.has(k));visited.add(k);L.push(u);let p=rot[v].indexOf(u);A(p>=0);[u,v]=[v,rot[v][(p+rot[v].length-1)%rot[v].length]];}while(u!==a||v!==b);faces.push(L);}
A.equal(Q.length-EE.length+faces.length,2);A(faces.some(L=>L.length===rim.length&&L.every((a,i)=>{let j=rim.indexOf(a);return j>=0&&L[(i+1)%L.length]===rim[(j+rim.length-1)%rim.length]})));
let tr=Array.from({length:2*bank},()=>[]),words=Array.from({length:n},()=>[]);for(let {a,b,t} of EE)if(t==='C'){if(a<n)words[a].push(b-n);else if(b<n)words[b].push(a-n);else{tr[(a-n)^1].push(b-n);tr[(b-n)^1].push(a-n);}}
let C=words.map(L=>{let U=new Set(L),Z=L.slice();for(let i=0;i<Z.length;i++)for(let h of tr[Z[i]])if(!U.has(h)){U.add(h);Z.push(h);}A(Z.every(h=>!U.has(h^1)));return U});for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A.equal(words[i].some(h=>C[j].has(h^1)),H[i][j]);T.relations++;}
if(bank<=13){let rows=words.map(()=>[]);for(let m=0;m<1<<bank;m++){let yes=h=>(m>>(h>>1)&1)===(h&1?0:1);if(tr.some((L,a)=>yes(a)&&L.some(b=>!yes(b))))continue;T.rows++;for(let i=0;i<n;i++)if(words[i].every(yes))rows[i].push(m);}for(let i=0;i<n;i++){A(rows[i].length);for(let j=i+1;j<n;j++){A.equal(!rows[i].some(m=>rows[j].includes(m)),H[i][j]);T.fullRelations++;}}}
T.stocks++;T.maxN=Math.max(T.maxN,n);T.maxBlocks=Math.max(T.maxBlocks,B.length);T.maxIncidence=Math.max(T.maxIncidence,...I.map(x=>x.length));T.maxSelected=Math.max(T.maxSelected,F.size);T.paid+=bank;T.darts+=2*EE.length;if(I.some(L=>L.length>=3))T.nonLine++;if(B.some(C=>C.length>=4&&C.every(v=>F.has(v))))T.allSharedBigBlocks++;HH.update(JSON.stringify({tag,B,select:[...F],paid:bank,rot,faces}));
}
let seed=891531;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n}
function stock(sizes,decide,tag){let B=[],n=0,order=[];for(let i=0;i<sizes.length;i++){let m=sizes[i],root=i===0?null:decide(i,n,B),N=[];if(root!==null){N.push(root);m--;}for(let j=0;j<m;j++)N.push(n++);let p=root===null?(order.length?rnd(order.length+1):0):order.indexOf(root)+(rnd(2)?1:0);order.splice(p,0,...N.filter(v=>v!==root));B.push(N);}while(order.length<3)order.push(n++);run(order,B,tag);}
for(let m=2;m<=9;m++)for(let k=1;k<=8;k++)for(let l=0;l<2;l++)stock(Array(k).fill(m),(i,n,B)=>l?B.at(-1).at(-1):0,'uniform'+[m,k,l]);
for(let k=3;k<=9;k++){let sizes=[k,...Array(2*k).fill(2)];stock(sizes,(i)=>Math.floor((i-1)/2),'allselected'+k);}
for(let i=0;i<100;i++){let r=1+rnd(11),S=Array.from({length:r},()=>2+rnd(6));stock(S,(j,n)=>rnd(10)?rnd(n):null,'random'+i);}
// Explicit pair of distinct clique chords alternating must fail the necessary 4-cycle completion.
for(let n=4;n<=10;n++)for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){A(alt(a,c,b,d));T.negativeOrders++;}
console.log(JSON.stringify({T,sha:HH.digest('hex')}));