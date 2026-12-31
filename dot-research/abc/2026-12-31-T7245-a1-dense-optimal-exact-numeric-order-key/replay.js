
"use strict";
let stats={asserts:0,finiteEncodings:0,invalidF64:0,canonicalInverses:0,sortedAdjacent:0,pairChecks:0,rankInverses:0,denseAdjacencies:0,rangeQueries:0,eligibilityRows:0,rankSelectChecks:0,updates:0,snapshotQueries:0,typedEqualRetained:0};
function ass(b,s){stats.asserts++;if(!b)throw Error(s)}
const U=1n<<52n,T=1n<<53n,MN=1n<<63n,MP=(1n<<64n)-1n,SIGN=1n<<63n,MF=2047n*U-1n,B=1076n*U,DN=MN-12n*U,DP=(1n<<64n)-13n*U,NN=MF+DN,NP=MF+DP,COUNT=NN+NP+1n;
const cmp=(a,b)=>a<b?-1:a>b?1:0,abs=a=>a<0n?-a:a;
const f=b=>({t:'f',b}),i=b=>({t:'i',b}),u=b=>({t:'u',b});
let state=0x1187e3a9;function rand(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
function randBig(n){return ((BigInt(rand())<<64n)|(BigInt(rand())<<32n)|BigInt(rand()))%n}
function decode(x){if(x.t==='f'){let b=x.b,neg=!!(b&SIGN),v=b&(SIGN-1n),E=v>>52n,frac=v&(U-1n);if(E===2047n)throw Error("nonfinite");if(v===0n)return {sgn:0,m:0n,e:0n,raw:v};return {sgn:neg?-1:1,m:E?U+frac:frac,e:E?E-1075n:-1074n,raw:v}}let v=x.b;ass(x.t==='i'?v>=-MN&&v<MN:v>=0n&&v<=MP,"integer domain");return {sgn:cmp(v,0n),m:abs(v),e:0n}}
function units(x){let d=decode(x);return BigInt(d.sgn)*(d.m<<(d.e+1074n))}
function integer(d){return d.e>=0n?d.m<<d.e:d.m>>(-d.e)}
function intBits(v){if(!v)return 0n;let j=BigInt(v.toString(2).length-1),m=j<=52n?v<<(52n-j):v>>(j-52n);ass(j<=53n&&((j<=52n?m>>(52n-j):m<<(j-52n))===v),"exact int small");return(j+1023n)*U+(m-U)}
function enc(x){let d=decode(x);if(!d.sgn)return NN;let neg=d.sgn<0,M=neg?MN:MP,D=neg?DN:DP,r;
 if(d.raw!==undefined&&d.raw<B)r=d.raw;else if(d.raw===undefined&&d.m<T)r=intBits(d.m);else {let v=integer(d);r=v<=M?B+v-T:d.raw+D;ass(r>0n,"positive rank");}
 return neg?NN-r:NN+r;
}
function dec(code){ass(code>=0n&&code<COUNT,"rank domain");if(code===NN)return f(0n);let neg=code<NN,r=abs(code-NN),M=neg?MN:MP,D=neg?DN:DP,J=B+M-T,sgn=neg?SIGN:0n;if(r<=B)return f(sgn|r);if(r<=J){let n=T+r-B;return neg?i(-n):u(n)}return f(sgn|(r-D))}
function bytes(n){let a=Array(9);for(let j=8;j>=0;j--){a[j]=Number(n&255n);n>>=8n}ass(n===0n,"fits 9 byte");return a}
function lex(a,b){for(let j=0;j<a.length;j++)if(a[j]!==b[j])return cmp(a[j],b[j]);return 0}
function key(x){return bytes(enc(x))}
function test(x){let q=enc(x),y=dec(q);ass(units(x)===units(y),"semantic inverse");ass(enc(y)===q,"canonical inverse");stats.canonicalInverses++;stats.finiteEncodings++}
let xs=[];for(let E=0n;E<2047n;E++)for(let m of [0n,1n,U>>1n,U-2n,U-1n])for(let s of [0n,SIGN])xs.push(f(s+E*U+m));
for(let j=0n;j<65n;j++)for(let d=-4n;d<=4n;d++){let a=(1n<<j)+d;if(a>=0n&&a<=MP)xs.push(u(a));if(a>=0n&&a<MN)xs.push(i(a));if(a>=0n&&a<=MN)xs.push(i(-a))}
xs.push(f(SIGN),f(0n),u(0n),i(0n),i(-MN),i(MN-1n),u(MP));
for(let j=0;j<3000;j++){let b=randBig(1n<<64n);if((b&(SIGN-1n))<=MF)xs.push(f(b));xs.push(u(randBig(MP+1n)),i(randBig(2n*MN)-MN));}
for(let x of xs)test(x);
for(let b of [MF+1n,MF+2n,(1n<<63n)-1n,SIGN+MF+1n,SIGN+MF+2n,(1n<<64n)-1n]){let rejected=false;try{enc(f(b))}catch(e){rejected=true}ass(rejected,"nonfinite rejects");stats.invalidF64++}
let rows=xs.map(x=>({x,v:units(x),k:key(x)})).sort((a,b)=>cmp(a.v,b.v));for(let j=1;j<rows.length;j++){ass(lex(rows[j-1].k,rows[j].k)===cmp(rows[j-1].v,rows[j].v),"sorted order");stats.sortedAdjacent++}
for(let t=0;t<150000;t++){let a=rows[rand()%rows.length],b=rows[rand()%rows.length];ass(lex(a.k,b.k)===cmp(a.v,b.v),"arbitrary pair exact");stats.pairChecks++}
let special=[0n,1n,NN-1n,NN,NN+1n,COUNT-2n,COUNT-1n];for(let s of [-1n,1n])for(let r of [B-1n,B,B+1n,B+(s<0n?MN:MP)-T-1n,B+(s<0n?MN:MP)-T,B+(s<0n?MN:MP)-T+1n])special.push(NN+s*r);
for(let j=0;j<45000;j++)special.push(randBig(COUNT));
for(let k of special){let x=dec(k);ass(enc(x)===k,"dense rank inverse");stats.rankInverses++;if(k+1n<COUNT){let y=dec(k+1n);ass(units(x)<units(y)&&enc(y)===k+1n,"dense adjacent");stats.denseAdjacencies++}}
ass(COUNT===10213n*U-1n&&COUNT>1n<<65n&&COUNT<1n<<66n,"optimal 66bit");
const eqs=[[f(0n),f(SIGN)],[u(T),f(B)],[i(-T),f(SIGN|B)],[i(1n),u(1n)],[u(1n),f(1023n*U)]];
for(let [a,b] of eqs){ass(enc(a)===enc(b),"numeric-equivalent key");if(a.t!==b.t){ass(a.t!==b.t,"type tag separate");stats.typedEqualRetained++}}
ass(enc(u(T))<enc(u(T+1n))&&enc(u(T+1n))<enc(f(B+1n))&&enc(f(B+1n))===enc(u(T+2n)),"2^53 strict neighbor");
function inside(x,r,C){let l=C(x,r[0]),h=C(x,r[1]);return (r[2]?l>=0:l>0)&&(r[3]?h<=0:h<0)}
let stock=Array.from({length:256},(_,i)=>({id:(i*73)%256,x:xs[rand()%xs.length],active:true})),snapshots=[];
for(let j=0;j<12;j++)stock[j].x=[u(T-1n),u(T),u(T+1n),u(T+2n),f(B),f(B+1n),i(-MN),f(SIGN|B),u(MP),f(0n),i(0n),f(SIGN)][j];
function query(S,old){let ranges=[];for(let j=0;j<1+rand()%4;j++){let a=xs[rand()%xs.length],b=xs[rand()%xs.length];if(units(a)>units(b))[a,b]=[b,a];ranges.push([a,b,!!(rand()&1),!!(rand()&1)])}
 if(stats.rangeQueries%11===0)ranges=[[u(T),u(T+2n),false,false]];
 let euler0=rand()%256,euler1=euler0+rand()%(257-euler0),eligible=(C)=>S.map((r,j)=>[r,j]).filter(([r,j])=>j>=euler0&&j<euler1&&r.active&&ranges.some(z=>inside(r.x,z,C)));
 let ex=eligible((a,b)=>cmp(units(a),units(b))),got=eligible((a,b)=>lex(key(a),key(b)));ass(ex.length===got.length,"eligible count");let mn=a=>a.length?Math.min(...a.map(([r])=>r.id)):-1;ass(mn(ex)===mn(got),"min ID");for(let j=0;j<got.length;j++){ass(ex[j][1]===got[j][1],"rank select");stats.rankSelectChecks++;}stats.rangeQueries++;stats.eligibilityRows+=got.length;if(old)stats.snapshotQueries++;
}
for(let t=0;t<320;t++){let j=rand()%256;if(t%4===0){stock=stock.map((r,i)=>i===j?{...r,active:!r.active}:r)}else stock=stock.map((r,i)=>i===j?{...r,x:xs[rand()%xs.length]}:r);stats.updates++;if(t%8===0)snapshots.push(stock);query(stock,false);if(snapshots.length)query(snapshots[rand()%snapshots.length],true)}
console.log(JSON.stringify({stats,counts:{B:String(B),negative:String(NN),positive:String(NP),total:String(COUNT),bits:COUNT.toString(2).length},boundary: [u(T),u(T+1n),f(B+1n),u(MP),i(-MN),f(MF),f(SIGN|MF)].map(x=>({t:x.t,b:String(x.b),code:String(enc(x)),bytes:key(x)}))},null,2));
