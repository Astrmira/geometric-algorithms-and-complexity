function run(){
function H(P,r,u=-Infinity,v=Infinity){let Q=P.filter(p=>p[r]>=u&&p[(r+1)%3]<=v).sort((a,b)=>a[r]-b[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let x=1;for(let j=0;j<i;j++)if(Q[j][(r+1)%3]<Q[i][(r+1)%3])x=Math.max(x,D[j]+1);D.push(x);m=Math.max(m,x)}return m}
function B(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let h=H(P,r,A[i-1],C[j-1]),e=h-T[i-1][j]-T[i][j-1]+T[i-1][j-1];T[i][j]=h;if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed')}return B}
function L(P,G,Hh,a,c){let z=[];for(let i=0;i<G.length;i++)for(let j=0;j<Hh.length;j++){let[C,D]=G[i],[E,A]=Hh[j];if(D<=E&&A<=a&&C>=c&&P.some(p=>p[0]>=A&&p[1]>=c&&p[2]>=D)&&P.some(p=>p[0]<=a&&p[1]<=C&&p[2]<=E))z.push(i*Hh.length+j)}return z}
function orders(aa,cc,f){let c=aa.map(v=>cc.indexOf(v)),n=aa.length,p=[],use=Array(n).fill(0),count=0;function gen(i){if(i<n){for(let z=0;z<n;z++)if(!use[z]){use[z]=1;p[i]=z;gen(i+1);use[z]=0}return}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(c[i]<c[j]&&p[i]<p[j])return;let P=c.map((v,i)=>[i,v,p[i]]),G=B(P,1),Hs=B(P,2),pt=x=>P[aa.indexOf(x)],list=(x,y=x)=>L(P,G,Hs,pt(x)[0],pt(y)[1]);count++;f({P,G,Hs,pt,list,d:p.slice()})}gen(0);return count}
function maskReach(R,C,LY,LV,LX,LZ){
let A=Array.from({length:R},()=>Array(C).fill(0));for(let [bit,L]of [[1,LY],[2,LV],[4,LX],[8,LZ]])for(let k of L)A[Math.floor(k/C)][k%C]|=bit;
function perms(n){let out=[],p=[];function rec(){if(p.length===n)out.push(p.slice());else for(let i=0;i<n;i++)if(!p.includes(i)){p.push(i);rec();p.pop()}}rec();return out}
let rp=perms(R),cp=perms(C);function canon(A){let best=null;for(let p of rp)for(let q of cp){let s=p.map(i=>q.map(j=>A[i][j].toString(16)).join('')).join('');if(best===null||s<best)best=s}return best}
function parse(s){return Array.from({length:R},(_,i)=>Array.from({length:C},(_,j)=>parseInt(s[i*C+j],16)))}
function good(A){let vals=A.flat();for(let [bit,n]of [[1,2],[2,2],[4,3],[8,3]])if(vals.filter(m=>m&bit).length!==n)return false;if(vals.filter(m=>(m&3)===3).length!==1)return false;for(let bit of [1,2,4,8])for(let i=0;i<R;i++)for(let k=i+1;k<R;k++)for(let j=0;j<C;j++)for(let l=j+1;l<C;l++){let a=!!(A[i][j]&bit),b=!!(A[i][l]&bit),c=!!(A[k][j]&bit),d=!!(A[k][l]&bit);if(a&&d&&!b&&!c||b&&c&&!a&&!d)return false}return true}
if(!good(A))throw Error('initial mask invalid');
let st=canon(A),Q=[st],prev=new Set(Q),moves=0,allowed=0,rejected=0;
for(let t=0;t<Q.length;t++){let s=Q[t],A=parse(s);if(A.flat().every(x=>!!(x&4)===!!(x&8)))throw Error('tight tops equality reachable');
let D=[];for(let i=0;i<R;i++)for(let k=i+1;k<R;k++){let B=A.map(x=>x.slice());for(let j=0;j<C;j++){B[i][j]=A[i][j]|A[k][j];B[k][j]=A[i][j]&A[k][j]}D.push(B)}
for(let j=0;j<C;j++)for(let l=j+1;l<C;l++){let B=A.map(x=>x.slice());for(let i=0;i<R;i++){B[i][j]=A[i][j]|A[i][l];B[i][l]=A[i][j]&A[i][l]}D.push(B)}
for(let B of D){moves++;if(good(B)){allowed++;let z=canon(B);if(!prev.has(z)){prev.add(z);Q.push(z)}}else rejected++}}
return {R,C,initial:st,reachable:Q,moves,allowed,rejected}
}
let triple=[];
let n3=orders(['p','y','q','v','r','w'],['y','p','v','q','w','r'],({d,list})=>{let C=[list('y','v').length,list('y','w').length,list('v','w').length];if(Math.max(...C)<2)throw Error('three private');triple.push({d,common:C})});
let local={states:0,exceptions:[],minTop:Infinity};local.states=orders(['p','y','q','v','x'],['x','y','p','v','q'],({d,list})=>{let X=list('x'),C=list('y','v');local.minTop=Math.min(local.minTop,X.length);if(X.length<4){if(C.length<2)throw Error('one tight diamond');local.exceptions.push({d,top:X.length,common:C.length})}});
let dual={orders:0,states:0,saturatedCases:[]};
for(let aq of [2,3])for(let cp of [2,3]){let aa=['p','y','x','v','z'];aa.splice(aq,0,'q');let cc=['x','y','z','v','q'];cc.splice(cp,0,'p');dual.orders++;dual.states+=orders(aa,cc,({d,list,G,Hs})=>{let X=list('x'),Z=list('z'),C=list('y','v'),U=new Set([...X,...Z]).size;if(X.length<4&&Z.length<4&&C.length<2){if(U<4)throw Error('opposite tight forced');let Y=list('y'),V=list('v');if(Y.length!==2||V.length!==2||X.length!==3||Z.length!==3||C.length!==1)throw Error('residual not saturated');let masks=maskReach(G.length,Hs.length,Y,V,X,Z);dual.saturatedCases.push({aa,cc,d,X:X.length,Z:Z.length,Y:Y.length,V:V.length,common:C.length,union:U,masks})}})}
let seed=0xa731e64b;const rnd=m=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%m};let control={stocks:0,height3:0,oneColor:0,twoColors:0,tightTop:0,forcedA:0,forcedB:0,allFlexible:0,assigned:0};
for(let t=0;t<16000;t++){let n=5+rnd(11),P=[];while(P.length<n){let a=rnd(500),c=rnd(500),p=[a,c,-a-c];if(!P.some(q=>q.some((x,i)=>x===p[i])))P.push(p)}P.sort((p,q)=>p[0]-q[0]);control.stocks++;let R=[];for(let i=0;i<n;i++){let k=1;for(let j=0;j<i;j++)if(P[j][1]>P[i][1])k=Math.max(k,R[j]+1);R.push(k)}if(Math.max(...R)!==3)continue;control.height3++;
let G=B(P,1),Hs=B(P,2),V=[];for(let i=0;i<G.length;i++)for(let j=0;j<Hs.length;j++){let[C,D]=G[i],[E,A]=Hs[j];if(D<=E){let S=P.filter(p=>p[0]>=A&&p[2]>=D),T=P.filter(p=>p[1]<=C&&p[2]<=E);if(S.length&&T.length)V.push({i,j,a:Math.max(A,Math.min(...T.map(p=>p[0]))),c:Math.min(C,Math.max(...S.map(p=>p[1])))});}}
let x=P[0],y=P.reduce((p,q)=>p[1]>q[1]?p:q),base=V.findIndex(b=>G[b.i][0]===y[1]&&G[b.i][1]===y[2]&&Hs[b.j][0]===x[2]&&Hs[b.j][1]===x[0]);if(base<0)throw Error('base');
let lists=P.map(p=>V.flatMap((b,k)=>k!==base&&p[0]>=b.a&&p[1]<=b.c?[k]:[])),M=R.flatMap((r,i)=>r===2?[i]:[]),U=R.flatMap((r,i)=>r===3?[i]:[]);
let cover=[];for(let k=0;k<M.length;){let e=k,best=-1;for(let b of lists[M[k]]){let q=k;while(q+1<M.length&&lists[M[q+1]].includes(b))q++;if(best<0||q>e){e=q;best=b}}if(best<0)throw Error('no color');cover.push(best);k=e+1}
if(cover.length>2)throw Error('three color');control.oneColor+=cover.length===1;control.twoColors+=cover.length===2;let colors=R.map(r=>r===1?base:-1),tight=[],forced=null;
for(let i of U){let spare=lists[i].find(b=>!cover.includes(b));if(spare!==undefined){colors[i]=spare;continue}if(cover.length!==2||lists[i].length!==2)throw Error('rank3 bound');control.tightTop++;let pred=M.filter(j=>P[j][0]<P[i][0]&&P[j][1]>P[i][1]),C=cover.filter(b=>pred.every(j=>lists[j].includes(b)));if(!C.length)throw Error('tight local');if(C.length===1){if(forced!==null&&forced!==C[0])throw Error('opposite tight');forced=C[0]}tight.push({i,pred});}
if(tight.length){if(forced===null)control.allFlexible++;else if(forced===cover[0])control.forcedA++;else control.forcedB++;}
let force=forced??cover[0];for(let t of tight){t.pred.forEach(j=>{if(!lists[j].includes(force))throw Error('forced unavailable');colors[j]=force});colors[t.i]=cover.find(b=>b!==force)}
for(let j of M)if(colors[j]<0)colors[j]=cover.find(b=>lists[j].includes(b));
for(let i=0;i<n;i++){let b=V[colors[i]];if(!b||P[i][0]<b.a||P[i][1]>b.c)throw Error('not eligible');for(let j=i+1;j<n;j++)if(colors[i]===colors[j]&&P[i][1]>P[j][1])throw Error('not chain')}
control.assigned+=n;
}
return {three:{states:n3,rows:triple},local,dual,control};
}
console.log(JSON.stringify(run(),null,2));
