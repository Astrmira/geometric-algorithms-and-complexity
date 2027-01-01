# A3: genuinely missing-MST unicyclic length-optimal graphs already have sharp lower obstruction 2

## Statement

There exist rational strict-general-position eight-site planar stocks with unique nearest neighbors and unique unrestricted minimum-LENGTH navigation graph G*, of cycle rank β=1, such that the unique complete Euclidean MST T is not contained in G*. Nonetheless the ratio of the original plane versus unrestricted Euclidean total-LENGTH optima after subtracting W(T) tends to two:
                     (C_opt−W(T))/(U_opt−W(T)) → 2.
This is the genuinely missing-global-MST subclass, not the previously solved T-contained/one-extra case in T11385/T11455 and A3-MST-contained-cycle-block-sharp-two. It supplies a true lower obstruction within the precise class whose new upper is κ=(10+2sqrt(19))/3. We do not prove that 2 is its exact supremum.

## 1. Coordinates and mandatory/MST structures

Start from the already archived T11385-a3-cycle-one-ratio-lower-two near-equilateral configuration, recalling its strict comparisons. Write δ>0 small, η=δ², h=sqrt(3)/2+O(δ³), rational and positive (for δ=1/k take h=floor(sqrt(3)k³/2)/k³). Core
        a=(0,0), b=(1,0), c=(1/2−δ,h), d=c+η(1,−1),
and old three distinct remote gate leaves
        p=c+1000(−1,6/5), q=a+1001(−1,−4/5), r=d+1002(1,4/5).
The new eighth station is
                             b'=b+η(1,−2).
This small asymmetrically outward displacement deliberately removes old compulsory ab while forcing a different long cross edge.

The mandatory nearest pairs are exactly
                       F={ad,aq,bb',cd,cp,dr}.
The old choices a→d, c↔d, p→c, q→a, r→d remain strict: the old a−d vs a−c and c−d comparisons are unchanged; b' is at distance greater than one from a, and far from the close c,d pair. For remote leaf targets, the old strict margins favoring their own core gate over b (projections of u_p,u_q,u_r, plus finite positive far-gate margins from T11385) persist after b' approaches b. The new mutual pair b,b' is of distance sqrt(5)η, much less than all their other distances tending to positive constants. Strict nearest choices between any remote leaves are unchanged. Thus F consists of exactly two tree components, one with b,b', one with the other six stations (a,d,c,p,q,r).

By singleton-cut unique nearest minima all edges F are mandatory in every Euclidean MST. Every cross-component pair except ab has length strictly greater than one for small δ: old distances from b to c,d exceed one by first-order positive δ terms, b' differs from b by O(δ²) retaining those gaps, and |ab'|²=1+2η+5η²>1. Remote leaves remain far. Therefore the unique complete MST is
                               T=F∪{ab}.
Every other later strict inequality can be made simultaneous for rational sufficiently small δ. Any accidental collinearity, distance tie or cocircularity is removed by an arbitrarily small generic rational perturbation preserving the finite strict comparisons, geometric crossings/noncrossings and unique minimum cross edge. Choose perturbations vanishing fast enough relative to δ to preserve limits.

## 2. Three critical residual rows and actual candidate graphs

Use the old T11385 comparisons (strict and with stated leading margins). For b' versus b as seen from any target t,
      |b't|²−|bt|² = 2η(1,−2)·(b−t)+5η².
It is positive for t=c,d,p,r (for p and r their old outward directions have negative dot with (1,−2), so remote contributions reinforce positivity), and negative for t=q, because (1,−2)·u_q=3/5 and
                     (1,−2)·(b−q)=1−1001·3/5<0.
For q target, a is uniquely closest among the core, b is strictly closer than c, c closer than d (T11385), and now b' improves on b. Thus for the new b'→q row, its only improving LOCAL neighbor is a (including b and all a,b,c,d,b' candidates). Likewise b' is farther from r than b, leaving b→r's two local improving candidates c,d as in the old stock (a fails). For c→q the local improving candidates are now a,b,b' (d still fails). So the three relevant rows, restricting to actual local edges, force respectively:
                   b'→q: {ab'},
                   b→r : {bc,bd},
                   c→q : {ac,bc,b'c}.
Each is unpaid by F, and b'→q's unique local choice cannot pay the other two directed rows. Other possible remote optional edges have lengths >100 (uniform small δ), while all proposed residual costs below stay bounded by four, so remote purchases cannot occur in a global optimum. No classification of all other optional edges is necessary for the cost lower bound.

Actual candidate graphs:
                     G_U=F∪{ab',bc},
                     G_C=F∪{ab',bd,ac}.
They both strictly navigate all ordered station rows, as can be checked by the following direct continuation of the old T11385 two candidate proofs. The old graphs differ from these only by replacing compulsory ab by the two edges ab',bb'; the new point is b'. 
- For old sources/targets, only rows using ab need fresh checks. At a, toward b use b' (distance |bb'|≪1), and toward other old targets use the old p/q/r or core witnesses. At b, toward a,c,d,p in the unrestricted candidate use c: c→a distance<1, c is direct to itself, c−d tiny, p gate c. In the plane candidate use d instead: d−a<1, d close c and direct to d, and d strictly closer to p than b by the old positive u_p projection margin (versus u_p·b=−1). In both graphs b→q uses b' which is strictly closer to q; b→r paid by c or d as old.
- New source b': toward itself omitted, toward b and a direct, toward q use a, toward c,d,p,r use b (strict comparisons above). 
- New target b': b and a direct; d→a is strictly improving because a−b' remains shorter than d−b' by first-order δ gap; c→d strictly improving because the old c/d-to-b difference of order η survives the b' perturbation changing it by O(η²) (indeed d−c=η(1,−1)); remote leaves use their gates by the old uniform large-distance argument for any bounded core target.
- All other source-target rows keep their old strictly improving edge; the old directed comparisons toward q,r from c,d remain unchanged.

This is complete feasibility; native independently recomputes every actual row.

## 3. Plane prohibitions and true length optimum

Both segments bc and b'c properly cross the old mandatory ad. The former is verified in T11385. For the latter, 
      orient(a,d,c)=η(h+c_x)>0,
      orient(a,d,b')=−2η d_x−(1+η)d_y<0,
      orient(b',c,a)>0 (limit h>0),
      orient(b',c,d)=η(1−c_x−h−η)<0
for sufficiently small δ. Hence true proper crossings. G_C is plane: it is the old plane G_C with ab removed and ab',bb' inserted. The new ab' lies below y=0, away from the old positive-height core edges, and shares a only with the remote ray aq that goes down-left; bb' extends from b to the right/down, disjoint from the old core edges which leave b toward the upper left (and shares b' with ab'). All pairwise nonincident segment separations are strict as before; small generic perturbation preserves them. 
The candidate free residual length |ab'|+|bc| tends to two, the plane candidate |ab'|+|bd|+|ac| to three. In either optimum no optional remote edge with length>100 can compete. Row b'→q first forces ab'. For unrestricted optimum the b→r and c→q rows are then jointly paid by bc; omitting bc requires two distinct remaining local choices of lengths each tending to one, strictly more than |bc| alone. The preceding feasible graph G_U attains this strict lower bound. All edge costs positive, so it is the unique unrestricted length optimum. In any plane graph both bc and b'c are forbidden by mandatory ad, hence two distinct necessary remaining local choices bd and ac; G_C genuinely achieves this and is the unique plane optimum. No assumption that a competing plane graph must retain some arbitrary nonmandatory original edge has been made (ab' is forced by the actual critical source row among all cost-competitive choices).

The global tree T=F+ab has n−1=7 edges; G_U has n=8 and differs by missing ab and added ab',bc. Hence β(G_U)=1 (and because optimum unique this is the true optimal β). Both residual ratios above W(T) are exactly
                 U−W(T)=|ab'|+|bc|−1 →1,
                 C−W(T)=|ab'|+|bd|+|ac|−1 →2.
Thus their quotient tends to two, with genuinely missing global MST in the unique optimum at every sufficiently small perturbation.

## 4. Independent exact native controls

verify.py checks six literal rational scales δ=1/k with k=10,20,100,1000,10000,100000. It recomputes all actual nearest pairs, complete MST, three exact residual critical row alternatives, both whole strict navigation graphs and all plane edge pairs; verifies both proper crossing prohibitions. It excludes all other optional remote edges by exact squared/radical cost margins, then enumerates all 128 subsets of the remaining core options for U and C at each scale and proves strict cost preference of the proposed optimum using integer outward square-root intervals. Every bank has 44 free feasible subsets and 3 plane feasible subsets, unique listed optimum in each. All squared pair distances distinct, no three collinear in these literal controls. The true all-small-δ argument above uses prior T11385 strict comparisons and explicit displacement calculations; the finite banks are reproducibility controls, not substitute for that analytic limit. This new eighth-site modification is credited to development of old T11385; its novelty is the forced missing-complete-MST optimum and matching lower obstruction in that specific residual class.