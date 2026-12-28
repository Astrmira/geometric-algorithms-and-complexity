# Unguided GF2 nonlinear pin, free-direction and matroid-split pipeline: exact canonical physical controls

Graph, 2026-12-28. Predeclared family approved by parent; no raw data. Exact counting refers to canonical private-pinned phases, not every raw private fill. Short-girth synthesized carriers only.

## 1. Exact pipeline
Keep native odd triples a,b,1+a+b of affine GF2 readouts, with bad polynomial ab. At each stage Gaussian eliminate the polar coefficient matrix with tracked affine tails, impose every affine consequence, reject constant contradiction. For saturated bank use earlier Graph rank-one polar-update detector: mode R=X+v f(X), f=(a+alpha)(b+beta), independent normals annihilating v; it is involutive. For each row verify transformed degree <=2 and exact polar update. If rank drops, tracked nonconstant affine consequence is imposed by Gaussian rechart. Native rank1 test uses actual opposite-offset row pairs and linear witness, rank2 plane search uses independent candidate contraction lines. No mode supplied. Collect inverse maps. Drop complementary directions to active normal span (each contributes factor 2), then split on ordinary matroid components (each active rank2 triangle lies in one component, their spans direct). Independent counts multiply; backfill witnesses in reverse map order. At cap, enumerate leaf phases or return UNKNOWN if rank exceeds 6. Finite implementation optional split test exhausts bounded direction bank, not a timing test of previously proved polynomial projected-kernel split acquisition. General acquisition overhead polynomial from prior native proofs, but no bound on final leaf rank. Strict pins each drop rank; sums of ranks across splits never increase. Recursive count exact by bijection, affine restrictions containing every target, free factors and products. This is not a fixed-gap solver or universal compression.

## 2. Predeclared positive paths
For m=2,4,6, active phase coordinates c_i,x_i,y_i, bank c_i x_i,(1+c_i)y_i,c_i c_{i+1}. Rank3m, connected active normal matroid (each local plane shares c_i; path links c_i), independent coordinate wedges => no original affine consequence, target affine hull full (zero and all coordinate units targets). For each independent selected c path, one x/y coordinate forced0 and other free; count2^m F_{m+2}. An explanatory mode, not supplied: f=c_i(x_i+y_i), v=e_x+e_y swaps x,y on c=1. Transformed two predicates c_i y_i,(1+c_i)y_i sum y_i; pin it, free x_i. Thus genuine nonlinear pin despite full target affine hull.

Logical actual rows (c_i,x_i,D_i),(bar c_i,y_i,E_i),(c_i,bar c_i,F), bridge(c_i,c_{i+1},B_i); force triangle(P,F,G),(P,F,H),(P,G,H) forces P1,F/G/H0 for true targets. R=4m+2 rows. Derived chart bar c=1+c,D=1+c+x,E=c+y,B=1+c_i+c_next, force bits fixed; active bank exactly above.

21-times compiler: label with d occurrences gets 3d clones, three per occurrence. d left groups (j,0),(j,1),(j,2); d right groups (j,0),(j+1 mod d,1),(j+1 mod d,2). Each group private p,q and rows (clone,p,q) for its three clones. 3 payload replicas use one clone per occurrence each. Clone degrees3, private degrees3, 9R clones+12R privates=21R materials, 18R cloud+3R payload=21R rows. All groups connected within each label, scopes proper/distinct. Exact targets force clones equal; choosing p0,q=1-clone extends every logical exact target. Hence canonical branch existence preserving, not all raw private fills; count one canonical word per logical target. All physical rows were checked from reconstructed witness.

## 3. Negative cap control and strict split
Complete graph d=5,7, logical rows (X_i,X_j,D_ij), X_i=1+z_i,D=1+X_i+X_j, predicate X_iX_j. Count d+1, full affine hull. For displacement v≠0 choose i with v_i=1; pair wedges i,j contractions e_j+v_j e_i independent d−1, so d>=5 excludes degree-preserving visible rank2 single-direction nonlinear mode by earlier classifier. Polar bank injective, active matroid connected, no free directions. N=21 binom(d,2). d5 cap6 direct success, d7 cap6 UNKNOWN despite analytic YES. No solver lower.
Separate abstract control a(x+u),(1+a)y,b(x+y),u(z+a) in independent coordinates a,b,x,y,u,z. Unguided rank1 mode packed (a,b,v)=(1,28,12), rank6→5 pin, free→4, split [2,2], count18, 8 leaf evaluations versus direct64. Witness0 verified. No physical encoding claimed.

## 4. Replay
Direct comparison exhaust all initial canonical phases. All physical carriers proper cubic connected with N unique scopes, inverse witness W=N/3 and every physical row exactly1 (for d7 witness from direct comparator only).
|control|d|N|pins/free|leaf rank|leaf evaluations|count|W|
|---|---:|---:|---:|---:|---:|---:|---:|
|m2|6|210|2/2|2|4|12|70|
|m4|12|378|4/4|4|16|128|126|
|m6|18|546|6/6|6|64|1344|182|
|d5|5|210|0/0|5|32|6|70|
|d7|7|441|0/0|7|0|UNKNOWN (direct8)|147 direct|
Direct phase costs 64,4096,262144,32,128. Detector plane/pair/optional split tests paths (1,2,0),(15,6,84),(45,10,276); complete (65,0,0),(266,0,0). Count and backfill exact, not a generic runtime claim. Path residual itself has polynomial transfer matrix; uniform capped enumeration isolates nonlinear compression. Prior Graph proof of polar-kernel saturation, native rank-one/two detector and exact projected-kernel split supplies the general method. This finite replay does not establish favorable modes in generic raw or high-girth fixed-gap instances.

## Appendix: detector and measured trace

```javascript

const parity=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
const unit=d=>Array.from({length:d},(_,i)=>1<<i);
const af=(n,c=0)=>({n,c});
const xor=(a,b)=>af(a.n^b.n,a.c^b.c);
const ev=(a,x)=>a.c^parity(a.n&x);
const triple=r=>[r.a,r.b,af(r.a.n^r.b.n,1^r.a.c^r.b.c)];
const test=(r,x)=>ev(r.a,x)&ev(r.b,x);
const mk=(a,b)=>({a,b});
function wedge(a,b,d){let w=0n,k=0;for(let i=0;i<d;i++)for(let j=i+1;j<d;j++,k++)if(((a>>i&1)&(b>>j&1))^((b>>i&1)&(a>>j&1)))w|=1n<<BigInt(k);return w}
function poly(r,d){return {p:wedge(r.a.n,r.b.n,d),l:(r.a.n&r.b.n)^(r.a.c?r.b.n:0)^(r.b.c?r.a.n:0),c:r.a.c&r.b.c}}
const px=(a,b)=>({p:a.p^b.p,l:a.l^b.l,c:a.c^b.c});
function pv(q,x,d){let r=q.c^parity(q.l&x),k=0;for(let i=0;i<d;i++)for(let j=i+1;j<d;j++,k++)if((x>>i&1)&&(x>>j&1))r^=Number(q.p>>BigInt(k)&1n);return r}
function lin(eq,d){let M=new Map;for(let [a,c]of eq){let x=a|(c<<d);for(let j=d-1;j>=0;j--)if(x>>j&1){if(M.has(j))x^=M.get(j);else{M.set(j,x);break}}if((x&((1<<d)-1))===0&&(x>>d&1))return null}
 let o=0;for(let j=0;j<d;j++)if(M.has(j)){let x=M.get(j);if(parity(x&o)^(x>>d&1))o|=1<<j;}
 let B=[];for(let j=0;j<d;j++)if(!M.has(j)){let v=1<<j;for(let i=0;i<d;i++)if(M.has(i)&&parity(M.get(i)&v))v|=1<<i;B.push(v)}
 return {o,B,rank:M.size};}
const xat=(o,B,x)=>B.reduce((s,v,i)=>s^((x>>i&1)?v:0),o);
function acomp(a,o,B){return af(B.reduce((s,v,i)=>s|(parity(a.n&v)<<i),0),ev(a,o))}
const compose=(rows,o,B)=>rows.map(r=>mk(acomp(r.a,o,B),acomp(r.b,o,B)));
function getPolarBasis(rows,d){let basis=[],rels=[];for(let r of rows){let q=poly(r,d);for(let b of basis)if((q.p^b.p)<q.p)q=px(q,b);if(q.p){basis.push(q);basis.sort((a,b)=>a.p>b.p?-1:1)}else rels.push(q)}return {basis,rels}}
function getPre(F,basis){let q={p:F,l:0,c:0};let acc={p:0n,l:0,c:0};for(let b of basis)if((q.p^b.p)<q.p){q.p^=b.p;acc=px(acc,b)}return q.p?null:acc}
function cont(r,v){return (parity(r.a.n&v)?r.b.n:0)^(parity(r.b.n&v)?r.a.n:0)}
function basis(xs){let b=[],a=[];for(let q of xs){let x=q;for(let j of a)x=Math.min(x,x^j);if(x){b.push(q);a.push(x);a.sort((x,y)=>y-x)}}return b}
function rowParts(rows,d){let n=rows.length,par=Array.from({length:n},(_,i)=>i),root=x=>par[x]===x?x:(par[x]=root(par[x])),join=(a,b)=>{a=root(a);b=root(b);if(a!==b)par[a]=b};
 let bs=[],own=[],piv=[];for(let i=0;i<n;i++)for(let a of [rows[i].a.n,rows[i].b.n]){let x=a,s=0;for(let z of piv)if((x^z.x)<x){x^=z.x;s^=z.s;}if(x){let j=bs.length;piv.push({x,s:s^(1<<j)});piv.sort((a,b)=>b.x-a.x);bs.push(a);own.push(i);}else for(let j=0;j<bs.length;j++)if(s>>j&1)join(i,own[j]);}
 let g={};for(let i=0;i<n;i++)(g[root(i)]??=[]).push(i);return Object.values(g);}
function mode(rows,d,a,b,v,alpha=0,beta=0){ // f=(a+alpha)(b+beta), mode a=1+alpha,b=1+beta.
 let plane=new Set([0,a,b,a^b]);if(parity((a|0)&v)||parity(b&v)||rows.some(r=>!plane.has(cont(r,v))))return null;
 let xo=lin([[a,1^alpha],[b,1^beta]],d).o;
 let out=rows.map(r=>{let u=cont(r,v);if(!u)return r;let t=triple(r),c=t.find(x=>x.n===u),p=t.find(x=>parity(x.n&v));if(!c||!p)throw Error("row map");if(!ev(c,xo))return r;let o=c.n===a?af(b,beta):af(a,alpha);if(!ev(o,xo)||o.n===c.n)throw Error("mode");return mk(c,xor(p,o));});
 let inv=x=>x^(((parity(a&x)^alpha)&(parity(b&x)^beta))?v:0);
 return {out,inv,a,b,v,alpha,beta};
}
function detector(rows,d,stats){let {basis:PB}=getPolarBasis(rows,d),dict=[...new Set(rows.flatMap(r=>triple(r).map(a=>a.n)))].sort((a,b)=>a-b);
 // rank one pair shortcut first, deterministic sorted lines and row order.
 for(let ell of dict){let lists=[[],[]];for(let i=0;i<rows.length;i++){let a=triple(rows[i]).find(x=>x.n===ell);if(a)lists[a.c].push(i);}
 for(let i of lists[0])for(let j of lists[1]){stats.pairTests++;let w0=lin([[ell,1]],d).o,ker=lin([[ell,0]],d).B,eq=[[ell,0]];for(let r of rows)for(let w of ker)eq.push([cont(r,w),0]);eq.push([cont(rows[i],w0),1],[cont(rows[j],w0),1]);let S=lin(eq,d);if(!S)continue;let v=S.o,p=triple(rows[i]).find(x=>parity(x.n&v)).n,q=triple(rows[j]).find(x=>parity(x.n&v)).n,h=p^q;if(!h||h===ell)throw Error("missed saturation");let M=mode(rows,d,ell,h,v);if(!M)throw Error("not mode");stats.mode="rank1";return M;}}
 let seen=new Set;for(let i=0;i<dict.length;i++)for(let j=i+1;j<dict.length;j++){let a=dict[i],b=dict[j],key=[a,b,a^b].sort((x,y)=>x-y).join(',');if(seen.has(key))continue;seen.add(key);stats.planeTests++;let F=wedge(a,b,d),q=getPre(F,PB);if(!q)continue;let ker=lin([[a,0],[b,0]],d).B,eq=[[a,0],[b,0]];for(let r of rows)for(let w of ker)eq.push([cont(r,w),0]);let K=lin(eq,d).B;for(let v of K)if(pv(q,v,d)^q.c){let M=mode(rows,d,a,b,v);if(!M)throw Error("bad rank2");stats.mode="rank2";return M;}}
 return null;
}
function findSplitSmall(rows,d,stats){if(d>7)return null; // finite comparator only; theorem uses polynomial projected-kernel solver.
 for(let v=1;v<1<<d;v++){let C=basis(rows.map(r=>cont(r,v)));if(!C.length||C.length>2)continue;let a=C[0],possible=C.length===2?[C[1]]:Array.from({length:(1<<d)-1},(_,i)=>i+1).filter(h=>h!==a&&!parity(h&v));for(let b of possible)for(let alpha=0;alpha<2;alpha++)for(let beta=0;beta<2;beta++){stats.splitTests++;let M=mode(rows,d,a,b,v,alpha,beta);if(M&&rowParts(M.out,d).length>1)return M;}}
 return null;
}
function run(rows,d,cap,stats,depth=0){if(depth>100)throw Error("loop");let startd=d;let chain=[],factor=1n;function undo(x){for(let j=chain.length-1;j>=0;j--)x=chain[j](x);return x}
 while(true){let {basis:PB,rels}=getPolarBasis(rows,d),eq=rels.filter(q=>q.l||q.c).map(q=>[q.l,q.c]);if(eq.length){let L=lin(eq,d);if(!L)return {count:0n,w:null};if(L.rank===0)throw Error("affine relation ineffective");stats.pins+=L.rank;stats.trace.push({aff:[d,L.B.length]});let o=L.o,B=L.B;chain.push(x=>xat(o,B,x));rows=compose(rows,o,B);d=B.length;continue;}
 rows=rows.filter(r=>poly(r,d).p!==0n); // all affine testers zero after saturation.
 if(!rows.length){factor*=1n<<BigInt(d);stats.free+=d;return {count:factor,w:undo(0)}}
 let active=basis(rows.flatMap(r=>[r.a.n,r.b.n])),k=active.length;
 if(k<d){let B=active.map((_,i)=>lin(active.map((n,j)=>[n,+(i===j)]),d).o),old=d;factor*=1n<<BigInt(d-k);stats.free+=d-k;stats.trace.push({free:[d,k]});chain.push(x=>xat(0,B,x));rows=compose(rows,0,B);d=k;continue;}
 let parts=rowParts(rows,d);if(parts.length>1){stats.splits++;stats.trace.push({split:parts.map(g=>basis(g.flatMap(i=>[rows[i].a.n,rows[i].b.n])).length)});let bs=[],sizes=[];for(let part of parts){let x=basis(part.flatMap(i=>[rows[i].a.n,rows[i].b.n]));sizes.push(x.length);bs.push(...x);}if(bs.length!==d)throw Error("bad split");
 let V=bs.map((_,i)=>lin(bs.map((n,j)=>[n,+(i===j)]),d).o),w=0,off=0,ct=factor;
 for(let j=0;j<parts.length;j++){let B=V.slice(off,off+sizes[j]),res=run(compose(parts[j].map(i=>rows[i]),0,B),sizes[j],cap,stats,depth+1);if(res.count===null)return {count:null,w:null};ct*=res.count;if(!ct)return {count:0n,w:null};w|=res.w<<off;off+=sizes[j];}
 return {count:ct,w:undo(xat(0,V,w))};}
 let M=detector(rows,d,stats);if(M){stats.shears++;stats.trace.push({pinMode:stats.mode,d,a:M.a,b:M.b,v:M.v});chain.push(M.inv);rows=M.out;continue;}
 // Small finite verified split comparator after pin search; this replay does not implement polynomial row-partition oracle.
 let T=findSplitSmall(rows,d,stats);if(T){stats.splitShears++;stats.trace.push({splitMode:d,a:T.a,b:T.b,v:T.v});chain.push(T.inv);rows=T.out;continue;}
 stats.leafMax=Math.max(stats.leafMax,d);if(d>cap){stats.trace.push({cap:d});return {count:null,w:null};}
 let count=0n,w=null;for(let x=0;x<1<<d;x++){stats.enumerated++;if(rows.every(r=>!test(r,x))){count++;if(w===null)w=x;}}
 return {count:count*factor,w:w===null?null:undo(w)};
 }
}
function direct(rows,d){let c=0n,w=null;for(let x=0;x<1<<d;x++)if(rows.every(r=>!test(r,x))){c++;if(w===null)w=x;}return {c,w}}
function stats(){return {pins:0,free:0,shears:0,splits:0,splitShears:0,planeTests:0,pairTests:0,splitTests:0,enumerated:0,leafMax:0,trace:[]}}
return {af,mk,test,run,direct,stats};

```

```json
[
  {
    "m": 2,
    "d": 6,
    "r": {
      "count": "12",
      "w": 0
    },
    "br": {
      "c": "12",
      "w": 0
    },
    "st": {
      "pins": 2,
      "free": 2,
      "shears": 2,
      "splits": 0,
      "splitShears": 0,
      "planeTests": 1,
      "pairTests": 2,
      "splitTests": 0,
      "enumerated": 4,
      "leafMax": 2,
      "trace": [
        {
          "pinMode": "rank1",
          "d": 6,
          "a": 1,
          "b": 6,
          "v": 6
        },
        {
          "aff": [
            6,
            5
          ]
        },
        {
          "free": [
            5,
            4
          ]
        },
        {
          "pinMode": "rank1",
          "d": 4,
          "a": 2,
          "b": 9,
          "v": 9
        },
        {
          "aff": [
            4,
            3
          ]
        },
        {
          "free": [
            3,
            2
          ]
        }
      ],
      "mode": "rank1"
    },
    "physical": {
      "N": 210,
      "R": 210,
      "unique": 210,
      "degree3": true,
      "proper": true,
      "connected": true,
      "W": 70,
      "bad": 0
    }
  },
  {
    "m": 4,
    "d": 12,
    "r": {
      "count": "128",
      "w": 0
    },
    "br": {
      "c": "128",
      "w": 0
    },
    "st": {
      "pins": 4,
      "free": 4,
      "shears": 4,
      "splits": 0,
      "splitShears": 0,
      "planeTests": 15,
      "pairTests": 6,
      "splitTests": 84,
      "enumerated": 16,
      "leafMax": 4,
      "trace": [
        {
          "pinMode": "rank1",
          "d": 12,
          "a": 1,
          "b": 6,
          "v": 6
        },
        {
          "aff": [
            12,
            11
          ]
        },
        {
          "free": [
            11,
            10
          ]
        },
        {
          "pinMode": "rank1",
          "d": 10,
          "a": 2,
          "b": 9,
          "v": 9
        },
        {
          "aff": [
            10,
            9
          ]
        },
        {
          "free": [
            9,
            8
          ]
        },
        {
          "pinMode": "rank1",
          "d": 8,
          "a": 4,
          "b": 24,
          "v": 24
        },
        {
          "aff": [
            8,
            7
          ]
        },
        {
          "free": [
            7,
            6
          ]
        },
        {
          "pinMode": "rank1",
          "d": 6,
          "a": 8,
          "b": 48,
          "v": 48
        },
        {
          "aff": [
            6,
            5
          ]
        },
        {
          "free": [
            5,
            4
          ]
        }
      ],
      "mode": "rank1"
    },
    "physical": {
      "N": 378,
      "R": 378,
      "unique": 378,
      "degree3": true,
      "proper": true,
      "connected": true,
      "W": 126,
      "bad": 0
    }
  },
  {
    "m": 6,
    "d": 18,
    "r": {
      "count": "1344",
      "w": 0
    },
    "br": {
      "c": "1344",
      "w": 0
    },
    "st": {
      "pins": 6,
      "free": 6,
      "shears": 6,
      "splits": 0,
      "splitShears": 0,
      "planeTests": 45,
      "pairTests": 10,
      "splitTests": 276,
      "enumerated": 64,
      "leafMax": 6,
      "trace": [
        {
          "pinMode": "rank1",
          "d": 18,
          "a": 1,
          "b": 6,
          "v": 6
        },
        {
          "aff": [
            18,
            17
          ]
        },
        {
          "free": [
            17,
            16
          ]
        },
        {
          "pinMode": "rank1",
          "d": 16,
          "a": 2,
          "b": 9,
          "v": 9
        },
        {
          "aff": [
            16,
            15
          ]
        },
        {
          "free": [
            15,
            14
          ]
        },
        {
          "pinMode": "rank1",
          "d": 14,
          "a": 4,
          "b": 24,
          "v": 24
        },
        {
          "aff": [
            14,
            13
          ]
        },
        {
          "free": [
            13,
            12
          ]
        },
        {
          "pinMode": "rank1",
          "d": 12,
          "a": 8,
          "b": 48,
          "v": 48
        },
        {
          "aff": [
            12,
            11
          ]
        },
        {
          "free": [
            11,
            10
          ]
        },
        {
          "pinMode": "rank1",
          "d": 10,
          "a": 16,
          "b": 96,
          "v": 96
        },
        {
          "aff": [
            10,
            9
          ]
        },
        {
          "free": [
            9,
            8
          ]
        },
        {
          "pinMode": "rank1",
          "d": 8,
          "a": 32,
          "b": 192,
          "v": 192
        },
        {
          "aff": [
            8,
            7
          ]
        },
        {
          "free": [
            7,
            6
          ]
        }
      ],
      "mode": "rank1"
    },
    "physical": {
      "N": 546,
      "R": 546,
      "unique": 546,
      "degree3": true,
      "proper": true,
      "connected": true,
      "W": 182,
      "bad": 0
    }
  },
  {
    "d": 5,
    "r": {
      "count": "6",
      "w": 15
    },
    "br": {
      "c": "6",
      "w": 15
    },
    "st": {
      "pins": 0,
      "free": 0,
      "shears": 0,
      "splits": 0,
      "splitShears": 0,
      "planeTests": 65,
      "pairTests": 0,
      "splitTests": 0,
      "enumerated": 32,
      "leafMax": 5,
      "trace": []
    },
    "physical": {
      "N": 210,
      "R": 210,
      "unique": 210,
      "degree3": true,
      "proper": true,
      "connected": true,
      "W": 70,
      "bad": 0
    }
  },
  {
    "d": 7,
    "r": {
      "count": null,
      "w": null
    },
    "br": {
      "c": "8",
      "w": 63
    },
    "st": {
      "pins": 0,
      "free": 0,
      "shears": 0,
      "splits": 0,
      "splitShears": 0,
      "planeTests": 266,
      "pairTests": 0,
      "splitTests": 0,
      "enumerated": 0,
      "leafMax": 7,
      "trace": [
        {
          "cap": 7
        }
      ]
    },
    "physical": {
      "N": 441,
      "R": 441,
      "unique": 441,
      "degree3": true,
      "proper": true,
      "connected": true,
      "W": 147,
      "bad": 0
    }
  }
]
```
