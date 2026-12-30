/* Exact finite incidence-cover threshold bound, N=28 cyclic abstract sharpness and uniform-stock arithmetic. */
const G=(a,b)=>{a=a<0n?-a:a;return b?G(b,a%b):a};class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}let g=G(a,b);this.a=a/g;this.b=b/g}add(x){return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}sub(x){return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}mul(x){return new Q(this.a*x.a,this.b*x.b)}div(x){return new Q(this.a*x.b,this.b*x.a)}cmp(x){let z=this.a*x.b-x.a*this.b;return z<0n?-1:z>0n?1:0}toString(){return this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),assert=x=>{if(!x)throw Error("assert")},delta=q(3,14),c=m=>delta.mul(q(m)).sub(q(1)).div(q(m-1)),C=m=>q(56).mul(c(m)),cap6=C(6),slope=q(11,35);
assert(C(5).cmp(q(1))===0&&cap6.cmp(q(16,5))===0);
let fChecks=0,capChecks=0;for(let m=5;m<=100;m++){assert(q(1).div(c(m)).cmp(q(56).sub(q(77,2).mul(q(m-5))))>=0);fChecks++;if(m>=6){assert(C(m).cmp(cap6.add(slope.mul(q(m-6)).mul(C(m))))<=0);capChecks++}}
let small=[];for(let N=24;N<=26;N++){let lower=q(56).sub(q(77,2).mul(q(N).mul(delta).sub(q(5))));assert(lower.cmp(q(N))>0);small.push({N,lower:String(lower)})}
let kval=[];for(let k=12;k<=27;k++)if(q(56-k).cmp(cap6.mul(q(27-k)).add(slope.mul(q(k-12))))<=0)kval.push(k);assert(kval.join(",")==="12,13,14");
let kcases=[];for(let k of kval){let noLarge=cap6.mul(q(27-k)),withLarge=cap6.mul(q(26-k)).add(q(k-12)),need=q(56-k);let highImpossible=withLarge.cmp(need)<0;assert(k===12||highImpossible);if(k===14)assert(noLarge.cmp(need)<0);else assert(noLarge.cmp(need)>=0);kcases.push({k,noLarge:String(noLarge),withLarge:String(withLarge),need:String(need)})}
let baseline=[];for(let [k,j] of [[12,14],[13,14]]){let r=5*k,s=6*j,deficit=12*27-3*s-r,slackMin=q(2,5).mul(q(deficit)),slackMax=q(k-12);assert(slackMin.cmp(slackMax)>0);baseline.push({k,j,deficit,slackMin:String(slackMin),slackMax:String(slackMax)})}
// Remaining k=12,n6=15 distribution from exact pair intersections and target loads.
let distributions=[];for(let a=0;a<=27;a++)for(let b=0;b<=27-a;b++)for(let d=0;d<=27-a-b;d++){if(3*a+4*b+5*d===60&&9*a+16*b+25*d===192)distributions.push([a,b,d,27-a-b-d])}
assert(distributions.length===1&&distributions[0].join(",")==="16,3,0,8");
let sr=[];for(let v=0;v<=8;v++)if(19*3+4*(8-v)+5*v===90)sr.push(v);assert(sr.length===1&&sr[0]===1);
let types=[];for(let a=0;a<=6;a++)for(let b=0;b<=6-a;b++)if(3*a+4*b===12)types.push([a,b,6-a-b]);assert(types.length===2&&types.some(t=>t.join()==="4,0,2")&&types.some(t=>t.join()==="0,3,3"));
let low=[q(3,5),q(3,5),q(3,5),q(3,5),q(8,5)],sum=low.reduce((s,x)=>s.add(x),q(0));assert(sum.cmp(q(4))===0);let subsetCount=0;for(let m=0;m<32;m++){let s=low.reduce((v,x,i)=>m>>i&1?v.add(x):v,q(0));assert(s.cmp(q(4,5))!==0);subsetCount++}
// Literal diagonal-free abstract incidence of cyclic difference cover on Z28.
const N=28,T=[1,2,5,16,21,23],bit=i=>1n<<BigInt(i),pop=m=>{let c=0;while(m){m&=m-1n;c++}return c},M=Array.from({length:N},(_,i)=>T.reduce((s,t)=>s|bit((i+t)%N),0n));let pairs=0,triples=0,first=null,intersections={},uniformChecks=0,cycle=0;
for(let i=0;i<N;i++){assert(!(M[i]&bit(i))&&pop(M[i])===6);let col=M.filter(m=>m&bit(i)).length;assert(col===6);uniformChecks++;assert(M[i]&bit((i+1)%N));assert(!(M[(i+1)%N]&bit(i)));cycle++;
 for(let j=i+1;j<N;j++){let v=pop(M[i]&M[j]);assert(v>=1);intersections[v]=(intersections[v]||0)+1;pairs++;for(let k=j+1;k<N;k++)if(!(M[i]&M[j]&M[k])){triples++;if(!first)first=[i,j,k]}}}
assert(first&&first.join()==="0,1,2");let W=q(28,22);assert(W.cmp(q(14,11))===0&&q(3).div(W).cmp(q(33,14))===0);
// Uniform geometric-stock N=28 arithmetic: only n=28 supported labels survives.
let uniform=[];for(let n=1;n<=28;n++){if(q(1,n).cmp(c(5))<=0)throw Error("impossible");if(3*n%14===0&&q(1,n).cmp(c(6))<=0)uniform.push(n)}assert(uniform.join()==="28");
const R={fChecks,capChecks,small,kval,kcases,baseline,distributions,sr,types,subsetCount,abstract:{N,T,pairs,intersections,triples,first,uniformChecks,W:String(W),gap:String(q(3).div(W)),asymmetricCycleArcs:cycle},uniformN28OnlySupport:uniform};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("stock28Result",R);text(R)}
