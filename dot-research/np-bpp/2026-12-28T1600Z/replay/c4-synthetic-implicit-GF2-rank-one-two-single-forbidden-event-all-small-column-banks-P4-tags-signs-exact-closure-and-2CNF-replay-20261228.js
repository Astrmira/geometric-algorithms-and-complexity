function run(){
const A=0,X=1,M=2,O=3;
function dual(p){return 1-(p>>1)+2*(1-(p&1))}
function op(p,a,b,c){let s=a+b+c;return s===0?0:s===3?1:s===1?p&1:p>>1}
function rank(C){return Math.min(2,new Set(C.filter(Boolean)).size)}
function image(C){let S=new Set([0]);for(let c of C)for(let x of [...S])S.add(x^c);return S}
function maskDP(C,P){let S=[0];for(let j=0;j<C.length;j++){let c=C[j];if(!c)continue;let Q=new Uint8Array(256),N=[];for(let a=0;a<8;a++){let x=a&1,y=a>>1&1,z=a>>2,w=op(P[j],x,y,z),v=(x*c)|((y*c)<<2)|((z*c)<<4)|((w*c)<<6);for(let k of S){let t=v^k;if(!Q[t]){Q[t]=1;N.push(t)}}}S=N}let f=0;for(let a of S){let w=a>>6;if((a&3)!==w&&(a>>2&3)!==w&&(a>>4&3)!==w)f|=1<<w}return f}
function maskBrute(C,P){let d=C.length,K=1<<d,F=0,S=Array(K);for(let z=0;z<K;z++){let v=0;for(let j=0;j<d;j++)if(z>>j&1)v^=C[j];S[z]=v}
for(let x=0;x<K;x++)for(let y=0;y<K;y++)for(let z=0;z<K;z++){let w=0;for(let j=0;j<d;j++)w|=op(P[j],x>>j&1,y>>j&1,z>>j&1)<<j;let a=S[w];if(S[x]!==a&&S[y]!==a&&S[z]!==a)F|=1<<a}return F}
function capacity(p){return p===O?0:p===M?1:2}
function linearClause(C,e){
let d=C.length,U=C.map((c,j)=>c?j:-1).filter(j=>j>=0),r=rank(C),R=[];function lit(j,b){return 2*j+b+1}
function force(j,p){R.push([p&1?lit(j,0):-lit(j,0)],[p>>1?lit(j,1):-lit(j,1)])}
function eq(x,y){R.push([-x,y],[x,-y])}
function conjugate(i,j,b){if(b){eq(lit(j,0),-lit(i,1));eq(lit(j,1),-lit(i,0))}else{eq(lit(j,0),lit(i,0));eq(lit(j,1),lit(i,1))}}
if(!image(C).has(e)||!r)return R;
if(r===1){
let b=e?0:1;
if(U.length>=3)U.forEach(j=>force(j,X));else if(U.length===2)conjugate(U[0],U[1],b);
return R;}
if(U.length===2){
let [i,j]=U,fi=-1,fj=-1;for(let a=0;a<2;a++)for(let b=0;b<2;b++)if((a*C[i]^b*C[j])===e){fi=a;fj=b}
if(fi<0)throw Error('no forbidden00');function bits(j,f){return f?[-lit(j,1),-lit(j,0)]:[lit(j,0),lit(j,1)]}
let [li,hi]=bits(i,fi),[lj,hj]=bits(j,fj);R.push([hi,lj],[hi,hj],[hj,li]);return R;
}
let G=U.filter(j=>rank(C.filter((_,i)=>j!==i))<2);if(G.length!==1){R.push([]);return R}let g=G[0],V=U.filter(j=>j!==g),c=C[V[0]],gamma=-1,delta=-1;
if(V.some(j=>C[j]!==c))throw Error('nonparallel remainder');
for(let a=0;a<2;a++)for(let b=0;b<2;b++)if((a*C[g]^b*c)===e){gamma=a;delta=b}
if(gamma<0)throw Error('no guard bit');force(g,gamma?A:O);
if(V.length===2)conjugate(V[0],V[1],1-delta);else V.forEach(j=>force(j,X));return R;
}
function exactPred(C,e,P){
let U=C.map((c,j)=>c?j:-1).filter(j=>j>=0),r=rank(C);if(!image(C).has(e)||!r)return true;
if(r===1){if(U.length<2)return true;if(U.length===2)return P[U[1]]===(e?P[U[0]]:dual(P[U[0]]));return U.every(j=>P[j]===X)}
if(U.length===2){let [i,j]=U;for(let a=0;a<2;a++)for(let b=0;b<2;b++)if((a*C[i]^b*C[j])===e)return capacity(a?dual(P[i]):P[i])+capacity(b?dual(P[j]):P[j])<=2;throw Error('no e')}
let g=U.find(j=>rank(C.filter((_,i)=>i!==j))===1);if(g===undefined)return false;let V=U.filter(j=>j!==g),c=C[V[0]];for(let a=0;a<2;a++)for(let b=0;b<2;b++)if((a*C[g]^b*c)===e)return P[g]===(a?A:O)&&(V.length===2?P[V[1]]===(b?P[V[0]]:dual(P[V[0]])):V.every(j=>P[j]===X));throw Error('no e')
}
function satisfies(R,P){return R.every(C=>C.some(a=>{let b=Math.abs(a)-1,j=b>>1,t=b&1,v=P[j]>>t&1;return a>0?!!v:!v}))}
let banks=0,smallDirect=0,tagChecks=0,signChecks=0,rank1=0,rank2=0,noTagLocal=0,canonical=0,expandedOrderedChecks=0;
function fact(n){let a=1;for(let i=2;i<=n;i++)a*=i;return a}
function test(C,direct=false,permutationMult=1){let d=C.length,r=rank(C),img=image(C),R=[0,1,2,3].map(e=>linearClause(C,e)),any=[false,false,false,false];banks++;if(!direct)canonical++;
for(let code=0;code<(1<<(2*d));code++){let P=C.map((_,j)=>code>>(2*j)&3),f=maskDP(C,P);if(direct){if(f!==maskBrute(C,P))throw Error('Independent brute disagreement');smallDirect++}
tagChecks++;for(let e=0;e<4;e++){let t=!(f>>e&1),a=exactPred(C,e,P),b=satisfies(R[e],P);if(t!==a||a!==b)throw Error('classification '+JSON.stringify({C,P,e,f,t,a,b,R:R[e]}));if(t)any[e]=true;signChecks++;if(img.has(e)){if(r===1)rank1++;if(r===2)rank2++;}}
}for(let e of img)if(!any[e])noTagLocal++;
expandedOrderedChecks+=permutationMult*4*(1<<(2*d));
}
for(let d=0;d<=3;d++)for(let a=0;a<(1<<(2*d));a++)test(Array.from({length:d},(_,j)=>a>>(2*j)&3),true);
for(let d=4;d<=5;d++)for(let n0=0;n0<=d;n0++)for(let n1=0;n1<=d-n0;n1++)for(let n2=0;n2<=d-n0-n1;n2++){let n3=d-n0-n1-n2;let C=[...Array(n0).fill(0),...Array(n1).fill(1),...Array(n2).fill(2),...Array(n3).fill(3)];test(C,false,fact(d)/(fact(n0)*fact(n1)*fact(n2)*fact(n3)))}
let seed=0x8a314dcc;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
let large=0;for(let itr=0;itr<1800;itr++){let d=6+itr%9,C=Array.from({length:d},()=>rnd()%4),P=Array.from({length:d},()=>rnd()%4);if(itr%4===0){C=C.map((_,j)=>j===0?1:2);P=C.map((_,j)=>j===0?(itr%8?A:O):X)}if(itr%4===1){C=C.map(()=>1);P=C.map(()=>X)}let f=maskDP(C,P);for(let e=0;e<4;e++){if(!(f>>e&1)!==exactPred(C,e,P)||exactPred(C,e,P)!==satisfies(linearClause(C,e),P))throw Error('large');large++}}
return{banks,smallDirect,tagChecks,signChecks,rank1,rank2,noTagLocal,canonical,expandedOrderedChecks,large};
}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
