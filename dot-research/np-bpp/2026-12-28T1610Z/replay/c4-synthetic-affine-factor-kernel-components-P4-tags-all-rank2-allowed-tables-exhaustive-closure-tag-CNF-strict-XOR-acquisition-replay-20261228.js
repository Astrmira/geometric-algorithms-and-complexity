function run(){
const A=0,X=1,M=2,O=3;
function dual(p){return 1-(p>>1)+2*(1-(p&1))}
function op(p,a,b,c){let s=a+b+c;return s===0?0:s===3?1:s===1?p&1:p>>1}
function parity(x){let a=0;while(x){x&=x-1;a^=1}return a}
function syn(C,z){let a=0;for(let j=0;j<C.length;j++)if(z>>j&1)a^=C[j];return a}
function rank(C){let B=[],r=0;for(let x of C)while(x){let i=31-Math.clz32(x);if(B[i])x^=B[i];else{B[i]=x;r++;break}}return r}
function span(C){let S=new Set([0]);for(let x of C)for(let y of [...S])S.add(x^y);return S}
function components(C){let p=C.map((_,j)=>j),B=[],V=[];function f(j){while(p[j]!==j){p[j]=p[p[j]];j=p[j]}return j}function u(a,b){a=f(a);b=f(b);if(a!==b)p[b]=a}
for(let j=0;j<C.length;j++){let x=C[j],a=1<<j;while(x){let i=31-Math.clz32(x);if(B[i]){x^=B[i];a^=V[i]}else{B[i]=x;V[i]=a;break}}if(!x)for(let k=0;k<j;k++)if(a>>k&1)u(j,k)}let D=new Map;for(let j=0;j<C.length;j++){let a=f(j);if(!D.has(a))D.set(a,[]);D.get(a).push(j)}return [...D.values()].map(c=>({ids:c,k:c.length-rank(c.map(j=>C[j]))}))}
function minCircuitComp(C){let d=C.length,p=C.map((_,j)=>j);function f(j){while(p[j]!==j){p[j]=p[p[j]];j=p[j]}return j}function u(a,b){a=f(a);b=f(b);if(a!==b)p[b]=a}
for(let z=1;z<(1<<d);z++)if(!syn(C,z)){let ok=true;for(let y=(z-1)&z;y;y=(y-1)&z)if(!syn(C,y)){ok=false;break}if(ok){let j=31-Math.clz32(z);for(let i=0;i<d;i++)if(z>>i&1)u(i,j)}}return p.map((_,j)=>f(j))}
function first(C,e){for(let z=0;z<(1<<C.length);z++)if(syn(C,z)===e)return z;return null}
function addForce(R,j,p){let x=2*j+1,y=x+1;R.push([p&1?x:-x],[p>>1?y:-y])}
function addEq(R,i,j,b){let l=2*i+1,h=l+1,a=2*j+1,c=a+1;if(b){R.push([a,h],[-a,-h],[c,l],[-c,-l])}else R.push([a,-l],[-a,l],[c,-h],[-c,h])}
function affineTag(C,e){let z=first(C,e),R=[];if(z===null)return R;for(let {ids,k} of components(C)){let i=ids[0];for(let j of ids.slice(1))addEq(R,i,j,(z>>i&1)^(z>>j&1));if(k>=2)for(let j of ids)addForce(R,j,X)}return R}
function singleTag(C,e){let U=C.map((c,i)=>c?i:-1).filter(i=>i>=0),R=[];if(U.length===2){let [i,j]=U,z=first(C,e);if(z===null)throw Error('e');let l=2*i+1,h=l+1,a=2*j+1,b=a+1;let [li,hi]=(z>>i&1)?[-h,-l]:[l,h],[lj,hj]=(z>>j&1)?[-b,-a]:[a,b];R.push([hi,lj],[hi,hj],[hj,li]);return R}
let g=U.find(i=>rank(C.filter((_,j)=>i!==j))===1);if(g===undefined)return[[]];let V=U.filter(i=>i!==g),z=first(C,e),gamma=z>>g&1,delta=parity(z&V.reduce((a,j)=>a|(1<<j),0));addForce(R,g,gamma?A:O);if(V.length===2)addEq(R,V[0],V[1],1-delta);else V.forEach(j=>addForce(R,j,X));return R}
function allTableTag(C,T){let S=[...span(C)].filter(a=>T>>a&1);if(!S.length)return[];
if(S.length===3)return singleTag(C,[0,1,2,3].find(e=>!S.includes(e)));
let a=S[0],W=span(S.map(b=>a^b));if(W.size!==S.length)throw Error('nonaffine');let V=[];for(let l=1;l<4;l++)if([...W].every(w=>!parity(l&w))&&rank([...V,l])>V.length)V.push(l);
let C2=C.map(c=>V.reduce((x,l,j)=>x|(parity(c&l)<<j),0)),e=V.reduce((x,l,j)=>x|(parity(a&l)<<j),0);return affineTag(C2,e)}
function satCNF(R,P){return R.every(C=>C.some(l=>{let i=Math.abs(l)-1,v=P[i>>1]>>(i&1)&1;return l>0?!!v:!v}))}
let bad=new Uint16Array(256);for(let a=0;a<256;a++){let u=a&3,v=a>>2&3,w=a>>4&3,y=a>>6,m=0;for(let T=0;T<16;T++)if((T>>u&1)&&(T>>v&1)&&(T>>w&1)&&!(T>>y&1))m|=1<<T;bad[a]=m}
function closure(C,P){let S=[0];for(let j=0;j<C.length;j++){let c=C[j];if(!c)continue;let Q=new Uint8Array(256),N=[];for(let a=0;a<8;a++){let x=a&1,y=a>>1&1,z=a>>2,w=op(P[j],x,y,z),v=x*c|(y*c<<2)|(z*c<<4)|(w*c<<6);for(let q of S){let k=q^v;if(!Q[k]){Q[k]=1;N.push(k)}}}S=N}let m=0;for(let k of S)m|=bad[k];return m}
let banks=0,tagChecks=0,tableChecks=0,affineTables=0,forbiddenTables=0,componentChecks=0,largeGeneral=0,largePreserved=0,strictPass=0;
function test(C){let d=C.length,T=Array.from({length:16},(_,i)=>allTableTag(C,i)),K=minCircuitComp(C);for(let c of components(C))for(let i of c.ids)for(let j=0;j<d;j++){if((K[i]===K[j])!==c.ids.includes(j))throw Error('comp');componentChecks++}
banks++;for(let a=0;a<(1<<(2*d));a++){let P=C.map((_,j)=>a>>(2*j)&3),f=closure(C,P);tagChecks++;for(let m=0;m<16;m++){let want=!(f>>m&1),got=satCNF(T[m],P);if(want!==got)throw Error('exhaustive allowed table '+JSON.stringify({C,P,m,want,got}));let N=[...span(C)].filter(x=>m>>x&1).length;if(N===3)forbiddenTables++;else affineTables++;tableChecks++}}}
for(let d=0;d<=3;d++)for(let a=0;a<(1<<(2*d));a++)test(Array.from({length:d},(_,j)=>a>>(2*j)&3));
for(let d=4;d<=5;d++)for(let n0=0;n0<=d;n0++)for(let n1=0;n1<=d-n0;n1++)for(let n2=0;n2<=d-n0-n1;n2++){let n3=d-n0-n1-n2;test([...Array(n0).fill(0),...Array(n1).fill(1),...Array(n2).fill(2),...Array(n3).fill(3)])}
function directAffine(C,e,P){let K=[];for(let z=0;z<(1<<C.length);z++)if(syn(C,z)===e)K.push(z);for(let x of K)for(let y of K)for(let z of K){let w=0;for(let j=0;j<C.length;j++)w|=op(P[j],x>>j&1,y>>j&1,z>>j&1)<<j;if(syn(C,w)!==e)return false}return true}
let seed=0x8fde321b;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
for(let t=0;t<1600;t++){let d=3+t%6,C=Array.from({length:d},()=>rnd()%16),e=syn(C,rnd()%(1<<d)),P=C.map(()=>rnd()%4);if(t%4===0)P=P.map(()=>X);if(t%4===1){C=C.map((_,j)=>1<<(Math.floor(j/2)%4));e=syn(C,rnd()%(1<<d));let z=first(C,e);for(let c of components(C)){let p=rnd()%4;for(let j of c.ids)P[j]=(z>>j&1)?dual(p):p}}
let got=satCNF(affineTag(C,e),P),want=directAffine(C,e,P);if(got!==want)throw Error('general affine');if(got)largePreserved++;largeGeneral++}
let C=[1,2,3,3],R=affineTag(C,0);if(components(C).length!==1||components(C)[0].k!==2)throw Error('strict comp');for(let t=0;t<256;t++){let P=C.map((_,j)=>t>>(2*j)&3),want=P.every(p=>p===X);if(want!==satCNF(R,P)||want!==directAffine(C,0,P))throw Error('strict X');strictPass++}
let globalConflict=0,Ca=[1,2,3,3,0,0,0],Cb=[1,0,0,0,2,2,2],Ra=allTableTag(Ca,1),Rb=allTableTag(Cb,7);for(let a=0;a<(1<<14);a++){let P=Ca.map((_,j)=>a>>(2*j)&3);if(satCNF(Ra,P)&&satCNF(Rb,P))throw Error('global tag contradiction');globalConflict++}if(syn(Ca,0)!==0||!(7>>syn(Cb,0)&1))throw Error('global zero target');return{banks,tagChecks,tableChecks,affineTables,forbiddenTables,componentChecks,largeGeneral,largePreserved,strictPass,globalConflict};
}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
