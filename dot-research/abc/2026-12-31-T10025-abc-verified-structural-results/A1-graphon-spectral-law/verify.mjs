// Exact ETF/sign graphon spectral and actual block-Gram private-query controls.
const B=BigInt;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;}
function q(a,b=1n){a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=q(0),O=q(1);function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}function sub(a,b){return q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}function mul(a,b){return q(a[0]*b[0],a[1]*b[1]);}function div(a,b){return q(a[0]*b[1],a[1]*b[0]);}function cmp(a,b){let x=a[0]*b[1]-a[1]*b[0];return x>0n?1:x<0n?-1:0;}const sq=x=>mul(x,x);

let I={frames:0,frameGramRows:0,frameTightEntries:0,tightProducts:0,golayWords:0,golayHeptads:0,golayPairs:0,signKernelTypes:0,physicalBlockStocks:0,physicalSiteCount:0,physicalRequiredArcs:0,typePairRows:0,allSignTriples:0,actualSampleTriples:0,exactBadRows:0};let assertions=0;function ck(x,m){assertions++;if(!x)throw Error(m);}
function pc(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
function pairs(n){let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a;}
function subsetGram(n){let P=pairs(n);return P.map((a,i)=>P.map((b,j)=>i===j?3:a.some(x=>b.includes(x))?1:-1));}
function intDot(a,b){return a.reduce((z,x,i)=>z+x*b[i],0);}
function gD4(){let V=[];for(let [i,j] of pairs(4))for(let s of [-1,1]){let x=[0,0,0,0];x[i]=1;x[j]=s;V.push(x);}return V.map(a=>V.map(b=>intDot(a,b)));}
function g6(){let V=[];for(let x=0;x<64;x++)if(!(x&1)&&pc(x)%2===0)V.push(x);ck(V.length===16,"16 antipodal even-parity lines");return V.map(a=>V.map(b=>3-pc(a^b)));}
function g23(){let C=[],H=[],g=(1<<11)|(1<<9)|(1<<7)|(1<<6)|(1<<5)|(1<<1)|1;
 for(let a=0;a<4096;a++){let c=0;for(let j=0;j<12;j++)if(a>>j&1)c^=g<<j;C.push(c);if(pc(c)===7)H.push(c);if(c)ck(pc(c)>=7,"Golay code minimum");I.golayWords++;}
 ck(new Set(C).size===4096&&H.length===253,"actual 253 heptads");I.golayHeptads=H.length;
 for(let i=0;i<H.length;i++)for(let j=0;j<i;j++){let n=pc(H[i]&H[j]);ck(n===1||n===3,"actual distinct heptad intersections");I.golayPairs++;}
 return Array.from({length:276},(_,i)=>Array.from({length:276},(_,j)=>{if(i===j)return 5;if(i<23&&j<23)return 1;if(i>=23&&j>=23)return pc(H[i-23]&H[j-23])-2;let a=Math.min(i,j),b=Math.max(i,j);return H[b-23]>>a&1?1:-1;}));
}
// r=3 actual icosahedron dot algebra in Q(phi), phi²=phi+1.
function ap(a,b){return[a[0]+b[0],a[1]+b[1]];}
function mp(a,b){return[a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]];}
function ico(){let Z=[0,0],O=[1,0],P=[0,1],M=[0,-1];let V=[[Z,O,P],[Z,O,M],[O,P,Z],[O,M,Z],[P,Z,O],[P,Z,[-1,0]]];
 return V.map((a,i)=>V.map((b,j)=>{let z=a.reduce((s,x,k)=>ap(s,mp(x,b[k])),Z);if(i===j){ck(z[0]===2&&z[1]===1,"icosahedral squared norm");return 0;}ck(z[0]===0&&Math.abs(z[1])===1,"icosahedral dot ±phi");return z[1];}));}
function gramFrame(r,G,den,top){let m=G.length;for(let i=0;i<m;i++)for(let j=0;j<m;j++){
 ck(G[i][j]===G[j][i]&&(i===j?G[i][j]===den:Math.abs(G[i][j])<=1),"exact real frame Gram pattern");let p=intDot(G[i],G[j]);ck(r*p===m*den*G[i][j],"exact tight Gram identity");I.frameGramRows++;I.frameTightEntries++;I.tightProducts+=m;
 }
 // Every C is a genuine coordinate Gram (explicit construction). Here sign and spectral identities are independently checked.
 let S=G.map(row=>row.map(Math.sign));
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)ck(S[i][j]===G[i][j]-(i===j?den-1:0),"integer sign transform");
 ck(cmp(top,q((m*den)/r-den+1))===0,"sign top formula");
 return S;
}
let frames=[];
frames.push({r:1,S:[[1]],top:[O,O]});let G2=[[2,-1,-1],[-1,2,-1],[-1,-1,2]];frames.push({r:2,S:gramFrame(2,G2,2,q(2)),top:[q(2),q(2)]});
let C3=ico();for(let i=0;i<6;i++)for(let j=0;j<6;j++){ck(intDot(C3[i],C3[j])===(i===j?5:0),"icosahedral Seidel square 5I");I.frameTightEntries++;I.tightProducts+=6;}let S3=C3.map((row,i)=>row.map((x,j)=>i===j?1:x));const S=1n<<90n;function isqrt(x){if(x<2n)return x;let z=1n<<B(Math.ceil(x.toString(2).length/2));while(true){let y=(z+x/z)>>1n;if(y>=z)return z;z=y;}}let d=isqrt(5n*S*S),top3=[add(O,q(d,S)),add(O,q(d+1n,S))];ck(cmp(sq(sub(top3[0],O)),q(5))<0&&cmp(sq(sub(top3[1],O)),q(5))>0,"strict sqrt5 bracket");frames.push({r:3,S:S3,top:top3});
for(let [r,G,den,top] of [[4,gD4(),2,q(5)],[5,subsetGram(5),3,q(4)],[6,g6(),3,q(6)],[7,subsetGram(8),3,q(10)],[23,g23(),5,q(56)]])frames.push({r,S:gramFrame(r,G,den,top),top:[top,top]});
function checkPhysical(r,S,top,rep,mult){let m=S.length,N=2*m*rep,lo=div(O,mul(q(2*rep),top[1])),hi=div(O,mul(q(2*rep),top[0]));
 // Actual finite real Gram G=(J-H)/2, H_ij=c sign(u_i·u_j).
 // Its spectral proof is exactly H on odd block constants = S/top, even + within-block zero.
 let t=div(mul(q(2),hi),sub(O,mul(q(2),hi))),k=mul(mult,hi),Alo=div(sub(sub(O,q(1,N)),hi),q(2)),Ahi=div(sub(sub(O,q(1,N)),lo),q(2));
 ck(cmp(t,O)<0&&cmp(k,O)<0&&cmp(Alo,Z)>0,"finite real Gram and query params");
 const dmin=sub(O,mul(q(2),hi));
 let srcLo=add(mul(Alo,sq(t)),mul(sub(O,t),dmin)),tarHi=mul(Ahi,sq(t));ck(cmp(mul(sq(k),srcLo),tarHi)>0,"actual all-pair strict badness");
 // Simultaneously check all possible type-sign triples, a stronger certificate than only present ones.
 for(let a of [-1,0,1])for(let b of [-1,0,1])for(let c of [-1,0,1]){
  let gap=mul(q(a-b),a>=b?hi:lo),dj=sub(O,mul(q(1-c),hi));ck(cmp(mul(t,dj),gap)>=0,"all possible sign triples exact non-improvement");I.allSignTriples++;
 }
 let signs=Array.from({length:2*m},(_,i)=>Array.from({length:2*m},(_,j)=>(i<m?1:-1)*(j<m?1:-1)*S[i%m][j%m]));
 // The actual abstract sign type graph is complete as a Gram-defined stock; every type pair (incl. same type copies) tested.
 let good=new Map;for(let z of [-1,0,1]){let di=sub(O,mul(q(1-z),hi)),Dlo=add(mul(Alo,sq(t)),mul(sub(O,t),di));good.set(z,cmp(mul(sq(k),Dlo),tarHi)>0);}
 for(let i=0;i<2*m;i++)for(let s=0;s<2*m;s++){
  ck(good.get(signs[i][s])===true,"actual type-pair Euclidean badness");I.typePairRows++;I.exactBadRows++;
 }
 // Independently compute original source/third direction Gram difference on deterministic actual type triples.
 for(let z=0;z<1024;z++){let i=(z*73+11)%(2*m),s=(z*127+3)%(2*m),j=(z*37+5)%(2*m),a=signs[i][s],b=signs[i][j],c=signs[s][j];
  let gdiff=mul(q(a-b),a>=b?hi:lo),Dsj=sub(O,mul(q(1-c),hi)),gap=sub(mul(t,Dsj),gdiff);ck(cmp(gap,Z)>=0,"actual type triple original Gram squared distance difference");I.actualSampleTriples++;
 }
 I.physicalBlockStocks++; I.physicalSiteCount+=N;I.physicalRequiredArcs+=N*(N-1);I.signKernelTypes+=2*m;
}
let records=[];for(let f of frames){I.frames++;checkPhysical(f.r,f.S,f.top,16,q(2));checkPhysical(f.r,f.S,f.top,1024,q(10,7));records.push({r:f.r,lines:f.S.length,signTopInterval:f.top.map(x=>x.map(String))});}
console.log(JSON.stringify({I,assertions,records},null,2));