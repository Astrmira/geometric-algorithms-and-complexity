
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
function planeBoxes(P,O,T){
 let n=P.length,V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),F=O.map((v,r)=>{let W=[];for(let k=0;k<n;k++)W.push({lo:V[v[k]][r],hi:V[v[k]][r],inc:true,L:k,U:k});for(let k=0;k<=n;k++)W.push({lo:k?V[v[k-1]][r]:-Infinity,hi:k<n?V[v[k]][r]:Infinity,inc:false,L:k,U:k-1});return W;}),G=new Map;
 for(let a of F[0])for(let b of F[1])for(let c of F[2]){let lo=a.lo+b.lo+c.lo,hi=a.hi+b.hi+c.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&b.inc&&c.inc))continue;let A=[a,b,c],g=A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0);G.set(g.join(),g);}
 return maximal([...G.values()]);
}
function maximal(A){let M=new Map(A.map(x=>[x.join(),x]));let B=[...M.values()];return B.filter(x=>!B.some(y=>x!==y&&y.every((v,i)=>v>=x[i])));}
function project(B,mask){return maximal(B.map(x=>x.map((v,r)=>mask>>r&1?v:0)));}
function cells(B,mask=7){let S=new Set;for(let b of B){let L=b.map((v,r)=>mask>>r&1?v:1);for(let x=1;x<=L[0];x++)for(let y=1;y<=L[1];y++)for(let z=1;z<=L[2];z++)S.add([x,y,z].map((v,r)=>mask>>r&1?v:0).join());}return S;}
function equal(A,B){return A.size===B.size&&[...A].every(x=>B.has(x));}
function pairB(O,T,r){let n=O[0].length,q=(r+1)%3,B=[];for(let i=0;i<n;i++){let x=[0,0,0];x[r]=T[r][0][i];x[q]=T[q][i][n-1];B.push(x);}return maximal(B);}

function scores(P){return P.map(p=>[p[0],p[1]-p[0],-p[1]]);}
function get(P,W){let {O,I}=stage(P),T=O.map((v,r)=>table(O,I,r,W[r]));return {O,I,T,D:planeBoxes(P,O,T)};}
function axis(B,r){return Math.max(0,...B.map(p=>p[r]));}
function fiber(B,r,s,t){return Math.max(0,...B.filter(q=>q[r]>=t).map(q=>q[s]));}
function add(S,x,y,z){let k=[x,y,z].join();if(S.has(k))throw Error("overlapping allocation: "+k);S.add(k);}
function test(R,B,C,WR,WB,WC,cut){
 let r=get(R,WR),b=get(B,WB),c=get(C,WC),s=scores(R),n=R.length;
 let cuts=s.map(v=>v[2]).concat([cut]).filter(t=>t>=Math.min(...s.map(v=>v[2]))&&t<=Math.max(...s.map(v=>v[2])));
 let uv=t=>{let i=r.O[2].filter(x=>s[x][2]<=t).length-1,j=r.O[2].filter(x=>s[x][2]<t).length;return [0,i<0?0:r.T[1][0][i],j===n?0:r.T[2][j][n-1]];};
 let u=uv(cut)[1],P=maximal(cuts.filter(t=>t<=cut).map(uv)),Q=maximal(cuts.filter(t=>t>=cut).map(uv).filter(v=>v[1]>=u).map(v=>[0,v[1]-u,v[2]]));
 let Ryz=project(r.D,6),Bzx=project(b.D,5),Cxy=project(c.D,3);
 let pp=cells(P,6),qq=cells(Q,6),rr=cells(Ryz,6);
 let pair=new Set(pp);for(let k of qq){let [x,y,z]=k.split(',').map(Number);add(pair,0,u+y,z);}
 if(!equal(pair,rr))throw Error("pair partition");
 let bx=axis(Bzx,0),bz=axis(Bzx,2),cx=axis(Cxy,0),cy=axis(Cxy,1),pz=axis(P,2),qy=axis(Q,1),qz=axis(Q,2),I=bx+cx,J=u+qy+cy,K=bz+pz;
 let U=new Set,counts=[];
 for(let x=1;x<=bx;x++)for(let y=1;y<=u;y++)for(let z=1;z<=fiber(P,1,2,y)+fiber(Bzx,0,2,x);z++)add(U,cx+x,y,z);
 counts.push(U.size);
 for(let x=1;x<=cx;x++)for(let z=1;z<=pz;z++)for(let y=1;y<=fiber(Cxy,0,1,x)+fiber(P,2,1,z);y++)add(U,x,y,bz+z);
 counts.push(U.size-counts.reduce((a,b)=>a+b,0));
 for(let x=1;x<=bx;x++)for(let y=1;y<=qy;y++)for(let z=1;z<=fiber(Q,1,2,y)+fiber(Bzx,0,2,x);z++)add(U,x,u+cy+y,z);
 counts.push(U.size-counts.reduce((a,b)=>a+b,0));
 for(let x=1;x<=cx;x++)for(let z=1;z<=qz;z++)for(let y=1;y<=fiber(Q,2,1,z);y++)add(U,bx+x,u+fiber(Cxy,0,1,x)+y,z);
 counts.push(U.size-counts.reduce((a,b)=>a+b,0));
 for(let y=1;y<=cy;y++)for(let z=1;z<=bz;z++)for(let x=1;x<=fiber(Cxy,1,0,y)+fiber(Bzx,2,0,z);x++)add(U,x,u+y,z);
 counts.push(U.size-counts.reduce((a,b)=>a+b,0));
 let A=pp.size,G=qq.size,H=cells(Bzx,5).size,F=cells(Cxy,3).size,expect=[bx*A+u*H,cx*A+pz*F,bx*G+qy*H,cx*G,cy*H+bz*F];
 if(counts.some((v,i)=>v!==expect[i]))throw Error("slab count "+counts+" vs "+expect);
 let slab=U.size,ownR=cells(r.D),ownB=cells(b.D),ownC=cells(c.D);
 for(let q of ownR){let [x,y,z]=q.split(',').map(Number);if(x>I)add(U,x,y,z);}
 for(let q of ownB){let [x,y,z]=q.split(',').map(Number);if(y>J)add(U,x,y,z);}
 for(let q of ownC){let [x,y,z]=q.split(',').map(Number);if(z>K)add(U,x,y,z);}
 let own=ownR.size+ownB.size+ownC.size;if(U.size<own)throw Error("quota");
 let Z=R.concat(B,C),W=WR.map((v,i)=>v.concat(WB[i],WC[i])),D=cells(get(Z,W).D);
 for(let k of U)if(!D.has(k))throw Error("outside actual plane "+JSON.stringify({R,B,C,WR,WB,WC,cut,k,counts,u,qy,pz}));
 return {own,slab,tails:U.size-slab,used:U.size,global:D.size,pair:rr.size};
}
function group(n,R0,span,strictD){for(;;){let P=Array.from({length:n},()=>[R0[0]+rand(2*span+1)-span,R0[1]+rand(2*span+1)-span]);let s=scores(P);if([0,1,2].every(r=>new Set(s.map(v=>v[r])).size===n)&&(!strictD||s.every(v=>v[2]!==-R0[1])))return P;}}
let Q={banks:0,roots:0,atomic:0,thick:0,zeroBanks:0,zeroCut:0,own:0,slab:0,tails:0,used:0,global:0,pair:0,maxR:0};
for(let z=0;z<1100;z++){
 let n=2+rand(14),thick=z>=600,zero=z%3===0,cut=-100000;
 let R;for(;;){R=group(n,[0,100000],10000,thick);if(Math.min(...R.map(p=>-p[1]))<cut-20&&Math.max(...R.map(p=>-p[1]))>cut+20&&(!thick||R.every(p=>Math.abs(-p[1]-cut)>20)))break;}
 if(!thick&&z%7===0){R.push([34567,100000]);n++;}
 let nb=thick?1+rand(5):1,nc=thick?1+rand(5):1,B=thick?group(nb,[100000,-100000],5,false):[[100000,-100000]],C=thick?group(nc,[400000,400000],5,false):[[400000,400000]];
 let W=k=>[0,1,2].map(()=>Array.from({length:k},()=>zero?rand(4):1+rand(3)));
 let t=test(R,B,C,W(n),W(nb),W(nc),cut);Q.banks++;Q.roots+=n+nb+nc;Q[thick?'thick':'atomic']++;if(zero)Q.zeroBanks++;if(R.some(p=>-p[1]===cut))Q.zeroCut++;Q.maxR=Math.max(Q.maxR,n);for(let k of Object.keys(t))Q[k]+=t[k];
}
console.log(JSON.stringify(Q,null,2));
