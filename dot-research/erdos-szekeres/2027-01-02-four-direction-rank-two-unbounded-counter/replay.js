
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

function mixedFamily2(m){
 let M=10000n*BigInt(m*m),B=[[100,990],[101,989],[102,993],[110,1003],[111,1003.6],[112,1004]].map(([x,y])=>[BigInt(x)*M,BigInt(Math.round(y*10))*M/10n]);
 // A spans at most 0.1 in x, slopes in (-.01,0)
 let A=Array.from({length:m},(_,i)=>{let k=BigInt(i);return [113n*M+1000n*BigInt(m)*k,10043n*M/10n-3n*BigInt(m)*k-k*k]});
 return [[0n,0n],...B,...A,[200n*M,100n*M]];
}

function pop(x){let z=0;while(x){x&=x-1n;z++}return z}
function bits(I){let z=0n;for(let i of I)z|=1n<<BigInt(i);return z}
function verify(m){
 let P=mixedFamily2(m),n=P.length,K=chi(P),U=[[0n,1n],[-100n,1n],[1n,1n],[1n,0n]],r=U.map(u=>rank(P,u)),d=U.map(u=>U.map(v=>rank(P,u,v)));assert(gp(P)&&K===m+7&&n===m+8);assert(JSON.stringify(r)==="[2,3,4,6]");assert(JSON.stringify(d)==="[[2,1,1,1],[1,3,1,1],[1,1,4,3],[1,1,3,6]]");
 let types=Array.from({length:n},()=>Array(n).fill(-1)),count=[0,0,0,0],triples=0,cups=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let [x,y]=sub(P[j],P[i]);assert(x>0n&&100n*y!==-x&&y!==0n&&y!==x,"directions generic");let t=100n*y<-x?0:y<0n?1:y<x?2:3;types[i][j]=t;count[t]++;}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let z=cross(sub(P[j],P[i]),sub(P[k],P[j]));assert(z!==0n);assert((z>0n)===(types[i][j]===0&&types[j][k]===3),"cup iff L,H");triples++;if(z>0n)cups++}
 let N=K-1,C=[0n,bits([3,4,7]),bits([0,1,2,3]),bits([0,1,2,4,5,6])];let D=C.map(a=>C.map(b=>pop(a^b)));
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)assert(D[i][j]<=Math.min(N,r[i]+r[j]-2*d[i][j]),"center compatibility");
 let valid=[];function add(I){let x=bits(I);if(C.every((c,i)=>pop(c^x)<=r[i]))valid.push(I)}
 add([]);for(let i=0;i<N;i++){add([i]);for(let j=i+1;j<N;j++)add([i,j])}
 assert(valid.length===13&&JSON.stringify(valid[0])==="[]");return{m,n,K,N,r,d,D,count,triples,cups,volume:valid.length,excess:n-valid.length,valid};
}
function packet(mode){let total={cases:0,labels:0,triples:0,cups:0,maxGap:0,violations:0,first:null,last:null};
 for(let m=2;m<=(mode==="small"?12:100);m++){let Q=verify(m);total.cases++;total.labels+=Q.n;total.triples+=Q.triples;total.cups+=Q.cups;if(Q.excess>0){total.violations++;if(!total.first)total.first=Q;}total.maxGap=Math.max(total.maxGap,Q.excess);total.last=Q;}
 return{mode,...total};
}
if(typeof process!=="undefined"&&process.argv[1]&&process.argv[1].endsWith(".js"))console.log(JSON.stringify(packet(process.argv[2]||"default")));
