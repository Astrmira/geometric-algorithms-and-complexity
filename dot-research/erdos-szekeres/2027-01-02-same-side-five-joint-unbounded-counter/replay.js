
let seed=0x5acfe31;function rand(m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%m}
const assert=(v,m)=>{if(!v)throw Error(m||"assert")};
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
function rank(P,U,V=null){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=sub(P[j],P[i]),x=cross(e,U),y=dot(e,U);if(x===0n)return -1;let a=i,b=j;if(x<0n){x=-x;y=-y;[a,b]=[b,a];e=e.map(z=>-z)}if(V&&cross(e,V)<=0n)continue;E.push([a,b,y,x])}
 E.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:a[0]-b[0]||a[1]-b[1]});let d=Array(n).fill(0);for(let[i,j]of E)d[j]=Math.max(d[j],d[i]+1);return Math.max(...d)
}
function chi(P){let n=P.length;if(n<=1)return n;P=P.slice().sort((a,b)=>a[0]<b[0]?-1:1);let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=sub(P[j],P[i]);if(e[0]===0n)return -1;E.push([i,j,e[1],e[0]])}E.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:0});
 let out=(R)=>{let d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let[i,j]of R)for(let k=0;k<=i;k++)if(d[k][i]>=0)d[k][j]=Math.max(d[k][j],d[k][i]+1);return d};let A=out(E),B=out(E.slice().reverse());let best=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)best=Math.max(best,A[i][j]+B[i][j]);return best
}
function randStock(n){
 for(;;){let P=Array.from({length:n},()=>[BigInt(rand(10000)),BigInt(rand(10000))]);let ok=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(P[i][0]===P[j][0])ok=false;for(let k=j+1;k<n;k++)if(cross(sub(P[j],P[i]),sub(P[k],P[i]))===0n)ok=false}if(ok)return P;}
}

function gp(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++)if(cross(sub(P[j],P[i]),sub(P[k],P[i]))===0n)return false;return true}

const Base=[[-1082,-9326],[2122,2549],[2369,8062],[4661,555],[4967,11596],[5319,13289],[6790,-8583],[7903,9172],[8848,4561],[9506,5071]].map(p=>p.map(BigInt)),U=[[0n,1n],[9717344n,5425316n],[26653008n,-30159936n],[32946744n,-80027132n],[4023810n,-18452229n]];
function build(m){
 let M=BigInt(m),D=1000000000000n*1471n*M*M;
 return Base.flatMap((p,i)=>i===6||i===8?Array.from({length:m},(_,j0)=>{let j=BigInt(j0);return [p[0]*D+1471n*M*j,p[1]*D-23343n*M*j-1471n*j*j];}):[p.map(z=>z*D)]);
}
function pop(x){let z=0;while(x){x&=x-1n;z++}return z}
function bits(I){let z=0n;for(let i of I)z|=1n<<BigInt(i);return z}
function jointRank(P,I){
 if(I.length===1)return rank(P,U[I[0]]);
 // intersection of all oriented open angular visibility intervals equals that of extremes in given order
 let J=I.slice().sort((a,b)=>a-b);return rank(P,U[J[0]],U[J.at(-1)]);
}
function exactJointDirect(P,I){
 let E=[],u=U[I[0]];
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let e=sub(P[j],P[i]),x=cross(e,u),y=dot(e,u);assert(x!==0n);let a=i,b=j;if(x<0n){x=-x;y=-y;[a,b]=[b,a];e=e.map(v=>-v)}
  if(I.every(k=>cross(e,U[k])>0n))E.push([a,b,y,x]);
 }
 E.sort((a,b)=>{let v=a[2]*b[3]-b[2]*a[3];return v<0n?-1:v>0n?1:0;});let d=Array(P.length).fill(0);for(let[i,j]of E)d[j]=Math.max(d[j],d[i]+1);return Math.max(...d);
}
function verify(m){
 let P=build(m),K=chi(P),N=K-1,r=U.map(u=>rank(P,u)),d=U.map(u=>U.map(v=>rank(P,u,v)));
 assert(gp(P)&&K===m+5&&P.length===2*m+8);assert(JSON.stringify(r)==="[2,4,4,4,4]");assert(JSON.stringify(d)==="[[2,1,1,1,1],[1,4,3,3,3],[1,3,4,3,3],[1,3,3,4,3],[1,3,3,3,4]]");
 let C=[0n];for(let i=1;i<=4;i++)C.push(bits([0,1,2,3,4].filter(j=>j!==i)));
 let D=C.map(a=>C.map(b=>pop(a^b)));
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)assert(D[i][j]<=Math.min(N,r[i]+r[j]-2*d[i][j]));
 let subset=[];
 for(let mask=1;mask<32;mask++){let I=[0,1,2,3,4].filter(i=>mask>>i&1),h=exactJointDirect(P,I),want=I.length===1?r[I[0]]:I.includes(0)?1:3,w=I.length===1?C[I[0]]:I.includes(0)?1n:31n;
 assert(h===want&&h===jointRank(P,I),"joint actual rank");assert(I.every(i=>pop(w^C[i])<=r[i]-h),"joint inner ball center");subset.push([mask,h,String(w)]);}
 let W=[];function add(I){let x=bits(I);if(C.every((c,i)=>pop(x^c)<=r[i]))W.push(I)}
 add([]);for(let i=0;i<N;i++){add([i]);for(let j=i+1;j<N;j++)add([i,j])}assert(W.length===N+7);
 return{m,n:P.length,K,N,r,d,D,subset,volume:W.length,excess:P.length-W.length};
}
function baseCertificate(){
 let P=Base,n=P.length,E=[],cups=[],det=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){E.push([i,j,sub(P[j],P[i])]);for(let k=j+1;k<n;k++){let t=cross(sub(P[j],P[i]),sub(P[k],P[j]));assert(t!==0n);if(t>0n)cups.push([i,j,k]);det++;}}
 E.sort((a,b)=>{let z=cross(a[2],b[2]);return z>0n?-1:z<0n?1:0;});
 function all(S){let R=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-999));for(let[i,j]of S)for(let k=0;k<=i;k++)if(R[k][i]>=0)R[k][j]=Math.max(R[k][j],R[k][i]+1);return R}
 let A=all(E),B=all(E.slice().reverse()),r=U.map(u=>rank(P,u)),d=U.map(u=>U.map(v=>rank(P,u,v))),H=A.map((q,i)=>q.slice(i+1).map((v,j)=>v+B[i][i+j+1]));
 let data=[];for(let u of U.slice(1)){let h=Array(n).fill(0),mk=Array(n).fill(false);for(let[i,j,v]of E){if(cross(v,u)<0n)h[i]=Math.max(h[i],h[j]+1);else mk[i]=true;}data.push({h,marker:mk.map((x,i)=>x?i:null).filter(x=>x!==null)});}
 return{r,d,H,data,tripleCount:det,cupCount:cups.length,minSlope:E[0][2].map(String)};
}
function packet(mode){let cases=0,points=0,joint=0,violations=0,first=null,last=null;for(let m=2;m<=(mode==="small"?8:60);m++){let z=verify(m);cases++;points+=z.n;joint+=z.subset.length;if(z.excess>0){violations++;if(!first)first=z;}last=z;}
 return{mode,base:baseCertificate(),cases,points,joint,violations,first,last};
}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(packet(process.argv[2]||"default")));
