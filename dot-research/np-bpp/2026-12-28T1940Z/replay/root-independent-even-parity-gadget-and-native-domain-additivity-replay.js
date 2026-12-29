function replay(){
const out={parity:[],source:[]};function A(x){if(!x)throw Error("independent check")}
function gadget(k){
 let n=0,E=[],terms=[];const add=(u,v,w)=>E.push([u,v,BigInt(w)]);
 if(k===0)return {n,E,terms};
 if(k<=2){n=2;terms=k===1?[0]:[0,1];add(0,1,3);return {n,E,terms}}
 let g=k-2;n=4*g;for(let i=0;i<g;i++){let z=4*i;for(let a=0;a<3;a++){add(z+a,z+3,3);for(let b=a+1;b<3;b++)add(z+a,z+b,1)}}
 // connect right terminal2 of i to left terminal0 of i+1, expose all others
 for(let i=0;i+1<g;i++)add(4*i+2,4*(i+1),3);
 for(let i=0;i<g;i++)for(let j=0;j<3;j++){if(j===0&&i>0||j===2&&i<g-1)continue;terms.push(4*i+j)}
 A(terms.length===k);return {n,E,terms}
}
function pc(x){let n=0;for(;x;x&=x-1)n++;return n}
for(let k=0;k<=5;k++){let {n,E,terms}=gadget(k);let table=[];for(let s=0;s<(1<<k);s++){let mask=(1<<n)-1;for(let v=0;v<k;v++)if((s>>v)&1)mask^=1<<terms[v];let memo=new Map([[0,1n]]);function count(M){if(memo.has(M))return memo.get(M);let i=31-Math.clz32(M&-M),sum=0n;for(let [u,v,w]of E){let j=u===i?v:v===i?u:-1;if(j>=0&&(M>>j&1))sum+=w*count(M^(1<<i)^(1<<j))}memo.set(M,sum);return sum}
 let num=count(mask);if(pc(s)%2===1)A(num===0n);else A(num===3n**BigInt(pc(mask)/2));table.push(num.toString())}out.parity.push({k,n,edges:E.length,table})}
let n=6,patterns=[[1,1,0],[1,0,1],[0,1,1],[1,0,0],[0,1,1]],offs=[0,1,2,0,1],rows=[];for(let l=0;l<5;l++)for(let j=0;j<2;j++){let r=[];for(let i=0;i<3;i++){let v=(3*j+offs[l]+i)%n;r.push([v,patterns[l][v%3]?1:-1])}rows.push(r)}
let seed=274953;function next(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let z=0;z<60;z++){let D=rows.map(r=>{let m=z===0?7:1+next()%7;return r.filter((_,i)=>(m>>i)&1)});function dp(signed){let v=Array(1<<n).fill(0n);v[0]=1n;for(let r of D){let u=Array(1<<n).fill(0n);for(let q=0;q<v.length;q++){u[q]+=v[q]*17n*BigInt(r.length);for(let [j,s] of r)u[q^(1<<j)]+=v[q]*15n*BigInt(signed?s:1)}v=u}return v[0]}
 let P=dp(true),Abs=dp(false),sp=0n,sa=0n;for(let x=0;x<(1<<n);x++){let p=1n,a=1n;for(let r of D){let c=0,ap=0;for(let[v,s]of r){let b=(x>>v)&1;c+=+(b===(s===1?1:0));ap+=b}p*=BigInt(16*c+r.length-c);a*=BigInt(16*ap+r.length-ap)}sp+=p;sa+=a}
 A(P*2n**BigInt(n)===sp*2n**BigInt(rows.length));A(Abs*2n**BigInt(n)===sa*2n**BigInt(rows.length));A(P>0n&&Abs>=P);
 // direct child partition signed and absolute parity DP
 let i=z%rows.length,orig=D[i],p2=0n,a2=0n;for(let l of orig){D[i]=[l];p2+=dp(true);a2+=dp(false)}D[i]=orig;A(P===p2&&Abs===a2);out.source.push({bank:z,allowed:D.map(r=>r.length),P:P.toString(),A:Abs.toString(),R:Number(Abs)/Number(P)})}
return out}
console.log(JSON.stringify(replay(),null,2));
