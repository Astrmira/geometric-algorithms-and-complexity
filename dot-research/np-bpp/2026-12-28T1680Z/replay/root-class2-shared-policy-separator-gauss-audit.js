function separatorGaussAudit(seed=0x6a13d52f,tests=24){
 let st=seed>>>0;function rnd(n){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%n}
 const left=(g,s)=>(g&1)^(s&1)|(((g>>1&1)^(s>>1&1))<<1)|((((g>>2&1)^(s>>2&1)^((g&1)&(s>>1&1))))<<2);
 // parentheses make coordinate XOR explicit
 function act(g,s){let a=(g&1)^(s&1),b=(g>>1&1)^(s>>1&1),c=(g>>2&1)^(s>>2&1)^((g&1)&(s>>1&1));return a|(b<<1)|(c<<2)}
 const h=s=>s===0?2:s===2?0:s,parity=x=>{let p=0;while(x){p^=1;x&=x-1}return p};
 function gauss(d,q){if(d===0)return q(0)?-1:1;let c=q(0),l=Array.from({length:d},(_,i)=>q(1<<i)^c),a=-1,b=-1;for(let i=0;i<d&&a<0;i++)for(let j=i+1;j<d;j++)if(q((1<<i)|(1<<j))^c^l[i]^l[j]){a=i;b=j;break}if(a<0)return l.some(x=>x)?0:(c?-1:1)*(1<<d);let rem=Array.from({length:d},(_,i)=>i).filter(i=>i!==a&&i!==b);let back=y=>rem.reduce((z,i,j)=>z|((y>>j&1)<<i),0);return 2*gauss(d-2,y=>{let z=back(y),f=q(z);return f^((q(z|(1<<a))^f)&(q(z|(1<<b))^f))})}
 function bank(d){let a=Array.from({length:d},(_,i)=>[i,1+rnd(7)]);for(let j=0;j<4;j++)a.push([rnd(d),1+rnd(7)]);for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 const evolve=(A,x,s)=>A.reduce((z,[i,g])=>x>>i&1?act(g,z):z,s);
 let r={tests,phases:0,fitChecks:0,prefixChecks:0,gaussChecks:0,ceWitnesses:0};
 for(let test=0;test<tests;test++){let d=5+rnd(3),A=bank(d),B=bank(d),initial=rnd(8);
 for(let phase=0;phase<2;phase++){r.phases++;const join=s=>phase?h(s):s,profiles=[];
 for(let s=0;s<8;s++){let f=x=>evolve(A,x,initial)|((evolve(B,x,join(s))>>2&1)<<3),c=f(0),lin=Array.from({length:d},(_,i)=>f(1<<i)^c),pair=[];for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)pair.push([i,j,f((1<<i)|(1<<j))^c^lin[i]^lin[j]]);
 let q=x=>{let a=c;for(let i=0;i<d;i++)if(x>>i&1)a^=lin[i];for(let [i,j,b]of pair)if((x>>i&1)&&(x>>j&1))a^=b;return a;};
 for(let x=0;x<1<<d;x++){if(q(x)!==f(x))throw Error("fit");r.fitChecks++}profiles.push(q)}
 const actual=x=>evolve(B,x,join(evolve(A,x,initial)))>>2&1;
 function badCount(prefix,pin){let rest=d-prefix,sum=0,truth=0;for(let s=0;s<8;s++)for(let l=0;l<16;l++){let target=s|8;sum+=(parity(l&target)?-1:1)*gauss(rest,y=>parity(l&profiles[s](pin|(y<<prefix))));r.gaussChecks++}if(sum%16)throw Error("fractional count");for(let y=0;y<1<<rest;y++)truth+=actual(pin|(y<<prefix));if(sum/16!==truth)throw Error("wrong shared policy expectation");r.prefixChecks++;return truth}
 let start=badCount(0,0),pin=0;for(let i=0;i<d;i++){let a=badCount(i+1,pin),b=badCount(i+1,pin|(1<<i));if(b<a)pin|=1<<i}if(actual(pin)*(1<<d)>start)throw Error("CE");r.ceWitnesses++;
 }}
 // strict nonnormalizing separator: conjugate one A generator by h; it need not commute with central flip Z.
 const A=s=>act(1,s),Z=s=>act(4,s),hAh=s=>h(A(h(s)));if(Array.from({length:8},(_,s)=>Z(hAh(s))===hAh(Z(s))).every(Boolean))throw Error("missing boundary");
 return r;
}
if(typeof require!=="undefined")console.log(JSON.stringify(separatorGaussAudit(),null,2));