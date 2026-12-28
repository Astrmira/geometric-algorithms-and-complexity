// Independent finite arithmetic check for quadratic sign Fourier damping on binary × ternary products.
// No raw inventory. Rank-one generation constructs dependent polar columns within each ternary pair.
console.log(JSON.stringify((function(){
let seed=0x92a3f10c;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function parity(x){x^=x>>>16;x^=x>>>8;x^=x>>>4;return (0x6996>>>(x&15))&1}
function rank(rows){const b=[];let r=0;for(let x of rows){while(x){const j=31-Math.clz32(x);if(b[j])x^=b[j];else{b[j]=x;r++;break}}}return r}
function check(g,p,rankone){let n=2*g+p, D=1<<n, rows=Array(n).fill(0), linear=rnd()&(D-1), c=rnd()&1;
function set(i,j){rows[i]^=1<<j;rows[j]^=1<<i}
if(rankone){const dir=Array.from({length:g},()=>1+(rnd()%3));for(let a=0;a<g+p;a++)for(let b=a+1;b<g+p;b++)if(rnd()&0x10000){const ia=a<g?[2*a,2*a+1].filter(i=>(dir[a]>>(i%2))&1):[2*g+a-g],ib=b<g?[2*b,2*b+1].filter(i=>(dir[b]>>(i%2))&1):[2*g+b-g];for(const i of ia)for(const j of ib)set(i,j)}}
else for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!(i<2*g&&!(i%2)&&j===i+1)&&(rnd()&0x10000))set(i,j);
const R=rank(rows), bcount=Array.from({length:g},(_,i)=>rank([rows[2*i],rows[2*i+1]])===2).filter(Boolean).length;
const vals=new Int32Array(D);let direct=0,cnt=0;
for(let x=0;x<D;x++){let f=parity(x&linear)^c,legal=true;for(let i=0;i<n;i++)if(x&(1<<i))f^=parity(x&rows[i]&~((1<<(i+1))-1));for(let i=0;i<g;i++)if(((x>>>(2*i))&3)===3)legal=false;vals[x]=f?-1:1;if(legal){cnt++;direct+=vals[x]}}
const F=Int32Array.from(vals);for(let step=1;step<D;step*=2)for(let i=0;i<D;i+=2*step)for(let j=i;j<i+step;j++){let a=F[j],b=F[j+step];F[j]=a+b;F[j+step]=a-b;}
let weighted=0,support=0;for(let h=0;h<D;h++)if(F[h]){if(Math.abs(F[h])!==D/(2**(R/2)))throw Error("Gauss modulus");if(h>>>(2*g))continue;support++;let factor=1;for(let i=0;i<g;i++){const z=(h>>>(2*i))&3;if(z)factor*=z===3?-1/3:1/3;}weighted+=F[h]*factor/D}
const E=direct/cnt;if(Math.abs(E-weighted)>1e-9)throw Error("Fourier mismatch");if(Math.abs(E)>Math.pow(8/9,R/2-bcount)+1e-9)throw Error("FPT bound");
if(rankone&&bcount)throw Error("generated rank1 invalid");
return {R,bcount,support,mean:E};
}
let total=0,rankone=0,high=0,maxR=0,maxB=0;for(let g=1;g<=5;g++)for(let p=0;p<=2;p++)for(let t=0;t<40;t++){const z=check(g,p,t%2===0);total++;if(t%2===0)rankone++;if(z.R>=6&&z.bcount===0)high++;maxR=Math.max(maxR,z.R);maxB=Math.max(maxB,z.bcount)}
return {total,rankone,high,maxR,maxB};})(),null,2));
