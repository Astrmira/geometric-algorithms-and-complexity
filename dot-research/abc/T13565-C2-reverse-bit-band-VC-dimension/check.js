// Packet 259 independent exhaustive finite signed mismatch controls.
let assertions=0,witnessChecks=0,pairChecks=0,convexityChecks=0,quotientChecks=0,shatter5=0,maxPatterns5=0;
function ok(q,m){assertions++;if(!q)throw Error(m)}
function reverse(w,n){let x=0;for(let i=0;i<n;i++)x=2*x+((w>>>i)&1);return x}
function layer(n,w,x,y,L){
 let z=reverse(w,n),a=w^x,b=z^y;if(!a||!b)return 0;
 const i=n-31+Math.clz32(a),j=n-31+Math.clz32(b);
 return i+j===L&&((w>x)===(z>y))?i:0;
}
function maskOn(n,S,x,y,L){let m=0;for(let i=0;i<S.length;i++)if(layer(n,S[i],x,y,L))m|=1<<i;return m}
const W4=[0,55,63,16],table4=[[0,0,3],[2,6,3],[24,0,5],[2,56,6],[12,0,4],[2,28,5],[0,0,2],[2,4,3],[6,8,4],[2,2,2],[18,56,6],[24,2,5],[10,28,5],[12,2,4],[6,12,4],[4,2,3]];
const W3=[3,6,12],table3=[[0,8],[0,4],[2,2],[0,2],[4,0],[14,14],[2,0],[0,0]];
for(let n=6;n<=14;n++)for(let m=0;m<16;m++){
 let [x,y,L]=table4[m];x<<=6-L;y<<=n-L;
 ok(maskOn(n,W4,x,y,L+n-6)===m,"VC4 mask/pad");witnessChecks++;
}
for(let n=4;n<=14;n++)for(let m=0;m<8;m++){
 const [x,y]=table3[m];ok(maskOn(n,W3,x,y<<(n-4),n)===m,"VC3 critical mask/pad");witnessChecks++;
}
function family(n){
 let N=1<<n,seen=new Map,groups=[];
 for(let L=2;L<=n;L++)for(let a=0;a<(1<<L);a++)for(let b=0;b<(1<<L);b++){
   let x=a<<(n-L),y=b<<(n-L),G=new Map,m=0n;
   for(let w=0;w<N;w++){
     let i=layer(n,w,x,y,L);if(!i)continue;
     let bit=1n<<BigInt(w);m|=bit;G.set(i,(G.get(i)||0n)|bit);
   }
   seen.set(m,true);
   if(G.size>=2){
     let g=Array.from(G.entries()).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
     let key=g.join(",");
     if(!groups.some(h=>h.key===key))groups.push({key,g});
   }
 }
 let cylinders=new Set([0n]);
 for(let l=0;l<=n;l++)for(let p=0;p<(1<<l);p++){
    let A=0n,B=0n;for(let w=0;w<N;w++){
       if((w>>>(n-l))===p)A|=1n<<BigInt(w);
       if((w&((1<<l)-1))===p)B|=1n<<BigInt(w);
    }
    cylinders.add(A);cylinders.add(B);seen.set(A,true);seen.set(B,true);
 }
 let masks=Array.from(seen.keys());
 return {N,groups,masks,cylinders:Array.from(cylinders)};
}
let families=[];
for(let n=3;n<=6;n++){
 let F=family(n),maxGroups=0;
 for(const {g} of F.groups){
   maxGroups=Math.max(maxGroups,g.length);
   const allowed=g.map(x=>new Set(F.cylinders.map(y=>x&y)));
   for(const H of F.masks){
     let picks=[];for(let i=0;i<g.length;i++)if(g[i]&H)picks.push(i);
     if(picks.length>=3){
        let need=0n;for(let i=picks[0];i<=picks[picks.length-1];i++)need|=g[i];
        ok((need&H)===need,"three-layer convexity");convexityChecks++;
     }
     if(picks.length>=2){
        for(const i of picks){ok(allowed[i].has(g[i]&H),"two-group quotient");quotientChecks++;}
     }
     pairChecks++;
   }
 }
 families.push({n,patterns:F.masks.length,multigroupWitnesses:F.groups.length,maxGroups});
 if(n<=5){
    const masks=F.masks.map(x=>Number(x&4294967295n)>>>0);
    for(let a=0;a<F.N;a++)for(let b=a+1;b<F.N;b++)for(let c=b+1;c<F.N;c++)for(let d=c+1;d<F.N;d++)for(let e=d+1;e<F.N;e++){
       let got=0;
       for(const x of masks){const t=((x>>>a)&1)|(((x>>>b)&1)<<1)|(((x>>>c)&1)<<2)|(((x>>>d)&1)<<3)|(((x>>>e)&1)<<4);got|=1<<t;}
       ok(got!==-1,"augmented no shatter5");shatter5++;
       let q=got>>>0,pop=0;while(q){q=(q&(q-1))>>>0;pop++}maxPatterns5=Math.max(maxPatterns5,pop);
    }
 }
}
console.log(JSON.stringify({scope:"259 reverse-bit signed digital bands; exact finite trace controls, no ball realizability inference",witnessChecks,pairChecks,convexityChecks,quotientChecks,shatter5,maxPatterns5,families,assertions}));
