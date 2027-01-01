'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')};let seed=0x56bada92;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function maxs(P){let V=[...new Map(P.map(q=>[q.join(),q])).values()];return V.filter(p=>!V.some(q=>q.every((v,i)=>v>=p[i])&&q.some((v,i)=>v>p[i]))).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);}
function down(P){P=maxs(P);return P.length?P:[[0,0,0]];}
function compose(D,mode){let V=[];for(let m=1;m<8;m++){let W=[[0,0,0]];for(let i=0;i<3;i++)if(m>>i&1){let Q=D[i].map(p=>p.map((v,r)=>mode===2?(r!==i&&(m>>r&1)?0:v):r===i&&m!==(1<<i)?0:v));W=maxs(W.flatMap(p=>Q.map(q=>p.map((v,r)=>v+q[r]))));}V=maxs(V.concat(W));}return V;}
function volume(P){let X=[0,...new Set(P.map(p=>p[0]).filter(x=>x>0))].sort((a,b)=>a-b),Y=[0,...new Set(P.map(p=>p[1]).filter(x=>x>0))].sort((a,b)=>a-b),v=0;for(let i=1;i<X.length;i++)for(let j=1;j<Y.length;j++){let z=Math.max(0,...P.filter(p=>p[0]>=X[i]&&p[1]>=Y[j]).map(p=>p[2]));v+=(X[i]-X[i-1])*(Y[j]-Y[j-1])*z;}return v;}
function count(P){let x=Math.max(0,...P.map(p=>p[0])),y=Math.max(0,...P.map(p=>p[1])),v=0;for(let i=1;i<=x;i++)for(let j=1;j<=y;j++)v+=Math.max(0,...P.filter(p=>p[0]>=i&&p[1]>=j).map(p=>p[2]));return v;}
function wid(P,i){return Math.max(0,...P.map(p=>p[i]));}
function f(P,i,j,t){return Math.max(0,...P.filter(p=>p[i]>=t).map(p=>p[j]));}
function fill(P,i){let a=wid(P,i),q=[];for(let t=0;t<=a;t++){let x=[0,1,2].map(j=>i===j?t:f(P,i,j,t));q.push(x);}return maxs(q);}
function pfaces(P,i,r){return maxs(P.map(p=>p.map((x,j)=>j===r?0:x)));}

const C=[[null,0,0,0],[1,null,1,1],[2,2,null,2],[1,2,0,null]];
function compose4(D){let V=[];for(let m=1;m<16;m++){let W=[[0,0,0]];for(let i=0;i<4;i++)if(m>>i&1){let E=0;for(let j=0;j<4;j++)if(i!==j&&(m>>j&1))E|=1<<C[i][j];W=maxs(W.flatMap(p=>D[i].map(q=>q.map((x,r)=>p[r]+(E>>r&1?0:x)))));}V=maxs(V.concat(W));}return V;}
function sum(P){return maxs(P.flatMap(a=>a));}
function inside(P,q){return P.some(p=>p.every((x,i)=>x>=q[i]));}
function face(P,i){return maxs(P.map(p=>p.map((x,j)=>i===j?0:x)));}
function area(P,i){let [j,k]=[0,1,2].filter(x=>x!==i);return volume(P.map(p=>[p[j],p[k],1]));}
function intersect(P,Q){return maxs(P.flatMap(p=>Q.map(q=>q.map((v,i)=>Math.min(p[i],v)))));}
function add(P,Q){return maxs(P.flatMap(p=>Q.map(q=>q.map((v,i)=>p[i]+v))));}
let Q={controls:0,small:0,wide:0,prismPoints:0,disjointChecks:0,witnessChecks:0,columnHChecks:0,extentChecks:0,cylinderChecks:0,mixedBrute:0,outsideChecks:0,equal:0,strongEqual:0,minSurplus:Infinity,minStrongSurplus:Infinity,degenerate:0};
function check(D,small){D=D.map(down);let S=D.slice(0,3).map(face),K=D[3],U0=compose4([...S,K]),U=compose4(D),V=volume(U),v=volume(U0),a=D.reduce((v,p)=>v+volume(p),0),W=[0,1,2].map(i=>wid(U0,i)),T=S.map((p,i)=>p.map(q=>q.map((x,j)=>j===i?W[i]:x))),AP=S.map((p,i)=>area(p,i)),b=volume(K)+AP.reduce((s,x,i)=>s+x*W[i],0);A(V>=a&&v>=b);Q.controls++;Q[small?'small':'wide']++;Q.minSurplus=Math.min(Q.minSurplus,V-a);Q.minStrongSurplus=Math.min(Q.minStrongSurplus,v-b);if(V===a)Q.equal++;if(v===b)Q.strongEqual++;if(D.some(p=>volume(p)===0))Q.degenerate++;
 let M=add(add(S[0],S[1]),S[2]),R=S.map((_,i)=>compose4([...S.map((q,j)=>i===j?[[0,0,0]]:q),K])),Z=[...U0,...D.slice(0,3).flat()];
 A(JSON.stringify(maxs(Z))===JSON.stringify(U));Q.mixedBrute++;
 for(let i=0;i<3;i++){let j=(i+1)%3,k=(i+2)%3,w=wid(R[i],i);A(w===W[i]&&w===wid(S[j],i)+Math.max(wid(K,i),wid(S[k],i)));A(volume(intersect(T[i],U0))===AP[i]*W[i]);Q.extentChecks++;Q.cylinderChecks++;}
 if(!small)return;
 let used=new Set;
 for(let i=0;i<3;i++){let j=(i+1)%3,k=(i+2)%3,N=0;
  for(let t=1;t<=W[i];t++){
   let h=Math.max(0,...R[i].filter(p=>p[i]>=t).map(p=>p[k])),p=[0,0,0];p[i]=t;p[k]=h;A(inside(R[i],p));Q.witnessChecks++;
   for(let x=1;x<=wid(S[i],j);x++)for(let y=1;y<=Math.max(0,...S[i].filter(p=>p[j]>=x).map(p=>p[k]));y++){
    let q=[0,0,0];q[i]=t;q[j]=x;q[k]=h+y;A(inside(U0,q)&&!inside(R[i],q)&&!inside(K,q),'prism geometry');let l=q.join();A(!used.has(l),'disjoint');used.add(l);N++;Q.prismPoints++;Q.disjointChecks++;
   }
  }
  A(N===AP[i]*W[i]);
  for(let t=1;t<=wid(S[i],j);t++){let h=Math.max(0,...R[j].filter(p=>p[j]>=t).map(p=>p[i]));A(h===Math.max(wid(K,i),wid(S[k],i)));Q.columnHChecks++;}
 }
 A(used.size===b-volume(K));
 let L=[0,1,2].map(i=>wid(U,i)),outside=0,overlap=0;for(let x=1;x<=L[0];x++)for(let y=1;y<=L[1];y++)for(let z=1;z<=L[2];z++){let p=[x,y,z],n=D.slice(0,3).filter(q=>inside(q,p)).length;if(!inside(U0,p)){A(n<=1);outside+=n;Q.outsideChecks++;}else overlap+=n;}
 A(outside+v===V&&overlap+outside+volume(K)===a);
}
for(let t=0;t<2500;t++)check(Array.from({length:4},()=>Array.from({length:1+rand(6)},()=>Array.from({length:3},()=>rand(9)))),true);
for(let t=0;t<100000;t++)check(Array.from({length:4},()=>Array.from({length:1+rand(5)},()=>Array.from({length:3},()=>1+rand(12)))),false);
for(let t=0;t<1000;t++)check(Array.from({length:4},()=>Array.from({length:1+rand(7)},()=>Array.from({length:3},()=>rand(6001)))),false);
console.log(JSON.stringify(Q,null,2));