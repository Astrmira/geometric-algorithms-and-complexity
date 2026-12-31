let S=1n<<54n;function fl(a,b){let q=a/b,r=a%b;return r!==0n&&a<0n?q-1n:q;}function ce(a,b){return -fl(-a,b);}function Q(a,b=1){return[fl(BigInt(a)*S,BigInt(b)),ce(BigInt(a)*S,BigInt(b))];}
const Z=Q(0),O=Q(1),T=Q(2);
function ad(a,b){return[a[0]+b[0],a[1]+b[1]];}function ng(a){return[-a[1],-a[0]];}function su(a,b){return ad(a,ng(b));}
function min(a){return a.reduce((x,y)=>x<y?x:y);}function max(a){return a.reduce((x,y)=>x>y?x:y);}
function mu(a,b){let z=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return[fl(min(z),S),ce(max(z),S)];}
function sq(a){let l=a[0]<=0n&&a[1]>=0n?0n:min([a[0]*a[0],a[1]*a[1]]),h=max([a[0]*a[0],a[1]*a[1]]);return[fl(l,S),ce(h,S)];}
function dv(a,b){if(b[0]<=0n)throw Error("den"+b);return[ min([fl(a[0]*S,b[0]),fl(a[0]*S,b[1]),fl(a[1]*S,b[0]),fl(a[1]*S,b[1])]), max([ce(a[0]*S,b[0]),ce(a[0]*S,b[1]),ce(a[1]*S,b[0]),ce(a[1]*S,b[1])])];}
function isqrt(x){if(x<2n)return x;let z=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let y=(z+x/z)>>1n;if(y>=z)return z;z=y;}}
function rt(a){if(a[0]<0n)throw Error("rad"+a);let l=isqrt(a[0]*S),h=isqrt(a[1]*S);return[l,h*h===a[1]*S?h:h+1n];}
function C(x){return[x,Z,Z];}function A(a,b){return a.map((x,i)=>ad(x,b[i]));}function N(a){return a.map(ng);}function U(a,b){return A(a,N(b));}
function M(a,b){return[mu(a[0],b[0]),ad(mu(a[1],b[0]),mu(a[0],b[1])),ad(ad(mu(a[2],b[0]),mu(T,mu(a[1],b[1]))),mu(a[0],b[2]))];}
function P(a){return[sq(a[0]),mu(T,mu(a[0],a[1])),mu(T,ad(sq(a[1]),mu(a[0],a[2])))];}
function R(a){let r=rt(a[0]);return[r,dv(a[1],mu(T,r)),su(dv(a[2],mu(T,r)),dv(sq(a[1]),mu(Q(4),mu(a[0],r))))];}
function V(a){let r=dv(O,a[0]),r2=sq(r);return[r,ng(mu(a[1],r2)),su(mu(T,mu(sq(a[1]),mu(r,r2))),mu(a[2],r2))];}
function D(a,b){return M(a,V(b));}
function evalG(ab,kb,eb){let a=[ab,O,Z],k=C(kb),e=C(eb),one=C(O),two=C(T),v=U(one,a),de=U(one,P(k)),den=A(M(C(Q(4)),a),M(P(de),P(v))),rad=A(M(M(de,e),A(two,M(M(de,v),U(e,one)))),P(k)),B=A(A(M(M(de,e),U(two,M(de,v))),M(two,P(k))),M(M(two,k),R(rad))),g=D(M(M(a,v),B),den);return g[2];}
let counts={boxes:0,passed:0,failed:0},worst=-100n*S;
function grid(A0,A1,num){let z=[];for(let i=0;i<num;i++){let h=A1-A0;z.push([A0+fl(h*BigInt(i),BigInt(num)),A0+ce(h*BigInt(i+1),BigInt(num))]);}return z;}
let G=[grid(0n,S,128),grid(0n,S/64n,4),grid(Q(7,8)[0],Q(8,7)[1],16)];
for(let a of G[0])for(let k of G[1])for(let e of G[2]){counts.boxes++;let z=evalG(a,k,e);if(z[1]<0n)counts.passed++;else counts.failed++;if(z[1]>worst)worst=z[1];}
if(counts.failed!==0||8n*worst>=-3n*S)throw Error('strict concavity certificate failed');console.log(JSON.stringify({counts,scale:S.toString(),worstUpperNumerator:worst.toString(),certifiedUpper:'< -3/8'},null,2));