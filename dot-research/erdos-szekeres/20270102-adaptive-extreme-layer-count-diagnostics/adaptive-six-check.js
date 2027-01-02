
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
function arcs(P,W){let n=P.length,{O,I}=stage(P),T=W.map((w,r)=>table(O,I,r,w)),E=[];
for(let r=0;r<3;r++){let H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-((i+1<n)?T[r][i+1][j]:0),m=p(i,j)-p(i,j-1);if(m<0)throw Error("negative");if(m)H.push([i,j,m,O[r][i],O[(r+1)%3][j]]);}E.push(H);}return {E,O,I,T};}



const score=p=>[p[0],p[1]-p[0],-p[1]];
function E(P){let n=P.length;if(!n)return [[],[],[]];let a=arcs(P,[0,1,2].map(()=>P.map(()=>1))),Z=P.map(score);return a.E.map((L,r)=>L.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3],e[2]]));}
function minLayer(P,r){let Z=P.map(score),p=(r+1)%3;return P.map((_,i)=>i).filter(i=>!Z.some(x=>x[r]<Z[i][r]&&x[p]<Z[i][p]));}
function check(P,r,ES){let p=(r+1)%3,q=(r+2)%3,A=minLayer(P,r),B=P.filter((_,i)=>!A.includes(i)),EB=E(B),mu=0,N=0;for(let [ei,eo,em] of ES[p])for(let [fi,fo,fm] of ES[q])if(eo<=fi){let a=Math.max(fo,-ei-fi),c=Math.min(ei,-fo-eo),s=ES[r].reduce((v,[i,o,m])=>v+(i>=a&&o<=c?m:0),0),b=EB[r].reduce((v,[i,o,m])=>v+(i>=a&&o<=c?m:0),0);if(s<b||s>b+1)throw Error('delta');mu+=(s-b)*em*fm;N+=em*fm;}return {r,a:A.length,b:B.length,mu,N};}
function gen(n,t){let P;if(t%5===0)return Array.from({length:n},()=>[rand(2000001),rand(2000001)]);let na=2+rand(n-1),d=Array.from({length:na},(_,i)=>100*i);for(let i=0;i<na;i++){let j=i+rand(na-i);[d[i],d[j]]=[d[j],d[i]];}let A=[],x=0;for(let i=0;i<na;i++){if(i)x+=Math.max(1,d[i-1]-d[i]+1)+1+rand(t%2?50:2000);A.push([x,-x-d[i]]);}let Q=A.slice();for(let i=na;i<n;i++){let u=Q[rand(t%3?A.length:Q.length)],da=1+rand(t%2?200:10000),dc=1+rand(t%2?200:10000);Q.push([u[0]+da,u[1]+dc]);}return Q.map(([a,c])=>[a,a+c]);}

function V(E){let v=0;for(let a of E[0])for(let b of E[1])for(let c of E[2])if(c[1]<=a[0]&&a[1]<=b[0]&&b[1]<=c[0]&&a[1]+b[1]+c[1]<=0&&a[0]+b[0]+c[0]>=0)v+=a[2]*b[2]*c[2];return v;}
function check6(P){let Z=P.map(score),n=P.length;if([0,1,2].some(r=>new Set(Z.map(p=>p[r])).size!==n))return null;let v=V(E(P)),out=[];for(let r=0;r<3;r++)for(let sign of [1,-1]){let q=(r+1)%3,A=P.map((_,i)=>i).filter(i=>!Z.some(x=>sign*x[r]<sign*Z[i][r]&&sign*x[q]<sign*Z[i][q])),B=P.filter((_,i)=>!A.includes(i)),vb=V(E(B));out.push({r,sign,nA:A.length,vb,slack:v-vb-A.length});}let M=Math.max(...out.map(x=>x.slack)),min=Math.min(...out.map(x=>x.slack));return{v,M,min,out};}
let Q={stocks:0,random:0,mutations:0,badOne:0,badAll:null,byN:{},best:null};
function log(P,r,mode){if(!r)return;Q.stocks++;Q[mode]++;if(r.min<0)Q.badOne++;let n=P.length,key=n.toString();if(!(key in Q.byN)||r.M<Q.byN[key])Q.byN[key]=r.M;if(!Q.best||r.M<Q.best.r.M||r.M===Q.best.r.M&&r.v-P.length<Q.best.r.v-Q.best.P.length)Q.best={P,r};if(r.M<0){let gp=true;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){let a=P[i],b=P[j],c=P[k];if((b[0]-a[0])*(c[1]-a[1])===(b[1]-a[1])*(c[0]-a[0]))gp=false;}if(gp)Q.badAll={P,r};}}
for(let t=0;t<20000&&!Q.badAll;t++){let n=5+rand(t<14000?13:35),P=gen(n,t),r=check6(P);log(P,r,'random');}
for(let t=0;t<240&&!Q.badAll;t++){let n=6+rand(11),P=Array.from({length:n},()=>[rand(20001)-10000,rand(20001)-10000]),r=check6(P);if(!r)continue;for(let j=0;j<160&&!Q.badAll;j++){let i=rand(n),S=P.map(x=>x.slice()),s=[100,1000,10000][rand(3)];S[i]=[S[i][0]+rand(2*s+1)-s,S[i][1]+rand(2*s+1)-s];let z=check6(S);log(S,z,'mutations');if(z&&(z.M<r.M||z.M===r.M&&(z.v<=r.v||rand(5)===0)||rand(60)===0)){P=S;r=z;}}}
console.log(JSON.stringify(Q));
