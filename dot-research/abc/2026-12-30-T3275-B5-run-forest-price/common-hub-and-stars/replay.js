'use strict';
const assert=require('node:assert/strict'),K=(a,b)=>a<b?a+','+b:b+','+a;let seed=114621;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>6)%n;}
const T={stocks:0,exhaustive:0,random:0,maxRoots:0,stars:0,paid:0,darts:0,faces:0,force:0,projection:0,centralSCC:0,cellSCC:0,profiles:0,dedicatedProfiles:0,uniformOpp:0,representatives:0,maxPrice:0,example:null};
function stock(W,testProfiles=false,kind='random'){
 let r=W.length/2,n=0,R=[],C=[],col=[],run=[],cell=[],center=[];for(let i=0;i<W.length;i++){let L=[];for(let w of W[i]){let A=[];for(let j=0;j<Math.abs(w);j++){A.push(n);R.push(n);col[n]=i%2;run[n]=i;cell[n]=C.length;n++;}let p=w<0?A.at(-1):A[0];center[p]=true;let q={A,p,i};C.push(q);L.push(q);}W[i]=L;}
 let base=2*n,S=C.filter(x=>x.A.length>1),N=base+2*r+2*S.length,E=[],Rot=Array.from({length:N},()=>[]),D=new Set,add=(a,b,t)=>{let k=K(a,b);assert(!D.has(k));D.add(k);E.push([a,b,t]);},pOf=i=>base+i,hOf=j=>base+2*r+2*j;
 for(let a=0;a<n;a++){add(a,n+a,'F');add(n+a,(a+1)%n,'F');Rot[n+a]=[(a+1)%n,a];}
 for(let i=0;i<2*r;i++){let p=pOf(i),prev=pOf((i+2*r-1)%(2*r)),next=pOf((i+1)%(2*r)),ports=[];if(i%2===0)add(p,p+1,'M');else add(p,next,'C');
  for(let c of W[i]){let a=c.p,A=c.A;if(A.length===1){add(a,p,'C');ports.push(a);Rot[a]=[n+a,p,n+(a+n-1)%n];continue;}let j=S.indexOf(c),hp=hOf(j),hm=hp+1,L=A.filter(b=>b!==a);add(hp,hm,'M');add(hm,p,'C');add(a,hm,'C');add(a,p,'C');for(let b of L){add(b,hp,'C');Rot[b]=[n+b,hp,n+(b+n-1)%n];}Rot[hp]=[hm,...L];if(a===A[0]){ports.push(a,hm);Rot[a]=[n+a,hm,p,n+(a+n-1)%n];Rot[hm]=[p,a,hp];}else{ports.push(hm,a);Rot[a]=[n+a,p,hm,n+(a+n-1)%n];Rot[hm]=[p,hp,a];}}
  Rot[p]=[prev,...ports,next];}
 let seen=new Set,F=0;for(let a=0;a<N;a++)for(let b of Rot[a]){assert(Rot[b].includes(a)&&D.has(K(a,b)));let start=a+','+b;if(seen.has(start))continue;let i=a,j=b;F++;do{let k=i+','+j;assert(!seen.has(k));seen.add(k);let L=Rot[j],h=L.indexOf(i);[i,j]=[j,L[(h+1)%L.length]];}while(i+','+j!==start);}assert.equal(seen.size,2*E.length);assert.equal(N-E.length+F,2);T.darts+=seen.size;T.faces+=F;
 let mat=p=>base+((p-base)^1),adj=Array.from({length:N},()=>[]);for(let[a,b,t]of E)if(t==='C'){adj[a].push(b);adj[b].push(a);}let U=[];for(let a=0;a<n;a++){let L=adj[a].slice(),Q=new Set(L);for(let k=0;k<L.length;k++)for(let v of adj[mat(L[k])])if(v>=base&&!Q.has(v)){Q.add(v);L.push(v);}assert(!L.some(v=>Q.has(mat(v))));U.push(Q);T.force+=Q.size;for(let p=base;p<base+2*r;p++)assert.equal(Q.has(p),(p-base)%2===col[a]);}
 let has=(a,b)=>a!==b&&(col[a]!==col[b]||cell[a]===cell[b]&&!!(center[a]||center[b]));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){assert.equal([...U[a]].some(p=>U[b].has(mat(p))),has(a,b));T.projection++;}
 let hiddenReach=p=>{let L=[p],Q=new Set(L);for(let k=0;k<L.length;k++)for(let v of adj[mat(L[k])])if(v>=base&&!Q.has(v)){Q.add(v);L.push(v);}return Q;};
 for(let p=base;p<base+2*r;p++){let H=hiddenReach(p);for(let q=base;q<base+2*r;q++)assert.equal(H.has(q),(p-base)%2===(q-base)%2);T.centralSCC++;}
 for(let j=0;j<S.length;j++){let {A,p,i}=S[j],hp=hOf(j),hm=hp+1;assert(!hiddenReach(hp).has(hm));assert(!hiddenReach(hm).has(hp));assert(!hiddenReach(pOf(i)).has(hp));for(let a=0;a<n;a++){assert.equal(U[a].has(hp),A.includes(a)&&a!==p);assert.equal(U[a].has(hm),a===p||col[a]!==i%2);}T.cellSCC++;}
 T.stocks++;T[kind]++;T.maxRoots=Math.max(T.maxRoots,n);T.stars+=S.length;T.paid+=r+S.length;T.maxPrice=Math.max(T.maxPrice,r+S.length);if(!T.example&&S.length>=4)T.example={r,n,W:W.map(L=>L.map(c=>[c.A,c.p])),paid:r+S.length,edges:E.map(e=>e.slice()),Rot};
 if(testProfiles){assert(n<=12);let G=Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>has(a,b))),EE=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(G[a][b])EE.push([a,b]);
  let all=[];for(let m=1;m<3**n;m++){let Z=m,A=[],B=[];for(let a=0;a<n;a++){let q=Z%3;Z=Math.floor(Z/3);if(q===1)A.push(a);else if(q===2)B.push(a);}if(!A.length||!B.length||A[0]>B[0]||!A.every(a=>B.every(b=>G[a][b])))continue;let cut=(a,b,L)=>L.some(x=>a<x&&x<b)&&L.some(x=>x<a||b<x);if(EE.some(([a,b])=>[A,B].some(C=>cut(a,b,C)&&!C.includes(a)&&!C.includes(b))))continue;T.profiles++;let covers=S.filter(c=>c.A.some(a=>a!==c.p&&(A.includes(a)&&B.includes(c.p)||B.includes(a)&&A.includes(c.p))));assert(covers.length<=1);if(covers.length){T.dedicatedProfiles++;let c=covers[0],i=c.i,oppA=A.filter(a=>col[a]!==i%2),oppB=B.filter(a=>col[a]!==i%2);assert(!oppA.length||!oppB.length);T.uniformOpp++;
   if(c.A.every(a=>a===c.p||(A.includes(a)&&B.includes(c.p)||B.includes(a)&&A.includes(c.p)))){let z=oppA.length?A:oppB.length?B:A;let q=c.A.find(a=>z.includes(a));assert(q!==undefined);assert(![...oppA,...oppB].some(b=>A.includes(q)&&B.includes(b)||B.includes(q)&&A.includes(b)));T.representatives++;}}
  }
 }
}
let choices=[[1],[2],[-3],[1,2],[2,1]];
for(let r=2;r<=3;r++){let total=choices.length**(2*r);for(let j=0;j<total;j++){let q=j,W=[];for(let i=0;i<2*r;i++){W.push(choices[q%choices.length].slice());q=Math.floor(q/choices.length);}let n=W.flat().reduce((s,v)=>s+Math.abs(v),0);stock(W,r===2&&n<=8,'exhaustive');}}
for(let r=2;r<=10;r++)for(let j=0;j<150;j++){let W=Array.from({length:2*r},()=>Array.from({length:1+rand(3)},()=>{let k=1+rand(4);return k===1||rand(2)?k:-k;}));stock(W,false,'random');}
console.log(JSON.stringify(T));
