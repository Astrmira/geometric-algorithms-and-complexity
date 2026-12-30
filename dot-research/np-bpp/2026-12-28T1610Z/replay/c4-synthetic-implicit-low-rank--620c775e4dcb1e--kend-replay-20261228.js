function run(){
const A=0,X=1,M=2,O=3;
function op(p,x,y,z){let s=x+y+z;return s===0?0:s===3?1:s===1?p&1:p>>1}
function rank(C){return Math.min(2,new Set(C.filter(Boolean)).size)}
function synd(C,z){let s=0;for(let j=0;j<C.length;j++)if(z>>j&1)s^=C[j];return s}
function span(C){let r=1;for(let c of C){let q=r;for(let a=0;a<4;a++)if(q>>a&1)r|=1<<(a^c)}return r}
function reachable(F,P,back=false){let C=F.C,S=[0],layers=[];for(let j=0;j<C.length;j++){let c=C[j],Q=new Int16Array(256).fill(-1),N=[];for(let a=0;a<8;a++){let x=a&1,y=a>>1&1,z=a>>2,w=op(P[j],x,y,z),v=(x*c)|((y*c)<<2)|((z*c)<<4)|((w*c)<<6);for(let s of S){let t=s^v;if(Q[t]<0){Q[t]=(s<<3)|a;N.push(t)}}}S=N;if(back)layers.push(Q)}for(let a of S){let u=a&3,v=a>>2&3,w=a>>4&3,b=a>>6;if((F.T>>u&1)&&(F.T>>v&1)&&(F.T>>w&1)&&!(F.T>>b&1)){if(!back)return false;let values=[0,0,0],state=a;for(let j=C.length-1;j>=0;j--){let k=layers[j][state],pat=k&7;state=k>>3;for(let t=0;t<3;t++)if(pat>>t&1)values[t]|=1<<j}return {values,initial:a}}}return back?null:true}
function output(P,V){let y=0;for(let j=0;j<P.length;j++)if(op(P[j],V[0]>>j&1,V[1]>>j&1,V[2]>>j&1))y|=1<<j;return y}
function allowed(F,z){return !!(F.T>>synd(F.C,z)&1)}
function compress(F,P,V){let sig=V.map(z=>synd(F.C,z));sig.push(synd(F.C,output(P,V)));let reductions=0;
let zmask=0;for(let j=0;j<F.C.length;j++)if(!F.C[j])zmask|=1<<j;V=V.map(z=>z&~zmask);
for(;;){let y=output(P,V),B=[],S=[],dep=0;for(let j=0;j<F.C.length;j++){let c=F.C[j],a=(V[0]>>j&1)*c|((V[1]>>j&1)*c<<2)|((V[2]>>j&1)*c<<4)|((y>>j&1)*c<<6);if(!a)continue;let m=1<<j;while(a){let i=31-Math.clz32(a);if(B[i]){a^=B[i];m^=S[i]}else{B[i]=a;S[i]=m;break}}if(!a){dep=m;break}}
if(!dep)break;V=V.map(z=>z&~dep);reductions++}
let support=V[0]|V[1]|V[2]|output(P,V),n=0;while(support){support&=support-1;n++}let after=V.map(z=>synd(F.C,z));after.push(synd(F.C,output(P,V)));if(after.join(',')!==sig.join(',')||!V.every(z=>allowed(F,z))||allowed(F,output(P,V))||n>4*rank(F.C))throw Error('compressed witness');return reductions}
function exists(F,fixed){let a=0,C=[];for(let j=0;j<F.C.length;j++){if(fixed[j]===1)a^=F.C[j];else if(fixed[j]===-1)C.push(F.C[j])}let S=span(C);for(let s=0;s<4;s++)if((S>>s&1)&&(F.T>>(s^a)&1))return true;return false}
function solve2(n,clauses){
let G=Array.from({length:2*n},()=>[]),H=Array.from({length:2*n},()=>[]);const id=a=>2*(Math.abs(a)-1)+(a>0?1:0);
function edge(a,b){G[a].push(b);H[b].push(a)}
for(let C of clauses){if(!C.length)return null;let a=id(C[0]),b=id(C.length===1?C[0]:C[1]);edge(a^1,b);edge(b^1,a)}
let seen=new Set,order=[];function dfs(v){if(seen.has(v))return;seen.add(v);G[v].forEach(dfs);order.push(v)}for(let i=0;i<2*n;i++)dfs(i);
let comp=Array(2*n).fill(-1);function mark(v,c){if(comp[v]>=0)return;comp[v]=c;H[v].forEach(x=>mark(x,c))}
let c=0;for(let i=order.length-1;i>=0;i--)if(comp[order[i]]<0)mark(order[i],c++);
let z=0;for(let j=0;j<n;j++){if(comp[2*j]===comp[2*j+1])return null;if(comp[2*j+1]>comp[2*j])z|=1<<j}
if(!clauses.every(C=>C.some(a=>a>0?z>>(a-1)&1:!(z>>(-a-1)&1))))throw Error('2SAT assignment');return z;
}
function solveLin(d,E){let B=[],R=[];for(let [x,b] of E){while(x){let i=31-Math.clz32(x);if(B[i]){x^=B[i];b^=R[i]}else{B[i]=x;R[i]=b;break}}if(!x&&b)return null}let z=0;for(let i=0;i<d;i++)if(B[i]){let a=z&B[i],p=0;while(a){p^=1;a&=a-1}if(p!==R[i])z|=1<<i}return z}
function parity(a){let p=0;while(a){p^=1;a&=a-1}return p}
let localQueries=0,guardRaises=0,sparseClauses=0,linearEqs=0,productChecks=0;
function solve(Fs,P){let d=P.length,G=P.map((p,j)=>(p===A||p===O)?j:-1).filter(j=>j>=0),Ms=P.map((p,j)=>p===M?j:-1).filter(j=>j>=0),Xs=P.map((p,j)=>p===X?j:-1).filter(j=>j>=0),fixed=Array(d).fill(-1);function q(F,Fx){localQueries++;return exists(F,Fx)}
for(;;){let ch=false;for(let F of Fs){if(!q(F,fixed))return null;for(let j of G)if(fixed[j]===-1&&F.C[j]){let Z=fixed.slice();Z[j]=P[j]===A?0:1;if(!q(F,Z)){fixed[j]=1-Z[j];guardRaises++;ch=true}}}if(!ch)break}
for(let j of G)if(fixed[j]===-1)fixed[j]=P[j]===A?0:1;let clauses=[],E=[];
for(let F of Fs){if(!q(F,fixed))throw Error('guard stable contradiction');
let m=Ms.filter(j=>F.C[j]),x=Xs.filter(j=>F.C[j]);
for(let i=0;i<m.length;i++)for(let a=0;a<2;a++){let Z=fixed.slice();Z[m[i]]=a;if(!q(F,Z))clauses.push([a?-(m[i]+1):m[i]+1]);for(let j=0;j<i;j++)for(let b=0;b<2;b++){let Y=Z.slice();Y[m[j]]=b;if(!q(F,Y))clauses.push([a?-(m[i]+1):m[i]+1,b?-(m[j]+1):m[j]+1])}}
let off=0;for(let j of G)if(fixed[j])off^=F.C[j];let Sm=span(m.map(j=>F.C[j])),Sx=span(x.map(j=>F.C[j])),D=[];
for(let a=0;a<4;a++)if(Sx>>a&1){let ok=false;for(let b=0;b<4;b++)if((Sm>>b&1)&&(F.T>>(a^b^off)&1))ok=true;if(ok)D.push(a)}
if(!D.length)throw Error('empty X projection');let v=D[0],W=span(D.map(a=>a^v));if(D.some(a=>!(W>>(a^v)&1))||D.length!==[0,1,2,3].filter(a=>W>>a&1).length)throw Error('not affine X');
for(let l=1;l<4;l++)if([0,1,2,3].every(a=>!(W>>a&1)||parity(l&a)===0)){let n=0;for(let j of x)if(parity(l&F.C[j]))n|=1<<j;E.push([n,parity(l&v)])}
// check true product against all actual free-coordinate pairs (pure control only).
for(let z=0;z<(1<<d);z++){if(!G.every(j=>(z>>j&1)===fixed[j]))continue;let Z=fixed.slice(),Y=fixed.slice();for(let j of m)Z[j]=z>>j&1;for(let j of x)Y[j]=z>>j&1;if((q(F,Z)&&q(F,Y))!==allowed(F,z))throw Error('factor product');productChecks++}
}
sparseClauses+=clauses.length;linearEqs+=E.length;
let x=solve2(d,clauses),y=solveLin(d,E);if(x===null||y===null)return null;
let z=0;for(let j of G)if(fixed[j])z|=1<<j;for(let j of Ms)if(x>>j&1)z|=1<<j;for(let j of Xs)if(y>>j&1)z|=1<<j;
if(!Fs.every(F=>allowed(F,z)))throw Error('backfill');return z}
let seed=0xcf938145;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
let compressionCases=0,violations=0,compressionReductions=0,taggedBanks=0,sat=0,unsat=0,oracleChecks=0,strictMixed=0;
for(let itr=0;itr<700;itr++){let d=1+itr%21,F={C:Array.from({length:d},()=>rnd()%4),T:rnd()%16},P=Array.from({length:d},()=>rnd()%4),w=reachable(F,P,true);if(w){compressionReductions+=compress(F,P,w.values);violations++}compressionCases++}
for(let z=0;z<2;z++){let d=z?21:19,C=Array(d).fill(1),P=Array(d).fill(M),F={C,T:z?14:2};if(z){C[1]=2;C[2]=3}let shared=((1<<d)-1)^7,V=[shared|1,shared|2,shared|4];if(!V.every(a=>allowed(F,a))||allowed(F,output(P,V)))throw Error('strict large-support control');let gain=compress(F,P,V);if(gain<8)throw Error('strict no cancellation');compressionCases++;violations++;compressionReductions+=gain}
for(let itr=0;itr<600;itr++){let d=4+itr%5,P=Array.from({length:d},()=>rnd()%4),Fs=[];
if(itr%4===0){P[0]=A;P[1]=X;P[2]=X;P[3]=X;let C=Array(d).fill(0);C[0]=1;C[1]=C[2]=C[3]=2;Fs.push({C,T:15^(1<<3)});strictMixed++}
let tries=0;while(Fs.length<4+itr%7&&tries++<300){let C=Array.from({length:d},()=>rnd()%4),T=rnd()%16;
if(tries%3===0){let i=rnd()%d,j=rnd()%d;C=Array(d).fill(0);C[i]=1;C[j]^=2;T=1+rnd()%15}
if(tries%5===0){C=C.map((c,j)=>P[j]===X?c:0);T=1<<(rnd()%4)}
if(tries%11===0){C=C.map((_,j)=>P[j]===M&&j%2?1:0);T=15^(1<<(rnd()%4))}
let F={C,T};if(reachable(F,P)&&((span(C)&T)!==0||itr%5===0))Fs.push(F)}
if(!Fs.length)throw Error('no bank');for(let F of Fs){if(!reachable(F,P))throw Error('tag');for(let z=0;z<5;z++){let Y=Array.from({length:d},()=>rnd()%3-1),q=exists(F,Y),br=false;for(let a=0;a<(1<<d);a++)if(Y.every((b,j)=>b<0||(a>>j&1)===b)&&allowed(F,a)){br=true;break}if(q!==br)throw Error('existence oracle');oracleChecks++}}
let want=null;for(let a=0;a<(1<<d);a++)if(Fs.every(F=>allowed(F,a))){want=a;break}
let got=solve(Fs,P);if((want===null)!==(got===null))throw Error('solver vs exhaustive');if(got===null)unsat++;else sat++;taggedBanks++;
}
return{compressionCases,violations,compressionReductions,taggedBanks,sat,unsat,strictMixed,oracleChecks,localQueries,guardRaises,sparseClauses,linearEqs,productChecks};
}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
