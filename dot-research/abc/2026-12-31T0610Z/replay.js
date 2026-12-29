/* Actual shared-site R3 K3 twenty-one-site eight-support lower, exact rational. */
const G=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a};
class Q{constructor(a,b=1n){if(a instanceof Q){this.a=a.a;this.b=a.b;return}a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}if(!b)throw Error("zero");let g=G(a,b);this.a=a/g;this.b=b/g}
add(x){x=new Q(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
sub(x){x=new Q(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
mul(x){x=new Q(x);return new Q(this.a*x.a,this.b*x.b)}
div(x){x=new Q(x);return new Q(this.a*x.b,this.b*x.a)}
neg(){return new Q(-this.a,this.b)}
abs(){return this.a<0n?this.neg():this}
cmp(x){let a=this.sub(x).a;return a<0n?-1:a>0n?1:0}
toString(){return this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),dot=(a,b)=>a.reduce((s,x,i)=>s.add(x.mul(b[i])),q(0)),norm=p=>dot(p,p),mul=(a,s)=>a.map(x=>x.mul(s)),sum=a=>a.reduce((s,x)=>s.add(x),q(0)),assert=x=>{if(!x)throw Error("assert")};

function intPt(p){let D=p.reduce((x,y)=>x/G(x,y.b)*y.b,1n);return{v:p.map(x=>x.a*(D/x.b)),d:D}}
function idot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function score(u,v){return 2n*u.d*idot(u.v,v.v)-v.d*idot(u.v,u.v)}
let seed=428271;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}function ri(a,b){return a+Math.floor(rnd()*(b-a+1))}
function lp(A){let n=A.length,m=A[0].length,M=m+n+1,T=Array.from({length:n+1},()=>Array(M).fill(q(0))),B=[];for(let i=0;i<n;i++){for(let j=0;j<m;j++)T[i][j]=q(A[i][j]?1:0);T[i][m+i]=q(1);T[i][M-1]=q(1);B.push(m+i)}for(let j=0;j<m;j++)T[n][j]=q(-1);let piv=0;for(;;){let k=T[n].slice(0,M-1).findIndex(x=>x.a<0n);if(k<0)break;let l=-1,br=null;for(let i=0;i<n;i++)if(T[i][k].a>0n){let r=T[i][M-1].div(T[i][k]);if(l<0||r.cmp(br)<0||(r.cmp(br)===0&&B[i]<B[l])){l=i;br=r}}assert(l>=0);let z=T[l][k];T[l]=T[l].map(x=>x.div(z));for(let i=0;i<=n;i++)if(i!==l&&T[i][k].a){let z=T[i][k];T[i]=T[i].map((x,j)=>x.sub(z.mul(T[l][j])))}B[l]=k;assert(++piv<1000)}
 let y=Array(m).fill(q(0));for(let i=0;i<n;i++)if(B[i]<m)y[B[i]]=T[i][M-1];let x=T[n].slice(m,m+n),W=T[n][M-1];assert(sum(x).cmp(W)===0&&sum(y).cmp(W)===0);return{x,y,W,piv}}
function pop(k){let t=0;while(k){k&=k-1;t++}return t}
function run(P,T,kind,signed=false){let n=P.length,d=P[0].length,m=T.length,A=P.map(p=>T.map(t=>q(t.a).add(dot(t.b,p.slice(0,-1))).cmp(p.at(-1))>0));assert(P.every(p=>p.at(-1).a>0n)&&T.every((_,i)=>A.some(r=>r[i])));
 let K=n,sol=0,all=(1<<m)-1,coreCol=A.map(c=>c.reduce((m,v,i)=>v?m|1<<i:m,0));
 for(let k=1;k<1<<n;k++){let b=0;for(let j=0;j<n;j++)if(k>>j&1)b|=coreCol[j];if(b===all&&pop(k)<=K){K=pop(k);sol=k}}
 assert(sol);let {x,y,W,piv}=lp(A),g=signed?2:K,h=Math.ceil(g/2);assert(g>=K-1&&W.cmp(g)<=0);
 const G=Array.from({length:g},(_,i)=>Array.from({length:h},(_,j)=>q(j===Math.floor(i/2)?i%2?-1:1:0))),c=q(1000),L=q(1000),M=q(10000000);
 const C=P.map(p=>{let X=q(1).div(p.at(-1)),Y=p.slice(0,-1).map(z=>z.mul(X)),D=q(1).add(L.mul(X)),B=[L.mul(X).div(D),...Y.map(z=>z.div(c.mul(D))),...Array(h).fill(q(0))];return mul(B,q(1).div(norm(B)))});
 const V=[];for(let r of T)for(let j=0;j<g;j++)V.push([q(1).add(r.a.div(L)).div(2),...r.b.map(z=>c.mul(z).div(2)),...G[j].map(z=>z.mul(M))]);
 let PP=C.concat(V).map(intPt),N=PP.length,rows=Array.from({length:N},()=>[]),cols=Array.from({length:N},()=>[]),ties=0,classes=0;
 assert(new Set(PP.map(p=>p.v.join()+"/"+p.d)).size===N);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){let z=score(PP[i],PP[j]),s=z>0n;if(!z)ties++;if(i<n&&j<n)assert(s);else if(i<n)assert(s===A[i][Math.floor((j-n)/g)]);else if(j<n)assert(!s);else if((i-n)%g!==(j-n)%g){assert(!s);classes++}if(s){rows[j].push(i);cols[i].push(j)}}
 const xP=x.concat(Array(V.length).fill(q(0))),yP=Array(n).fill(q(0)).concat(y.flatMap(w=>Array(g).fill(w.div(g))));
 assert(rows.every(r=>sum(r.map(i=>xP[i])).cmp(1)>=0)&&cols.every(r=>sum(r.map(i=>yP[i])).cmp(1)<=0)&&sum(xP).cmp(W)===0&&sum(yP).cmp(W)===0);
 let subset=0,pair=0;for(let s=0;s<1<<n;s++){if(pop(s)>=K)continue;let b=0;for(let j=0;j<n;j++)if(s>>j&1)b|=coreCol[j];assert(b!==all);let miss=0;while(b>>miss&1)miss++;for(let k=0;k<g;k++)assert(rows[n+miss*g+k].every(i=>i<n?!(s>>i&1):(i-n)%g===k));subset++}
 if(K===3&&g===2){let masks=cols.map(c=>c.reduce((m,j)=>m|(1n<<BigInt(j)),0n)),All=(1n<<BigInt(N))-1n;for(let i=0;i<N;i++)for(let j=i;j<N;j++){assert((masks[i]|masks[j])!==All);pair++}}
 return {kind,d,n,m,g,h,K,sites:N,LP:String(W),piv,physicalSigns:N*N,classes,ties,missingSubsets:subset,primalRows:N,dualCols:N,pair};
}
let R={banks:[]};
for(let d=2;d<=4;d++)for(let t=0;t<24;t++){
 let n=5+t%4,P=[],seen=new Set;while(P.length<n){let p=Array.from({length:d-1},()=>q(ri(-10,10),3)).concat(q(ri(2,20),3)),key=p.join();if(!seen.has(key)){seen.add(key);P.push(p)}}
 let T=[],keys=new Set,nr=6+t%6;while(T.length<nr){let b=Array.from({length:d-1},()=>q(ri(-7,7),3)),a=q(ri(-10,15),3),key=[a,...b].join();if(keys.has(key))continue;let s=P.map(p=>dot(b,p.slice(0,-1)).add(a).cmp(p.at(-1)));if(!s.some(x=>x>0)||s.some(x=>x===0))continue;keys.add(key);T.push({a,b})}
 R.banks.push(run(P,T,"random"));
}
for(let n=2;n<=8;n++){let P=Array.from({length:n},(_,i)=>[q(i,10),q(2).add(q(i,10).mul(q(i,10)))]),T=P.map(p=>({a:q(2).sub(p[0].mul(p[0])).add(q(1,1000)),b:[p[0].mul(2)]}));R.banks.push(run(P,T,"singletons"))}
for(let m of [2,3,4,6,10]){let C=[[0,0],[1,0],[0,1]],QQ=[[1,-1],[1,2],[-2,-1]],P=[],T=[],h=q(1,100*m);for(let i=0;i<3;i++){let b=C[i].map(qx=>q(qx)),Q=QQ[i].map(qx=>q(qx)),e=[Q[1].neg(),Q[0]],z=norm(Q);for(let j=0;j<m;j++){let t=h.mul(j),p=b.map((x,k)=>x.add(t.mul(e[k])).add(t.mul(t).mul(Q[k]))),n=Q.map((x,k)=>x.sub(t.mul(2).mul(e[k]))),beta=dot(n,b).sub(z.mul(t).mul(t)).add(z.mul(h).mul(h).div(2));P.push(p.concat(q(2)));T.push({a:q(2).sub(beta),b:n})}}if(m<=4)R.banks.push(run(P,T,"threeCluster",true));}
R.codes=[];for(let g of [2,3,4,5,8,16,32,64]){let h=8*Math.ceil(Math.log2(g)),G=[];while(G.length<g){let x=Array.from({length:h},()=>rnd()<.5?-1:1);if(G.every(y=>x.reduce((s,a,i)=>s+(a!==y[i]),0)>h/4))G.push(x)}let min=h;for(let i=0;i<g;i++)for(let j=i+1;j<g;j++){let d=G[i].reduce((s,a,k)=>s+(a!==G[j][k]),0);assert(4*d>h);min=Math.min(min,d)}R.codes.push({g,h,min,pairs:g*(g-1)/2,words:G.map(x=>x.map(z=>z>0?"1":"0").join(""))})}
R.totals={banks:R.banks.length,Ks:[...new Set(R.banks.map(r=>r.K))].sort((a,b)=>a-b),...Object.fromEntries(["sites","physicalSigns","classes","ties","missingSubsets","primalRows","dualCols","pair","piv"].map(k=>[k,R.banks.reduce((s,r)=>s+r[k],0)])),codePairs:R.codes.reduce((s,r)=>s+r.pairs,0)};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("guardLiftResult",R);text(R.totals)}
