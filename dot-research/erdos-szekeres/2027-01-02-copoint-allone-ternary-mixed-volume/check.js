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

const Q={classAssignments:0,transitive:0,actualTriangleTypes:{},triangleStocks:0,fullInput:0,exhaustive:0,random:0,continuous:0,equal:0,planarInputs:0,planarSliceChecks:0,prismChecks:0,mixedEqual:0,outerChecks:0,mixedMinimum:Infinity};
function col(P){let n=P.length,C=Array.from({length:n},()=>Array(n).fill(null));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=P[j].map((v,r)=>v-P[i][r]),R=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[R[0]]===d[R[1]]||d[R[1]]===d[R[2]])return null;C[i][j]=R[2];C[j][i]=R[0];}return C;}
function trans(C){for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)if(i!==j&&j!==k&&i!==k&&C[i][j]===C[j][k]&&C[i][k]!==C[i][j])return false;return true;}
for(let m=0;m<8;m++){let C=Array.from({length:3},()=>Array(3).fill(null)),q=0;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){C[i][j]=(m>>q&1)?i:j;C[j][i]=(m>>q++&1)?j:i;}Q.classAssignments++;if(trans(C)){A(m===0||m===7);Q.transitive++;}}
for(let t=0;t<10000;t++){let P=Array.from({length:3},()=>[rand(1001),rand(1001),0]),C=col(P);if(!C)continue;let O=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)O.push(3-C[i][j]-C[j][i]);if(new Set(O).size!==3)continue;let w=[0,1,2].map(i=>new Set(C[i].filter(x=>x!==null)).size).join();A(w==='1,1,1'||w==='2,2,2');Q.actualTriangleTypes[w]=(Q.actualTriangleTypes[w]||0)+1;Q.triangleStocks++;}
function sum(L){let M=[[0,0,0]];for(let R of L)M=maxs(M.flatMap(p=>R.map(q=>q.map((x,j)=>x+p[j]))));return M;}
function project(P,i){return maxs(P.map(p=>p.map((x,j)=>i===j?0:x)));}
function area(P,i){let [j,k]=[0,1,2].filter(x=>x!==i);return volume(P.map(p=>[p[j],p[k],1]));}
function slice(P,z){return maxs(P.filter(p=>p[2]>=z).map(p=>[p[0],p[1],1]));}
function mixed(S,scan){let A0=S.map((p,i)=>area(p,i)),M=sum(S),R=sum(S.slice(0,2)),V=volume(M),s=A0.reduce((v,a,i)=>v+a*S.reduce((n,p,j)=>n+(i!==j?wid(p,i):0),0),0);
 A(V>=s,'mixed '+JSON.stringify({S,M,V,s}));Q.mixedMinimum=Math.min(Q.mixedMinimum,V-s);if(V===s)Q.mixedEqual++;Q.prismChecks++;
 A(volume(R)===A0[0]*wid(S[1],0)+A0[1]*wid(S[0],1));
 if(scan){let c=wid(S[0],2),d=wid(S[1],2),e=wid(S[2],0),f=wid(S[2],1),total=0,g0=0,g1=0;
  for(let z=1;z<=c+d;z++){let T=slice(R,z),W=slice(M,z),u=volume(T),v=volume(W),h=wid(T,1),w=wid(T,0);A(v>=u+A0[2]+e*h&&v>=u+A0[2]+f*w,'planar strips');if(z<=c){A(h>=wid(slice(S[0],z),1));g0+=h;}else{A(w===wid(slice(S[1],z-c),0));g1+=w;}total+=v;Q.planarSliceChecks++;}
  A(total===V&&g0>=A0[0]&&g1===A0[1]);
 }
 return {M,V};
}
function check(D,kind,scan){D=D.map(down);let S=D.map((p,i)=>project(p,i)),{M,V}=mixed(S,scan),P=compose(D,1),v=volume(P),s=D.reduce((a,p)=>a+volume(p),0);
 A(v>=s,'all-one');Q.fullInput++;Q[kind]++;if(v===s)Q.equal++;
 if(scan){A(v===count(P)&&V===count(M));let L=Math.max(...P.map(p=>p[0])),H=Math.max(...P.map(p=>p[1])),K=Math.max(...P.map(p=>p[2])),inner=0,outer=0,m=0;for(let x=1;x<=L;x++)for(let y=1;y<=H;y++)for(let z=1;z<=K;z++){let p=[x,y,z],inM=M.some(q=>q.every((v,i)=>v>=p[i])),n=D.filter(R=>R.some(q=>q.every((v,i)=>v>=p[i]))).length;if(inM){m++;inner+=n;}else{A(n<=1);outer+=n;Q.outerChecks++;}}A(m===V&&inner<=V&&inner+outer===s&&V+outer===v);}
}
function ideals(L,H){let P=[];for(let a=L;a<=H;a++)for(let b=L;b<=H;b++)for(let c=L;c<=H;c++)P.push([a,b,c]);let D=new Map;for(let m=0;m<1<<P.length;m++){let R=down(P.filter((_,i)=>m>>i&1));D.set(JSON.stringify(R),R);}return [...D.values()];}
for(let [l,h]of [[0,1],[1,2]]){let D=ideals(l,h);for(let p of D)for(let q of D)for(let r of D)check([p,q,r],'exhaustive',true);}
for(let t=0;t<1500;t++)check(Array.from({length:3},()=>Array.from({length:1+rand(6)},()=>Array.from({length:3},()=>rand(11)))),'random',true);
for(let t=0;t<1000;t++)check(Array.from({length:3},()=>Array.from({length:1+rand(8)},()=>Array.from({length:3},()=>rand(6001)))),'continuous',false);
for(let t=0;t<5000;t++){let P=Array.from({length:3},(_,i)=>maxs(Array.from({length:1+rand(7)},()=>[0,1,2].map(j=>j===i?0:rand(21)))));mixed(P,true);Q.planarInputs++;}
console.log(JSON.stringify(Q,null,2));