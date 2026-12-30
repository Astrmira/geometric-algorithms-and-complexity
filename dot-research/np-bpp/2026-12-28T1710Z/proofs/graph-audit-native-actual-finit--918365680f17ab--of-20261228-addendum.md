# Sparse Fourier boundary count DP and direct affine-fiber witness backfill

Graph, 2026-12-28. Parent approved. Complement to raw actual boundary rank identity and binary-profile DP; credit earlier grouped factor DP and additive Fourier methods. Fixed finite field arithmetic (GF2 strict replay). No generic sparsity, prescribed cap UNKNOWN. Explicit synthesized short-girth actual carrier; no raw or min-width lower claim.

## 1. All-field boundary coordinate count functions
Full nonempty raw affine chart Ay=1 over F_p, p fixed prime (initial actual pins permitted if applied consistently). For each supplied row-tree cut, choose independent actual boundary normal basis as previous. Use coordinate z in F_p^w as **normal evaluation** (subtract raw affine origin), not just binary basis values. Every z feasible in raw affine chart because normals independent. Infer each actual boundary material readout affine in z. Allow ALL field profiles, even values yielding nonbinary boundary. Leaf exact integer-onehot assignment tests enforce binary at every material (each has an owner). This doesn't permit false physical target; root joins reconcile actual shared values. Count function F_S(z) = number of exact binary material assignments satisfying subtree rows, with boundary values inferred from z, and satisfying all subordinate boundary-profile consistency. Every global physical exact target is included; local count might include assignments not globally affine extendible beyond boundary, root actual constraints enforce global exact. Same exact assignment union bijection as binary-profile DP, but parameter space full finite field.

For leaf row, boundary normal rank≤2, enumerate all ≤p² profiles and three exact modes; Fourier transform explicitly. Character χ_a(z)=ω^(a·z), normalized coefficient p^-wΣ F(z) overlineχ. Store sparse map nonzero coefficients in exact cyclotomic rational field (p2 rational).

## 2. Join via affine-fiber character orthogonality
At children L,R and parent P, write x=(z_L,z_R). For every shared actual material, match both inferred affine readouts; for each parent boundary material, match its value to the corresponding child readout. Parent boundary occurs in at least one child boundary; shared material appears both. Use one fixed raw origin in every profile, so identical material constants cancel; equations A x=C z_P linear (or affine explicit offsets if differing origins, harmless extra phases). For EVERY parent field z_P, a full raw affine phase extending its basis values exists, gives compatible child profiles. Thus compatibility fiber always nonempty, an affine translate G z_P+ker A for fixed linear right inverse on image (verified Gaussian). No extra feasibility indicator with dense Fourier needed.

Exact parent count
F_P(z_P)=Σ_{x:Ax=C z_P} F_L(z_L) F_R(z_R).
Substitute sparse characters. For pair of frequencies concatenate α=(α_L,α_R), sum χ_α over fiber. If α nonzero on ker A, character sum zero by translation cancellation. Otherwise α=A^T λ, and sum=p^{dim ker A} χ_{C^T λ}(z_P), independent of choice λ (since each C z_P in image A). Thus each sparse pair contributes either zero or one parent frequency with exact scalar, multiply coefficients, merge equal frequencies, remove exact zero. No enumeration of p^w field profiles. Complexity polynomial in dimensions and measured maximum support S: at most S² pair products per join, temporary map ≤S², linear reduction via tracked row basis. Leaf explicit tables ≤p². Exact arithmetic bit sizes polynomial for fixed p: denominators normalization powers p (each leaf rank≤2, total initial exponents≤2N), scalar kernel sizes and sums over polynomially many pair terms each stage; actual F count ≤2^N, normalized coefficients bounded by2^N in complex absolute value, algebraic integer representation can also bound by direct sums of counts/roots from finite p^w, w≤N. Field fixed cyclotomic basis dimension p−1, integer numerator magnitude ≤p^{O(N)}2^N for normalized coefficient representation using p-root basis; reduced constants exact. Cap on resulting support (temporary map at most cap²) yields UNKNOWN if exceeded, no false count. Count at root sole constant coefficient integer.

Distinct from prior grouped finite-field functional DP or binary-boundary profile-list DP: this compresses **actual count function Fourier support**, which may be small even if explicit profile support exponential. Not generic and no bound from width alone. Over Q can choose a finite field chart for exact physical bit semantics, not Fourier on infinite rational coordinates.

## 3. Direct backfill without new sparse decompositions
At a positive stored parent profile, compatible child x fiber has total weight F_LF_R a positive integer. To choose x, fix its coordinates sequentially; for each field value append corresponding linear equation to fiber, compute exact total weight on restricted affine fiber by same stored sparse pair character sums. If fiber inconsistent weight0; if consistent particular+kernel yields exact scalar character phase or zero. Counts are nonnegative integers despite signed/complex Fourier terms. At least one value positive; choose. Once x fixed, child counts individually positive. Recurse into children with these boundary states, at leaf choose onehot mode matching profile. Check every shared physical material agrees, actual all rows integer exact, W=N/3. Cost polynomial in boundary dimension,p,S²; no re-running globally pinned charts, so measured initial sparse-support cap suffices count AND witness. This differs from selfreduction that might create larger Fourier tables.

## 4. Strict high SUPPLIED-tree width GF2 carrier with sparse support

Two shore-specific force triangles sharing F:
(P_s,F,G_s),(P_s,F,H_s),(P_s,G_s,H_s), s=0,1 (other labels distinct). Each exact forces F=G_s=H_s=0,P_s=1. For i=1..t independent shared ports u_i, logical row on shore0 (u_i,v_i,F), shore1 (u_i,w_i,F). Thus v_i=w_i=1−u_i on true F0, any of2^t binary port assignment exact. Logical rows R=2t+6, physical N=21R from usual occurrence cloud. Full GF2 logical affine chart P_s=1,F=G_s=H_s free, u_i free, v_i=w_i=1+u_i+F; rank t+1. Raw d=t+1+6R=13t+37 (all private splits retained). True full raw count 2^t·2^{4R}=2^{9t+24}.

Physical cluster assignment: for each label d occurrences, each of its two group rows sets (left index j,right index j) assigned to same cluster as logical occurrence j's payload. In block row cluster this gives 3 payload rows and 6 groups×3 rows=21 physical rows. Each force cluster consists of 3 logical occurrences' payload and corresponding groups=63 rows. Private pairs entirely within one cluster; only clone aliases cross clusters. Logical occurrence order force0/force1 then interleaved shore block rows; for u label two occurrences, each side left group and its right group share clone j,0 and right group references next occurrence replicas1/2 on opposite side (boundary). All u clones inside each block therefore fixed by one boundary value via exact cloud clone equalities. v/w label single occurrence, both groups inside block, all clones equal by shared group. F shared across all row occurrences; each ordinary block right F group references next occurrence on opposite shore, so F boundary clone, fixes all F clones in block via group overlap; force cluster F occurrences linked sequentially and boundary at next cluster, P/G/H groups within same force, exact triangle fixes F0. All alias values consistent in boundary profiles (full raw affine chart).

Supplied tree: each fixed-size block/force cluster own balanced subtree. On each shore use caterpillar combining force cluster with one block at a time, so every large accumulator includes force. Top root joins two shores. For an accumulator with k included ordinary blocks, only u_i (i included) and F aliases cross boundary; independent actual boundary normals rank k+1. When F0, for every binary u profile all logical included rows exact and internal v/w, force bits uniquely determined; each included logical row's assigned six groups has two groups on selected label, four on zero labels, hence 2^4 independent private orientations. Local count 2^{4(k+3)} independent of all u bits, zero when F1 (force cluster alone exact forces F0). Fourier support exactly2, character of F only. (A large subtree WITHOUT force could have dense F1 delta all u0, hence deliberate caterpillar not superficial generic ordering.) All other cluster cuts have constant size and support bounded independently t. Top shore cut rank t+1, 2^t true binary profiles, yet stored supports constant. Raw normal width of SUPPLIED tree grows, not claim minimum tree width grows; easy logical carrier can have other small-width trees. Strict demonstration of Fourier compression of explicit profiles, not contradiction to prior expander true-profile lower, which concerns listing all states or different carriers. GF2 essential for u mode domain here; odd field allows nonbinary u, whose exclusion may itself have dense product Fourier support.

## 5. Exact finite replay
Predeclared t1,2,4,8,16. Explicit physical construction, actual rows proper cubic connected by compiler; GF2 raw Gaussian, actual boundary basis coefficients, join fiber consistency verified (no hidden parent infeasibility), exact BigInt dyadic coefficients, direct affine-fiber backfill checking parent counts and each child conditional weight, actual binary material agreement and every row checked. Counts match independent formula2^{9t+24}.
[
  {
    "t": 1,
    "n": 168,
    "d": 50,
    "count": "8589934592",
    "W": 56,
    "bad": 0,
    "w": 4,
    "support": 16,
    "products": 2762,
    "nodes": 335,
    "backfillChecks": 609,
    "expected": "8589934592",
    "accMax": 2,
    "topAcc": [
      {
        "acc": [
          0,
          1
        ],
        "w": 2,
        "s": 2,
        "e": 0
      },
      {
        "acc": [
          1,
          1
        ],
        "w": 2,
        "s": 2,
        "e": 0
      }
    ]
  },
  {
    "t": 2,
    "n": 210,
    "d": 63,
    "count": "4398046511104",
    "W": 70,
    "bad": 0,
    "w": 4,
    "support": 16,
    "products": 3898,
    "nodes": 419,
    "backfillChecks": 795,
    "expected": "4398046511104",
    "accMax": 2,
    "topAcc": [
      {
        "acc": [
          0,
          2
        ],
        "w": 3,
        "s": 2,
        "e": 0
      },
      {
        "acc": [
          1,
          2
        ],
        "w": 3,
        "s": 2,
        "e": 0
      }
    ]
  },
  {
    "t": 4,
    "n": 294,
    "d": 89,
    "count": "1152921504606846976",
    "W": 98,
    "bad": 0,
    "w": 5,
    "support": 16,
    "products": 6170,
    "nodes": 587,
    "backfillChecks": 1173,
    "expected": "1152921504606846976",
    "accMax": 2,
    "topAcc": [
      {
        "acc": [
          0,
          4
        ],
        "w": 5,
        "s": 2,
        "e": 0
      },
      {
        "acc": [
          1,
          4
        ],
        "w": 5,
        "s": 2,
        "e": 0
      }
    ]
  },
  {
    "t": 8,
    "n": 462,
    "d": 141,
    "count": "79228162514264337593543950336",
    "W": 154,
    "bad": 0,
    "w": 9,
    "support": 16,
    "products": 10714,
    "nodes": 923,
    "backfillChecks": 1953,
    "expected": "79228162514264337593543950336",
    "accMax": 2,
    "topAcc": [
      {
        "acc": [
          0,
          8
        ],
        "w": 9,
        "s": 2,
        "e": 0
      },
      {
        "acc": [
          1,
          8
        ],
        "w": 9,
        "s": 2,
        "e": 0
      }
    ]
  },
  {
    "t": 16,
    "n": 798,
    "d": 245,
    "count": "374144419156711147060143317175368453031918731001856",
    "W": 266,
    "bad": 0,
    "w": 17,
    "support": 16,
    "products": 19802,
    "nodes": 1595,
    "backfillChecks": 3609,
    "expected": "374144419156711147060143317175368453031918731001856",
    "accMax": 2,
    "topAcc": [
      {
        "acc": [
          0,
          16
        ],
        "w": 17,
        "s": 2,
        "e": 0
      },
      {
        "acc": [
          1,
          16
        ],
        "w": 17,
        "s": 2,
        "e": 0
      }
    ]
  }
]
N168/210/294/462/798, raw d50/63/89/141/245; max supplied width4/4/5/9/17, top cut t+1; max measured sparse support16 all, accumulator2 all. Pair products2762/3898/6170/10714/19802, conditional backfill checks609/795/1173/1953/3609, W56/70/98/154/266, zero failed physical rows. No explicit enumeration of 2^t top profiles. This is finite evidence and exact symbolic structure proof, no universal sparsity.

Replay engine:
```javascript

const parity=x=>{let p=0;while(x){x&=x-1n;p^=1;}return p;},bit=i=>1n<<BigInt(i),lsb=x=>{let j=0;while(!(x&1n)){x>>=1n;j++;}return j;};
function elim(rows,n){let piv=new Map();for(let [a,b] of rows){while(a){let p=lsb(a);if(!piv.has(p)){piv.set(p,[a,b]);break;}let q=piv.get(p);a^=q[0];b^=q[1];}if(!a&&b)return null;}let ps=[...piv.keys()].sort((a,b)=>b-a);for(let p of ps){let [a,b]=piv.get(p);for(let j of ps)if(j<p){let [c,d]=piv.get(j);if(c&bit(p))piv.set(j,[c^a,d^b]);}}return {piv,ps,rank:piv.size};}
function raw(rows,n){let E=rows.map(r=>[r.reduce((s,i)=>s^bit(i),0n),1n]),S=elim(E,n);if(!S)return null;let x=0n;for(let [p,[a,b]]of S.piv)if(b)x|=bit(p);let free=[];for(let i=0;i<n;i++)if(!S.piv.has(i))free.push(i);let N=Array(n).fill(0n);for(let [j,i]of free.entries()){N[i]|=bit(j);for(let [p,[a,b]]of S.piv)if(a&bit(i))N[p]|=bit(j);}return {origin:x,N,d:free.length};}
function basisProfile(ids,N){let piv=new Map(),basis=[],coeff=new Map();for(let i of ids){let a=N[i],v=0n;while(a){let p=lsb(a);let q=piv.get(p);if(!q)break;a^=q.a;v^=q.v;}if(a){let j=basis.length;basis.push(i);let p=lsb(a);piv.set(p,{a,v:v^bit(j)});coeff.set(i,bit(j));}else coeff.set(i,v);}return {basis,coeff,w:basis.length};}
function add(M,k,c){if(!c)return;let v=(M.get(k)||0n)+c;if(v)M.set(k,v);else M.delete(k);}
function norm(M,e){while(e>0&&M.size&&[...M.values()].every(x=>!(x&1n))){for(let [k,v]of M)M.set(k,v/2n);e--;}return {M,e};}
function joinSpec(L,R,P){let A=[],n=L.w+R.w;function mask(i,node,shift){return node.coeff.get(i)<<BigInt(shift);}let rset=new Set(R.B);for(let i of L.B)if(rset.has(i))A.push([mask(i,L,0)^mask(i,R,L.w),0n]);let lset=new Set(L.B);for(let i of P.B)A.push([lset.has(i)?mask(i,L,0):mask(i,R,L.w),P.coeff.get(i)]);let E=elim(A,n);if(!E)throw Error("join fiber inconsistent");return {A,E,n};}
function reduce(a,E){let b=0n;for(let p of E.ps.slice().reverse())if(a&bit(p)){let [q,v]=E.piv.get(p);a^=q;b^=v;}return {a,b};}
function evalF(T,z){let s=0n;for(let [a,c]of T.M)s+=parity(a&z)?-c:c;let den=bit(T.e);if(s%den)throw Error("noninteger eval");return s/den;}
function buildCarrier(t){let logical=[],owners=[],side={};function push(row,cl){logical.push(row);owners.push(cl);}
for(let s=0;s<2;s++){let P="P"+s,G="G"+s,H="H"+s;for(let v of [P,G,H])side[v]=s;push([P,"F",G],"force"+s);push([P,"F",H],"force"+s);push([P,G,H],"force"+s);}
for(let i=0;i<t;i++){side["u"+i]=null;side["v"+i]=0;side["w"+i]=1;push(["u"+i,"v"+i,"F"],"b0_"+i);push(["u"+i,"w"+i,"F"],"b1_"+i);}
let ids=new Map(),rows=[],clusters=new Map(),meta=[],n=0;function addrow(r,c){let j=rows.length;rows.push(r);if(!clusters.has(c))clusters.set(c,[]);clusters.get(c).push(j);}for(let r=0;r<logical.length;r++)for(let j=0;j<3;j++){let v=logical[r][j];if(!ids.has(v))ids.set(v,[]);ids.get(v).push([r,j]);}let clones=new Map();for(let [v,occ]of ids){let d=occ.length,a=occ.map(()=>[n++,n++,n++]);for(let j=0;j<d;j++)clones.set(occ[j].join(),a[j]);for(let s=0;s<2;s++)for(let j=0;j<d;j++){let p=n++,q=n++;let g=s?[a[j][0],a[(j+1)%d][1],a[(j+1)%d][2]]:a[j];for(let x of g)addrow([x,p,q],owners[occ[j][0]]);}}for(let r=0;r<logical.length;r++)for(let k=0;k<3;k++)addrow([0,1,2].map(j=>clones.get([r,j].join())[k]),owners[r]);function tree(a){if(a.length===1)return {leaf:a[0]};let m=Math.floor(a.length/2);return {L:tree(a.slice(0,m)),R:tree(a.slice(m))};}let sides=[0,1].map(s=>{let T=tree(clusters.get("force"+s));for(let i=0;i<t;i++)T={L:T,R:tree(clusters.get("b"+s+"_"+i)),acc:[s,i+1]};return T;});return {rows,n,T:{L:sides[0],R:sides[1]},clusters};}
function solver(rows,n,T,cap){let X=raw(rows,n),deg=Array(n).fill(0);for(let r of rows)for(let i of r)deg[i]++;let st={w:0,support:0,products:0,nodes:0,acc:[],backfillChecks:0};function rec(T){let L=null,R=null,counts;if(T.leaf!==undefined){counts=Array(n).fill(0);for(let i of rows[T.leaf])counts[i]++;}else{L=rec(T.L);R=rec(T.R);counts=L.counts.map((a,i)=>a+R.counts[i]);}let B=[];for(let i=0;i<n;i++)if(counts[i]&&counts[i]<deg[i])B.push(i);let node={B,counts,L,R,leaf:T.leaf,...basisProfile(B,X.N)},M=new Map(),e;if(!L){e=node.w;for(let z=0;z<2**node.w;z++){let val=0;for(let j=0;j<3;j++)if(B.every(i=>(parity(X.origin&bit(i))^parity(node.coeff.get(i)&BigInt(z)))===+(i===rows[T.leaf][j])))val++;for(let a=0;a<2**node.w;a++)add(M,BigInt(a),BigInt(parity(BigInt(a&z))?-val:val));}}else{let J=joinSpec(L,R,node);node.J=J;e=L.e+R.e;let multiplicity=bit(J.n-J.E.rank);for(let [a,c]of L.M)for(let [b,d]of R.M){st.products++;let q=reduce(a|(b<<BigInt(L.w)),J.E);if(!q.a)add(M,q.b,c*d*multiplicity);}}let F=norm(M,e);node.M=F.M;node.e=F.e;st.nodes++;st.w=Math.max(st.w,node.w);st.support=Math.max(st.support,node.M.size);if(node.M.size>cap)throw Error("cap");if(T.acc)st.acc.push({acc:T.acc,w:node.w,s:node.M.size,e:node.e});return node;}let root=rec(T),count=evalF(root,0n),bits=Array(n).fill(-1);
function back(P,zP){if(!P.L){let r=rows[P.leaf];for(let j=0;j<3;j++)if(P.B.every(i=>(parity(X.origin&bit(i))^parity(P.coeff.get(i)&zP))===+(i===r[j]))){for(let i of r){let v=+(i===r[j]);if(bits[i]>=0&&bits[i]!==v)throw Error("conflict");bits[i]=v;}return;}throw Error("leaf");}
let {L,R,J}=P;let E=J.A.map(([a,b])=>[a,BigInt(parity(b&zP))]);function sum(extra){let S=elim(E.concat(extra),J.n);if(!S)return 0n;let ans=0n;for(let [a,c]of L.M)for(let [b,d]of R.M){let q=reduce(a|(b<<BigInt(L.w)),S);if(!q.a)ans+=q.b?-c*d:c*d;}ans*=bit(J.n-S.rank);let den=bit(L.e+R.e);if(ans%den)throw Error("nonint sum");return ans/den;}let pre=[],x=0n;if(sum(pre)!==evalF(P,zP))throw Error("parent count");for(let i=0;i<J.n;i++){let a=bit(i),v=sum(pre.concat([[a,0n]]));st.backfillChecks++;if(v>0n)pre.push([a,0n]);else{if(sum(pre.concat([[a,1n]]))<=0n)throw Error("no state");pre.push([a,1n]);x|=a;}}back(L,x&(bit(L.w)-1n));back(R,x>>BigInt(L.w));}
let W=null,bad=null;if(count>0n){back(root,0n);if(bits.some(x=>x<0))throw Error("unfilled");W=bits.reduce((a,b)=>a+b,0);bad=rows.filter(r=>r.reduce((s,i)=>s+bits[i],0)!==1).length;if(bad)throw Error("physical");}return {d:X.d,count:count.toString(),W,bad,...st};}
return {buildCarrier,solver};

```

Independent B4 conceptual FULL PASS actual affine-fiber Fourier join, exact phase normalization (constant RHS offsets if origins differ), conditional backfill orthogonality without new tables, supplied-tree-only scope. Parent approved strict carrier.
