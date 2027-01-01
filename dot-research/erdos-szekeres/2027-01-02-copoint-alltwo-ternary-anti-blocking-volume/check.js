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
let Q={stocks:0,exhaustive:0,random:0,continuous:0,empty:0,equal:0,fillChecks:0,faceChecks:0,slabRows:0,coreChecks:0,hingeBinary:0,hingeRational:0,minSurplus:1e9,maxKidVolume:0};
function check(D,kind,scan=true){D=D.map(down);let T=compose(D,2),v=volume(T),s=D.reduce((n,p)=>n+volume(p),0);A(v>=s,'original '+JSON.stringify({D,T,s,v}));if(scan){A(v===count(T));for(let p of D)A(count(p)===volume(p));}Q.stocks++;Q[kind]++;Q.minSurplus=Math.min(Q.minSurplus,v-s);Q.maxKidVolume=Math.max(Q.maxKidVolume,...D.map(volume));if(v===s)Q.equal++;
 let a=D.map((p,i)=>wid(p,i));if(a.some(x=>!x)){Q.empty++;return;}
 if(!scan)return;
 let R=D.map((p,i)=>fill(p,i)),U=compose(R,2),u=volume(U),r=R.reduce((n,p)=>n+volume(p),0);A(v-s>=u-r&&u-r>=0,'fill surplus');Q.fillChecks++;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){A(JSON.stringify(pfaces(R[i],i,j))===JSON.stringify(pfaces(D[i],i,j)),'face');Q.faceChecks++;}
 let B=a.reduce((x,y)=>x*y,1),core=0,extra=0,raw=0,totalAbove=0,one=0;
 for(let i=0;i<3;i++){let [j,k]=[0,1,2].filter(r=>r!==i);for(let t=1;t<=a[i];t++){let x=f(R[i],i,j,t),y=f(R[i],i,k,t),p=Math.min(x,a[j]),q=Math.min(y,a[k]);core+=p*q;one+=(x-p)*(y-q);}}
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let k=3-i-j;
  for(let x=1;x<=a[i];x++)for(let y=1;y<=a[j];y++){let b=f(R[i],i,k,x),d=f(R[j],j,k,y),I=Math.max(0,b-a[k]),J=Math.max(0,d-a[k]),tail=Math.max(0,b+d-a[k]),n=Number(y<=f(R[i],i,j,x))*I+Number(x<=f(R[j],j,i,y))*J,z=Math.max(0,Math.min(b,a[k])+Math.min(d,a[k])-a[k]);A(tail-n>=z);raw+=tail;totalAbove+=n;extra+=z;Q.slabRows++;}
 }
 A(r===core+one+totalAbove);A(B+extra>=core);A(u>=B+one+raw);A(u-r>=B+extra-core);Q.coreChecks++;
}
function ideals(L,H){let P=[];for(let a=L;a<=H;a++)for(let b=L;b<=H;b++)for(let c=L;c<=H;c++)P.push([a,b,c]);let D=new Map;for(let m=0;m<1<<P.length;m++){let Q=down(P.filter((_,i)=>m>>i&1));D.set(JSON.stringify(Q),Q);}return [...D.values()];}
for(let [l,h]of [[0,1],[1,2]]){let D=ideals(l,h);for(let p of D)for(let q of D)for(let r of D)check([p,q,r],'exhaustive');}
for(let t=0;t<1500;t++)check(Array.from({length:3},()=>Array.from({length:1+rand(6)},()=>Array.from({length:3},()=>rand(11)))),'random');
for(let t=0;t<1000;t++)check(Array.from({length:3},()=>Array.from({length:1+rand(8)},()=>Array.from({length:3},()=>rand(6001)))),'continuous',false);
function hinge(z,q){let [a,b,c,d,e,f]=z;return q*q+q*(Math.max(0,c+e-q)+Math.max(0,a+f-q)+Math.max(0,b+d-q))-(a*b+c*d+e*f);}
for(let m=0;m<64;m++){A(hinge(Array.from({length:6},(_,k)=>(m>>k)&1),1)>=0);Q.hingeBinary++;}
for(let t=0;t<100000;t++){let q=1+rand(100),z=Array.from({length:6},()=>rand(q+1)),g=hinge(z,q);A(g>=0);Q.hingeRational++;}
console.log(JSON.stringify(Q,null,2));