const fs=require("fs");const DATA=fs.readFileSync("catalog.txt","utf8");
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function parse(s){return s.trim().split("\n").map(line=>{let id=Number(line.split(":")[0]);const pts=(line.includes("(")?line.match(/\([^()]+\)/g):line.slice(line.indexOf("[[")+1,line.lastIndexOf("]")).match(/\[[^\[\]]+\]/g)).map(t=>t.slice(1,-1).split(",").map(x=>{let[n,d]=x.trim().split("/");return [BigInt(n),BigInt(d??1)]}));return{id,pts,rows:pts.map(p=>{let D=p.reduce((z,[n,d])=>z*d/gcd(z,d),1n);return [D,...p.map(([n,d])=>n*(D/d))]})}})}
function det(mat){let M=mat.map(r=>r.slice()),n=M.length,sgn=1n,p=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&M[j][i]===0n)j++;if(j===n)return 0n;if(i!==j){let t=M[i];M[i]=M[j];M[j]=t;sgn=-sgn}let q=M[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++)M[a][b]=(M[a][b]*q-M[a][i]*M[i][b])/p;for(let a=i+1;a<n;a++)M[a][i]=0n;p=q;}return sgn*M[n-1][n-1]}
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}
function facets(bank){let n=bank.rows.length,F=[],tests=0,zero=0;for(let T of comb(n,4)){let s=0,ok=true;for(let j=0;j<n;j++)if(!T.includes(j)){let d=det([...T,j].map(i=>bank.rows[i]));tests++;let q=d>0n?1:d<0n?-1:0;if(!q){zero++;ok=false;}if(!s)s=q;else if(s!==q)ok=false;}if(ok)F.push(T)}return{F,tests,zero}}

function faceSet(F){let faces=new Set([0]);for(let T of F)for(let z=1;z<16;z++){let m=0;for(let i=0;i<4;i++)if(z>>i&1)m|=1<<T[i];faces.add(m)}return faces}
function order(n,H){let S=[],used=new Set();let best=H.reduce((a,b)=>{let score=T=>H.reduce((s,U)=>s+T.filter(x=>U.includes(x)).length**2,0);return score(a)>=score(b)?a:b});for(let x of best){S.push(x);used.add(x)}while(S.length<n){let best=-1,bs=-1;for(let v=0;v<n;v++)if(!used.has(v)){let score=H.reduce((s,T)=>T.includes(v)?s+1+T.filter(x=>used.has(x)).length**3:s,0);if(score>bs){best=v;bs=score}}S.push(best);used.add(best)}return S;}
function embed2(n,F,H,cap=250000){let faces=faceSet(F),P=order(n,H),p=Array(n).fill(-1),u=0,vis=0,by=Array.from({length:n},()=>[]);
for(let T of H)for(let x of T)by[x].push(T);
const tc=Array.from({length:n},()=>Array(n).fill(0)),fc=Array.from({length:n},()=>Array(n).fill(0));
for(let T of H)for(let x of T)for(let y of T)if(x!==y)tc[x][y]++;
for(let T of F)for(let x of T)for(let y of T)if(x!==y)fc[x][y]++;
function go(i){if(vis++>cap)return false;if(i===n)return true;let v=P[i];for(let x=0;x<n;x++)if(vis<=cap&&!(u>>x&1)){
  let ok=true;for(let w=0;w<n;w++)if(p[w]>=0&&tc[v][w]>fc[x][p[w]]){ok=false;break}if(!ok)continue;
  p[v]=x;for(let T of by[v]){let m=0;for(let j of T)if(p[j]>=0)m|=1<<p[j];if(!faces.has(m)){ok=false;break}}
  if(ok){u|=1<<x;if(go(i+1))return true;u&=~(1<<x);}
  p[v]=-1;
}
return false}
let yes=go(0);return{yes,permutation:yes?p.slice():null,vis,order:P}}
function poleBank(){
 let P=[];for(let k=0;k<4;k++)for(let z of [-1n,1n]){let p=[1n,0n,0n,0n,0n];p[k+1]=z;P.push(p)}
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++){let t=a*a+b*b+c*c;P.push([BigInt(1+t),BigInt(2*a),BigInt(2*b),BigInt(2*c),BigInt(t-1)])}return P}
const POLES=poleBank();
function positivePole(bank,S){let n=bank.rows.length,cmp=S.map(T=>{let j=Array.from({length:n},(_,x)=>x).find(x=>!T.includes(x));return det([...T,j].map(x=>bank.rows[x]))});for(let p of POLES){
 if(S.every((T,i)=>det([...T.map(x=>bank.rows[x]),p])*cmp[i]>0n))return p.map(String)}
 return null
}



let H=[];for(let[a,b]of comb(3,2))for(let[c,d]of comb(3,2))H.push([3*a+c,3*a+d,3*b+c,3*b+d]);
function allEmb(n,F,H){let faces=faceSet(F),P=order(n,H),p=Array(n).fill(-1),u=0,vis=0,by=Array.from({length:n},()=>[]),N=0,sets=new Map();
 for(let T of H)for(let x of T)by[x].push(T);
 const tc=Array.from({length:n},()=>Array(n).fill(0)),fc=Array.from({length:n},()=>Array(n).fill(0));
 for(let T of H)for(let x of T)for(let y of T)if(x!==y)tc[x][y]++;
 for(let T of F)for(let x of T)for(let y of T)if(x!==y)fc[x][y]++;
 function go(i){vis++;if(i===n){N++;let k=H.map(T=>T.map(x=>p[x]).sort((a,b)=>a-b).join(",")).sort().join(";");if(!sets.has(k))sets.set(k,p.slice());return;}let v=P[i];for(let x=0;x<n;x++)if(!(u>>x&1)){let ok=true;for(let w=0;w<n;w++)if(p[w]>=0&&tc[v][w]>fc[x][p[w]]){ok=false;break}if(!ok)continue;p[v]=x;for(let T of by[v]){let m=0;for(let j of T)if(p[j]>=0)m|=1<<p[j];if(!faces.has(m)){ok=false;break}}if(ok){u|=1<<x;go(i+1);u&=~(1<<x)}p[v]=-1;}}
 go(0);return{N,vis,sets:[...sets.values()]};}
let bank=parse(DATA),out=[];for(let b of bank){let F=facets(b).F,E=allEmb(9,F,H);if(E.N)out.push({id:b.id,...E,rows:b.rows.map(r=>r.map(String))});}
console.log(JSON.stringify(out));