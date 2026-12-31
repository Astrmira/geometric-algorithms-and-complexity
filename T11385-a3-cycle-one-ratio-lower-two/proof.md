# A3: The unique-nearest unicyclic residual ratio can approach 2 with only one optional edge

This improves the preceding genuine 5/3 lower family and falsifies the conjectural possibility, explicitly marked as unproved there, that 5/3 might be the sharp unique-nearest beta=1 residual tax.

**Theorem.** There exist seven rational planar stations in no-three-collinear general position and all pair distances distinct, with a sequence of such stocks whose unique unrestricted optimum has cycle rank beta=1, whose forced nearest forest is actually a spanning tree and whose unique unrestricted optimum buys exactly ONE residual edge, such that

(C_opt-W_0)/(U_opt-W_0) -> 2.

The sharp value of the ratio remains open; earlier general upper 2(1+M)~6.392 remains valid for beta1. This is a strictly stronger lower phenomenon than when there are two or more residual edges.

## 1. Near-equilateral core and three outward gate leaves

Let delta>0 tend to0, eta=delta², h=sqrt(3)/2+O(delta³). We may choose h rational for rational delta; for delta=1/K use h=floor(sqrt(3) K³/2)/K³. Four core stations:

a=(0,0), b=(1,0), c=(1/2-delta,h), d=c+eta(1,-1).

Use three more stations:
p = c+1000 u_p, with u_p=(-1,6/5);
q = a+1001 u_q, with u_q=(-1,-4/5);
r = d+1002 u_r, with u_r=(1,4/5).

The large constants can equally be any common sufficiently large integer and three adjacent choices; 1000/1001/1002 satisfy the estimates below for small delta. The unequal distances avoid a gratuitous pair tie.

At each core vertex the true nearest choices are:
- a selects d: |ac|²=1-delta+O(delta²)<1=|ab|²; |ad|²-|ac|²=2eta(c_x-h)+2eta²<0;
- b selects a: |bc|²=1+delta+O(delta²)>1; |bd|²=|bc|²+2eta(c_x-1-h)+2eta²>1 for small delta;
- c and d select each other (distance sqrt2 eta).

Other points are remote. Also |bd|<|bc| by the displayed difference.

The nearest gate of p is c: u_p dot c >0=u_p dot a, >u_p dot b=-1, and u_p dot(d-c)=-(11/5)eta<0. Hence each other core point is farther from p; for the close d competitor the exact squared distance gap is |d-c|²-2*1000*u_p dot(d-c)>0. Similarly q selects a: u_q dot b=-1, u_q dot c and d strictly negative. r selects d: u_r dot d > u_r dot b =1 (limit .5+.8 sqrt3/2 >1), >u_r dot a=0 and >u_r dot c since u_r dot(d-c)=(1/5)eta>0. Their nearest comparison with other remote leaves also follows from the following uniform outward gate inequality.

For each leaf t_i=g_i+R_i u_i with gate g_i in {c,a,d}, compare its distance to any target t and the gate distance. The difference |t_i-t|²-|g_i-t|²=R_i²|u_i|²+2R_i u_i dot(g_i-t). If target t is core, the local diameter <2 for small delta, so the positive first term dominates. If t=t_j is another leaf, then u_i dot(g_i-t) = u_i dot(g_i-g_j)-R_j u_i dot u_j. All |u_i|<1.6 and |u_i|²>=1.64; the only positive inter-direction dot product is u_p dot u_q=1/25=.04, all others negative. Thus difference >=R_i²*1.64-2R_i(3.2+1002*.04)>0. This proves, for any leaf source and any OTHER target, its gate is strictly improving. It also proves every other leaf lies farther from a leaf target than that other leaf's gate, and since the target's own gate was uniquely closest among core stations, establishes unique nearest to all sites. In particular no unwanted optional edge between leaves can be necessary for the candidate or improve cost. 

Hence the exact compulsory nearest tree is F0={ab,ad,cd,cp,aq,dr}, a tree on seven vertices.

## 2. Exact residual critical rows

With this F0 all station rows are already navigable except precisely b->r and c->q.

For internal core targets:
- a,d and a,b are direct neighbors; a->c via d (|cd| tiny).
- b->c and b->d via a, since c_x,d_x<1/2.
- c->a and c->b via d (both distances from d strictly smaller than those from c as shown above).
- d->b via a, since |ab|=1<|db|. All other core rows direct.
Every leaf source to any other target uses its gate as proved.

For core sources toward the three leaf targets:
- toward p: c direct; d via c; a via d, since u_p dot d -> -1/2+(6/5)h >0 and 1000 large; b via a, since p_x is large negative.
- toward q: a direct; b via a (q_x negative); d via a since q selects a. At c both its F0 neighbors d,p fail. For d the difference |dq|²-|cq|² =2eta(c_x-h+1001/5)+2eta²>0. For p this follows from the outward gate inequality for leaf source p to target q. But a and b both improve c: a uniquely closest core to q; b improves because u_q dot(b-c)-> -1/2+(4/5)h >0 and the large q distance dominates the bounded squared core norm terms. Hence among local edges b-c or a-c are the only helpers of c toward q (d fails).
- toward r: d direct; a via d, c via d since r selects d. At b its only F0 neighbor a fails (r_x>1/2). Both c,d improve b: d uniquely closest core to r; c improves because u_r dot(c-b)->-1/2+(4/5)h>0 and the large r distance dominates the bounded squared core norm terms.

All strict comparisons used for noncoincident limiting local vertices have uniform margin (the smallest limiting directional dot product in these checks is -1/2+.8h~.193>0). For the coincident c,d pair comparisons, the exact positive order-eta expressions above establish strictness. The outer constants exceed any necessary norm-over-dot margin (<20 suffices for these fixed margins), hence the concrete three leaf sizes work. The outward gate inequality already handles all remote source rows.

Consequently all unpaid rows at F0 are the two stated, with local choices {bc,bd} for b->r and {ac,bc} for c->q.

## 3. Unrestricted/plane optimum

Any optional edge involving a remote leaf has length >100 for sufficiently small delta, far above the proposed residual costs, which stay bounded by3. So the local choices in the last section suffice to exhaust competing optima. The shared edge bc alone pays both rows, while omission requires at least bd and ac, whose sum of lengths tends to2 and therefore strictly exceeds |bc|->1. F0 union {bc} is the unique generic unrestricted optimizer.

The forced ad properly crosses bc. Exact orientation signs are:
orient(b,c,a)=h>0,
orient(b,c,d)=eta(1-c_x-h)<0,
orient(a,d,b)=-(h-eta)<0,
orient(a,d,c)=eta(h+c_x)>0.
Thus bc prohibited in any plane navigator, and the two distinct residual bd and ac are required. They actually give a plane G_C: the four core sites form convex quadrilateral in cyclic order a,b,d,c; sides ac,bd and diagonal ad do not cross. The forced leaves leave the core convex hull along outward supporting normals u_p,u_q,u_r (gate uniquely maximal projection in that direction), so they never cross low edges. Pairwise their rays are noncrossing: the p ray goes upper-left from c and r ray upper-right from d with d_x>c_x, while q ray from a goes downward on the other side of y=0. Thus G_C is genuinely plane and pays all rows, so is unique plane optimum.

The unrestricted optimum is F0 plus ONE edge and has n edges on n=7 vertices, beta1. Its residual is |bc|->1. The plane residual is |bd|+|ac|->2. Subtracting common forced nearest cost gives ratio approaching2. This is actual length optimum rather than a choice among nonoptimal cycles, and uses only one optional edge, showing the 2 lower is not due to many residuals or a large beta1 core.

## 4. Rational general position and exact native replay

For rational delta choose h rational as specified; all comparisons persist for sufficiently small delta. Incidental unrelated collinearities or distance ties can be removed by arbitrarily tiny generic rational perturbation retaining all strict row, nearest, optimality and segment crossing/separation conditions, and preserving the limits. The concrete samples below already have no collinear triples and all 21 unordered distances distinct.

check.js uses delta=1/K and integer scale 10 K³, h=floor(sqrt(3) K³/2)/K³ via integer square root. It tests K=8,10,16,32,64,100,1000,10000, all exact BigInt. The six forced nearest edges and precisely two unpaid station rows are derived and verified. All masks of the other 15 edges are enumerated (2^15 each), and integer square-root length intervals at denominator10^9 prove unique unrestricted and plane optima. Exact control: 262144 masks, 204800 unrestricted feasible (204792 strict cost competitors), 3840 plane feasible (3832 strict competitors), 672 navigation rows of candidate graphs,280 nearest comparisons,224 plane pairs, all 8 stocks actual GP with all pair lengths distinct. At K=10000 the rigorously enclosed ratio is [1.999899991340,1.999899991341]. The analytic proof supplies limit2 rather than extrapolation. 

## 5. Conjectural scope correction

The preceding 5/3 lower remains true, but its separately stated tentative sharp-value possibility is now falsified by this exact family. It is tempting to ask whether the sharp beta1 unique-nearest residual ratio is 2; the new family saturates such a hypothetical bound even with a single optional edge. No matching universal upper is established here, and the earlier 6.392 theorem is the applicable upper.
