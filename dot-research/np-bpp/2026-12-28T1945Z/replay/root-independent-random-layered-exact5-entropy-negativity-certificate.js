function replay(){
const S=10n**30n,N=400;
function A(x){if(!x)throw Error("certificate failed")}
function divfloor(a,b){if(b<0n){a=-a;b=-b}return a>=0n?a/b:-((-a+b-1n)/b)}
function divceil(a,b){return -divfloor(-a,b)}
function ln(a,b){A(a>0n&&b>0n);if(a<b){let [l,u]=ln(b,a);return[-u,-l]}if(a===b)return[0n,0n];let p=a-b,q=a+b,pp=p,qq=q,low=0n;for(let j=0;j<N;j++){low+=2n*S*pp/(BigInt(2*j+1)*qq);pp*=p*p;qq*=q*q}let tail=divceil(2n*S*pp*q*q,BigInt(2*N+1)*qq*(q*q-p*p));return[low,low+BigInt(N)+tail]}
function scale([l,u],a,b){if(a<0n)return scale([-u,-l],-a,b);return[divfloor(l*a,b),divceil(u*a,b)]}
function add(...v){return[v.reduce((s,x)=>s+x[0],0n),v.reduce((s,x)=>s+x[1],0n)]}
function H(a,b){if(a===0n||a===b)return[0n,0n];return add(scale(ln(a,b),-a,b),scale(ln(b-a,b),a-b,b))}
function f(a,b){return add(H(a,b),scale(H(a*25n,b*21n),21n,25n),scale(H(3n,5n),5n*a,b),scale(H(3n*a,5n*b),-5n,1n))}
function derNumer(a,b){ // 625000 denominator cleared: alpha(1-alpha)(21/25-alpha) -(4/25)(1-3/5 alpha)^3
return 125n* a*(b-a)*(21n*b-25n*a) -4n*(5n*b-3n*a)**3n
}
let tests=[[0,1],[215,1000],[216,1000],[689,1000],[690,1000],[1040,1000],[1050,1000]].map(([a,b])=>({a,b,sign:Math.sign(Number(derNumer(BigInt(a),BigInt(b))))}));A(tests.map(x=>x.sign).join(",")==="-1,-1,1,1,-1,-1,1");
let up=add(H(689n,1000n),scale(H(689n*25n,1000n*21n),21n,25n),scale(H(3n,5n),5n*690n,1000n),scale(H(3n*689n,5n*1000n),-5n,1n));
let f005=f(1n,20n);A(up[1]<0n&&f005[1]<0n);return{scale:S.toString(),terms:N,rootSigns:tests,upperBoundOnLocalMaximumScaled:up.map(String),fAt005Scaled:f005.map(String),upperBound:Number(up[1])/Number(S),f005Upper:Number(f005[1])/Number(S)}
}
console.log(JSON.stringify(replay(),null,2));
