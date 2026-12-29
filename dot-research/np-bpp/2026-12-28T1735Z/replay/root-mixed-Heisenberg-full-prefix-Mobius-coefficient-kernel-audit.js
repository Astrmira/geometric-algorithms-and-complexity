function check(){
const states=[];for(let u=0;u<2;u++)for(let v=0;v<2;v++)for(let w=0;w<2;w++)for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)states.push([u,v,w,a,b,c]);
const I=new Map(states.map((x,i)=>[x.join(""),i])),bit=states.map((_,i)=>1n<<BigInt(i)),N=3**9;
const trans=states.map(x=>Array.from({length:2},(_,g)=>Array.from({length:3},(_,z)=>{let y=x.slice();for(let [o,p,t]of [[0,2,z===1?1:0],[3,3,z]]){if(!g)y[o]=(y[o]+t)%p;else{y[o+2]=(y[o+2]+y[o]*t)%p;y[o+1]=(y[o+1]+t)%p}}return I.get(y.join(""))})));
let C2=[],C3=[],degrees=[];for(let k=0;k<N;k++){let i=k,s=0,d=0;for(let l=0;l<9;l++){let z=i%3;i=Math.floor(i/3);d+=Number(z!==0);s=trans[s][l%2][z]}degrees.push(d);C2.push(bit[s]);C3.push([bit[s],0n])}
function sub3(u,v){let[a,b]=u,[c,d]=v;return[(~(a|b)&d)|(a&~(c|d))|(b&c),(~(a|b)&c)|(b&~(c|d))|(a&d)]}
let transforms=0;for(let l=0;l<9;l++){let w=3**l;for(let i=0;i<N;i++){let z=Math.floor(i/w)%3;if(z){C2[i]^=C2[i-z*w];C3[i]=sub3(C3[i],C3[i-z*w]);transforms++}}}
function b2(A,v){while(v){let j=v.toString(2).length-1,r=A.get(j);if(r===undefined){A.set(j,v);return}v^=r}}
function b3(A,v){while(v[0]|v[1]){let j=(v[0]|v[1]).toString(2).length-1,r=A.get(j),flip=!!(v[1]&bit[j]);if(r===undefined){A.set(j,flip?[v[1],v[0]]:v);return}v=sub3(v,flip?[r[1],r[0]]:r)}}
let B2=new Map(),B3=new Map(),h2=0,h3=0;for(let i=0;i<N;i++)if(degrees[i]>2){b2(B2,C2[i]);b3(B3,C3[i]);h2++;h3++}
const fs2=[s=>1,s=>s[0],s=>s[1],s=>s[2],s=>s[0]*s[1]],fs3=[s=>1,s=>s[3],s=>s[4],s=>s[5],s=>s[3]*s[3]%3,s=>s[3]*s[4]%3,s=>s[4]*s[4]%3];
let H2=new Map(),H3=new Map(),checks=0;
function parity(v){let h=0;while(v){v&=v-1n;h^=1}return h}
for(let f of fs2){let v=states.reduce((w,s,i)=>w|(f(s)%2?bit[i]:0n),0n);b2(H2,v);for(let r of B2.values()){checks++;if(parity(r&v))throw Error("h2")}}
function cnt(v){let h=0;while(v){v&=v-1n;h++}return h}
for(let f of fs3){let v=states.reduce((w,s,i)=>{let x=f(s)%3;if(x)w[x-1]|=bit[i];return w},[0n,0n]);b3(H3,v);for(let r of B3.values()){checks++;if((cnt(r[0]&v[0])+2*cnt(r[0]&v[1])+2*cnt(r[1]&v[0])+4*cnt(r[1]&v[1]))%3)throw Error("h3")}}
if(B2.size+H2.size!==216||B3.size+H3.size!==216)throw Error("rank");
return{policies:N,transforms,highMonomials:h2,rankGF2:B2.size,rankGF3:B3.size,independentReadouts2:H2.size,independentReadouts3:H3.size,annihilatorChecks:checks}
}if(typeof require!=="undefined")console.log(JSON.stringify(check(),null,2));