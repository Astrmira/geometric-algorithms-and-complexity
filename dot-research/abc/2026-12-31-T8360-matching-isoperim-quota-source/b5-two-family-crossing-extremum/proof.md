# Exact circular crossing extremum for two noncrossing matchings; ceiling of B5 two-family lower certificate

A pure combinatorial theorem, not an upper bound on B5 paid price itself. On n distinct cyclic old points, take two noncrossing matchings P,Q (each matching internally pairwise disjoint endpoints, Q and P may share labels). Count strict alternating pairs (e∈P,f∈Q); same endpoint does not count. Let C(n) be maximum over all such families. Put k=floor(n/2). Then EXACT

   n odd:   C(n)=k(k−1)/2,
   n even:  C(n)=k(k−1)/2−floor((k−1)/2)
             = ((k−1)^2/2) for k odd,
               (k²−2k+2)/2 for k even (n≥4).

For n=0,1,2,3 max0 (n=0 handled separately). Thus C(n)=n²/8−O(n), sharp coefficient1/8. It gives a universal ceiling on any B5 lower bound via counting pairwise intersections of two forced pair-disjoint demand families. Four-clipped grid exact price for n≡2 mod4 attains this finite combinatorial ceiling using actual bank-incompatible families. If general B5 extremal price exceeds leading1/8, this witness architecture cannot explain it and one needs a genuinely different obstruction. Does not prove every costly H admits this certificate.

## 1. General upper via dual tree of one matching

Draw P as disjoint proper chords inside disk (straight convex chords suffice). As no old endpoints shared and chords noncrossing, regions cut by P form a dual tree with one edge per P chord, k' =|P|≤k. For e in P, let d(e) be smaller number of old labels in its two OPEN cyclic arcs (exclude e endpoints). Any Q chord crossing e strictly has one endpoint in each open arc. Since Q is matching, distinct such chords consume distinct endpoints, so

                         #cross(P,Q) ≤ Σ_{e∈P} d(e).

This bound doesn't require Q noncrossing, only matching.

For integer s≥1, let L_s = set of P chords with d(e)≥s ("long" in both arc directions). Define corresponding dual tree edge set. If nonempty it is connected. Proof: between any two long dual edges e,f, every intervening dual edge g separates the peripheral side of e away from f from peripheral side of f away from e. Each of those sides contains ≥s old labels strictly, none are endpoints of g (no crossing or shared endpoints in P). Thus both sides of g have ≥s labels, g long. Therefore long edges form connected subtree.

If L_s nonempty, choose two leaves of this subtree and their adjacent long edges. If singleton, choose both sides of that edge. Peripheral regions beyond selected leaf edges away from subtree are disjoint open boundary arcs, each with ≥s old labels; neither contains any long-edge endpoint (other long chords outside those regions, no crossing/shared endpoints). Along with 2|L_s| distinct long endpoints, this yields

                      n ≥ 2|L_s|+2s,
          hence       |L_s|≤k−s.

For s≥k, L_s empty because every d(e)≤floor((n−2)/2)=k−1. Summing

                Σ_e d(e)=Σ_{s=1}^{k−1}|L_s|≤k(k−1)/2.

For odd n this is our claimed exact upper. Need one more parity obstruction for even n.

## 2. Even n: equality levels all same parity

Assume n=2k. Say level s in {1,…,k−1} is saturated if |L_s|=k−s. Then subtree nonempty and the inequality above is equality. Chosen two peripheral sides have EXACTLY s old labels each, and together with long-edge endpoints exhaust all n old labels. Long subtree cannot have third leaf (its peripheral arc disjoint from first two with ≥s>0 old labels and not any long endpoints, contradiction exhaust). Hence L_s is a path, including singleton case. ALL unmatched vertices of P lie in its two end peripheral arcs E_s^−,E_s^+. Each arc's other old labels are endpoints of whole P chords (no P crossing leaf chord, no shared endpoints), hence number unmatched in each end arc congruent to s modulo2.

Suppose two saturated levels s<t. L_t subset L_s is a connected subpath of the nonempty path L_s. Every edge of L_t separates the two end regions E_s^- and E_s^+, since they lie beyond opposite ends of containing path. Thus end peripheral regions of L_t each contain one original entire end group E_s^± (may extend along path and include some complete P chords, but cannot gain unmatched from the other side). All unmatched of P in the two E_s^± already; hence parity of unmatched in each new end region is parity s. On saturation of level t it must be parity t by previous argument. Therefore s≡t mod2.

So all saturated levels share parity. Among k−1 possible levels at least floor((k−1)/2) are unsaturated (fewer if no equality? then even more). Each non-saturated integer |L_s|≤k−s−1. Therefore

         Σ_e d(e) ≤ k(k−1)/2−floor((k−1)/2),

and same bound for crossing count. This proves exact desired upper including arbitrary partial P,Q matchings with unmatched old labels.

## 3. Explicit sharp pair of NONCROSSING matchings for each n

Use horizontal and vertical chords across the convex four-clipped r×r square, treating terminal identifications solely as geometric endpoints, not assigning demands. General clipped-grid coordinate recipe: NW clip u, SE clip l, NE clip m, SW clip p; adjacent cut sums ≤r (allow exact touching sums in THIS combinatorial-only construction). Start slots L_i and T_j (left/top), end slots R_i and B_j (right/bottom). Shared NW L_i=T_{u+1−i}; SE R_i=B_{2r−l+1−i}; NE R_i=T_{r−m+i}; SW L_i=B_{i−r+p}, corresponding to diagonal clipped corners. Unmerged terminals on rectangle outer sides. Distinct corner sets because adjacent sums≤r, so potentially two cut diagonals approach with no unmerged side label but old positions stay distinct (opposite corner boundary points at least one lattice step apart). There are n=4r−u−l−m−p distinct old endpoints in their clipped polygon boundary order, as in earlier geometric theorem, now gap may be zero (we only use chord matchings, not physical signed comparison implementation).

Let P consist of the r horizontal row segments L_iR_i, Q of r vertical columns T_jB_j. Distinct endpoints within each (each old label belongs at most one row and one column), no two row chords cross and no two column chords cross, parallel. A row/column pair strictly crosses iff lattice intersection is in strict interior of all four cut constraints (same proof by geometry/alternating outer order). Shared diagonal endpoint not counted. Even if extreme row/col has segment lying along polygon boundary when cuts nearly meet, its endpoints distinct and no interior crossing, consistent. Chord matchings on round circle preserve same strict alternation. Hence exactly

      r²−[u(u+1)+l(l+1)+m(m+1)+p(p+1)]/2

strict crossings. Use this to attain every size (n≥4):
- n=2k even, k=2s even: r=k−1=2s−1, u=l=m=p=s−1. Then n=4s and count2s²−2s+1, exact even upper.
- n=2k even, k=2s+1 odd: r=k−1=2s, u=l=s,m=p=s−1. Then n=4s+2 and count2s², exact even upper.
- n=2k+1 odd, k=2s even: r=k, u=l=m=s,p=s−1. Then n=4s+1 and count2s²−s=k(k−1)/2.
- n=2k+1 odd,k=2s+1 odd: r=k,u=s+1,l=m=p=s. Then n=4s+3 and count2s²+s=k(k−1)/2 (n3 trivial handled separately).
All nonnegative cuts in range, adjacent sums≤r, formulas directly. Small n4 r=1 zero clips gives one crossing, n5 r2 etc. This is sharp purely combinatorial exact C(n) for two noncrossing matchings. For some parameter choices roles of mixed old and arc adjacency do not guarantee exact signed-grid lower, so do NOT identify all these matching extremizers with feasible B5 forced-disjoint demand families.

## 4. Consequence for B5 certificate mechanism and new conjecture

If a family of old demand edges has distinct endpoints and no pair of distinct edges admits either complete switched perfect matching, any exact signed B5 realization has actual matching-pair-disjoint witness paths for that family: same literal meeting forces one switched matching, opposite state forces other via complement reversal. In particular family chords cannot strictly cross (Jordan conflicts). Given two such forced-disjoint families, one can force one distinct actual paid meeting pair for every strict cross-family alternation. This lower certificate counts at most C(n), because their chords are noncrossing matchings of the exact type above. Four-clipped grid prior theorem uses row and column families with precisely this incompatibility proof for all actual signs. At n=2r+2 with even r≥4, u=l=r/2,m=p=r/2−1, both families have r edges, exact q=r²/2. This equals C(n) for n≡2 mod4. Thus those signed geometric graphs saturate the finite strongest possible two-family crossing certificate, not merely its asymptotic coefficient.

This supports revised plausible global sharp1/8 conjecture and stronger rigidity about extremal H having two large such families. It establishes a limit of THAT certificate, not a universal upper on hidden price, and general H may force additional paid pairs through other mechanisms. Any >1/8 leading lower would have to escape two-family forced-disjoint crossing counting (or combine other independent unavoidable price terms). Neither implication that every H admits this certificate nor global t_min≤C(n) proved.

## 5. Native exact combinatorial controls

Exhaustive ALL noncrossing partial matchings P (Motzkin) n=2…13,66,704 P total. Every P check all long threshold counts (322,534 checks) and sum d upper. For each P independently optimize over all noncrossing Q via interval DP: for interval [i,j], either leave i unmatched or match i to k∈(i,j] plus optimal subintervals, edge weight=#P chords strictly crossing [i,k]. Recover actual Q witness, count strict crossings. This determines full max C(n) on each n, matches refined formula including odd/even:
n2=0,3=0,4=1,5=1,6=2,7=3,8=5,9=6,10=8,11=10,12=13,13=15. In every case maximum Σd also equals C(n).

197 explicit sharp geometric matching pairs n4…200 with chosen clipped boundary endpoints, check both matchings unique endpoints and internally noncrossing, every row-column strict alternating test iff remaining cell, total325,900 strict crossings, all exact refined bound. These are pure chord-matching controls, no assertion they all meet arbitrary signed B5 role conditions. Source replays both exhaustive DP and explicit diamond certificates.

Replay: node two-family-crossing-replay.js (outputs native small census summaries and explicit examples). No external libraries. No B2/NP/Q2/Q7.
