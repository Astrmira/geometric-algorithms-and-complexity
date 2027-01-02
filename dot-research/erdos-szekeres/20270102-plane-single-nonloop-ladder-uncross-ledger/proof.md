# Single-nonloop ladder, exact disjoint uncrossing compensation windows, and constructive residual path reduction

## Scope

Suppose role2=(d,a) has unit weights, exactly one positive nonloop critical arc e=(D_0,A_k), and every other positive role2 critical arc is a loop. Use the actual strict additive scores a+c+d=0 and the exact critical-arc plane rainbow identity of the previous theorems. Other roles may have arbitrary weights except where explicitly stated unit. The goal is to describe the one-nonloop case precisely; we do not yet assert full count compensation for its general remaining paths.

## 1. Exact neighboring loop ladder

By the preceding one-nonloop upset theorem there is a unique minimal upset R* in the role2 opposite poset F=(d increasing, a decreasing) with residual defect one. Its minimum roots form an increasing role2 chain C*=x_1,...,x_k, including the nonloop's in-root x_1 and out-root x_k. Its internal loop labels number k−1; denote them z_1,...,z_{k−1} in increasing role2 order. Unit positive loop roots are pairwise role2-comparable (indeed each is F-maximal, since any distinct F-above root of unit weight would make its singleton marginal zero). Thus their scores are strictly increasing in the two role2 stages. No C* root is one of these loops.

The endpoint-chain cover theorem permits all loop terminals and one additional unit terminal at any chosen x_j∈C*. Since the total number of slots is the actual maximum role2 chain length, all slots are used. Every root of C* must lie on a distinct F-chain path, and its path's terminal must be in R*=↑C*. Exactly k terminals lie there (k−1 loop labels and the additional terminal). Thus each of these paths contains exactly one C* root, and the path terminating at x_j must contain x_j itself (no other C* root is below it in F).

The remaining C*\{x_j} roots have a bijective feasible matching to the loop roots z_i in increasing role order. This matching can be made order-preserving: if two increasing role roots x<x' are assigned reversed increasing loop labels z'>z (x assigned later z', x' earlier z), the swap preserves both eligibility inequalities d(z)≥d(x),a(z)≤a(x) and d(z')≥d(x'),a(z')≤a(x'). Indeed d(z)≥d(x')>d(x), a(z)<a(z')≤a(x), and the analogous other two inequalities. Repeating inversions yields the order matching.

Taking j=k and j=1 shows that EVERY internal loop z_i F-dominates both neighboring boundary roots:

    d(z_i) ≥ d(x_{i+1}),   a(z_i) ≤ a(x_i),   i=1,...,k−1.

All inequalities between these distinct stage labels are strict. This is the exact physical ladder, not just abstract adjacency.

Moreover these internal loops are precisely all critical role2 arcs inverted with e. Every z_i lies in the inversion range d>D_0,a<A_k by the neighboring domination. Conversely any loop z in that range is in R*: if it occurs before z_1 in the role chain order it F-dominates x_1 (larger d than x_1 and smaller a than z_1); if after z_{k−1} it F-dominates x_k; if between z_i,z_{i+1}, its d is larger than d(z_i)≥d(x_{i+1}) and its a smaller than a(z_{i+1})≤a(x_{i+1}). This covers every possibility. There cannot be a backward inversion d<D_0,a>A_k: since C* is an actual chain of k roots and e plus all loop masses in the rectangle d≥D_0,a≤A_k have positive total at least k, there exists a forward inversion (indeed all internal z_i), and the two inversion directions cannot coexist with the sorted increasing loop array. Thus the only inversion span is this ladder. (k≥2 since e is nonloop.)

## 2. Local exact payment for the minimal boundary and all internal loop roots

Assume here unit weights also in roles0 and1. For any fixed role2 arc with cut coordinates (D,A), let V(D,A) be its exact pair capacity,

    V(D,A)=Σ_{e_1:out_1≤D} M_1(e_1) L_0(max(A,-in_1-D), min(in_1,-A-out_1)),

from the canonical two-arc rectangle theorem. This is its contribution per unit role2 mass to the exact global plane rainbow count.

For e=(d(x_1),a(x_k)), we have V(e)≥1. Choose cuts a=a(x_k), d=d(x_1), c=-a-d. The role1 singleton x_1 is eligible, because c(x_1)=-a(x_1)-d(x_1)>c and its d is exactly the cut. The role0 singleton x_k is eligible, because its a is the cut and c(x_k)=-a(x_k)-d(x_k)<c. Thus a pair of positive role0/1 critical arcs exists by their actual chain maxima, and they are compatible with e.

For every internal loop z_i, choose either neighboring x_j. They are F-comparable in role2 and hence incomparable in role2 increasing order, so the pair is comparable in exactly one of roles0,1. If role0 is their increasing role it is z_i→x_j, since a(z_i)<a(x_j). Take a=a(z_i), c=c(x_j), d=-a-c. Then d<d(z_i) because c(x_j)>c(z_i). The role0 chain of two roots is eligible, and the role1 singleton x_j is eligible since d(x_j)<d and c(x_j)=c. The arc z_i is active at these cuts. Hence V(z_i)≥2.

If role1 is their increasing role, it is x_j→z_i, since d(x_j)<d(z_i). Take c=c(x_j), d=d(z_i), a=-c-d. Then a>a(z_i) because c(x_j)<c(z_i); the two-root role1 chain is eligible, and the role0 singleton x_j is eligible since a(x_j)>a and c(x_j)=c. Again V(z_i)≥2. These arguments use the actual critical rectangle capacities for the eligible role0 and1 chains, not a surrogate graph.

Therefore just the actual role2 slots of R* pay at least

    V(e)+Σ_{i=1}^{k−1}V(z_i) ≥ 1+2(k−1)=2k−1,

the exact count of all k minimal boundary roots and their k−1 internal loop labels. This is an independently valid local payment, with no outside loop slots used. It does not yet pay arbitrary other roots attached to these terminal paths.

## 3. Exact pair-threshold measure and uncrossing cost

For arbitrary real weights in the first two roles, fix critical arcs e_0=(in_0,out_0) and e_1=(in_1,out_1). If out_0>in_1 their c cut interval is empty. Otherwise define their two required cut coordinates

    D_req=max(out_1,-in_0-in_1),
    A_req=min(in_0,-out_0-out_1).

A role2 arc (D,A) is plane-compatible with these two arcs iff D≥D_req and A≤A_req. This follows from nonempty a,c,d cut intervals and the inclusive sum-zero test: separately A≤in_0, D≥out_1, lower sum A+out_0+out_1≤0, upper sum in_0+in_1+D≥0. Thus V(D,A) equals the cumulative nonnegative pair measure of these (D_req,A_req) points, weighted by M_0M_1.

For any inverse pair of unit role2 arcs (B,H),(C,L) with B<C,L<H (not necessarily critical arcs of an actual stock), replacing them by (B,L),(C,H) decreases the sum of V's by exactly

    Δ = Σ_{B<D_req≤C, L≤A_req<H} M_0 M_1 ≥ 0.

This is immediate by four quadrant indicators. The same identity for the role2 cut capacity L_2(s,t)=Σ_{in≥s,out≤t}M_2 shows the replacement decreases its value by one precisely when B<s≤C,L≤t<H, and otherwise leaves it unchanged. The half-open inequalities matter, including exact equal-score ties in the pair requirement coordinates. The identities extend to any common swapped mass by multiplication.

Now set D_i=d(z_i), A_i=a(z_i), i=1,...,k−1; e=(D_0,A_k). Successively swap e's output A_k with the loops' output scores A_i, in increasing i order. The fixed new arc at step i is (D_{i−1},A_i), and the remaining arc becomes (D_i,A_k). The final virtual arc list for the ladder is

    (D_{i−1},A_i) for i=1,...,k,

where the last is (D_{k−1},A_k). All outside loops are unchanged. Its complete support is order-preserving. The exact total plane-count algebraic loss is Σ_iΔ_i, where the Δ_i refer to the disjoint windows

    D_{i−1}<D_req≤D_i, A_i≤A_req<A_k      (i=1,...,k−1).

They are pairwise disjoint by their D intervals. The virtual cut capacity differs from the old by minus one on their analogous (s,t) windows and otherwise agrees. These are purely algebraic consequences of the nonnegative pair measure, with the global original value equal to the actual plane volume. The virtual arcs need NOT be critical arcs of any actual stock. In fact all the internal loop roots are inactive at their own scores in this virtual list. Every minimal boundary root x_i, however, is active at its corresponding virtual arc: its input eligibility follows from z_{i−1} dominating it (or D_0 itself when i=1), and its output eligibility from z_i dominating it (or A_k when i=k).

## 4. Synchronized actual F-chain covers and the exact remaining-root charge

Take the full endpoint-chain cover with extra terminal x_k, as provided by the one-nonloop theorem. We can arrange its actual F-chains, not only its abstract boundary matching, to pair x_i with z_i for every i<k.

To prove the required path swap, consider two reversed boundary-to-loop assignments x_i→z_l and x_j→z_m with i<j and m<l. Use the polygonal F-chain suffixes from these boundary roots to their terminals in the actual (d,a) coordinate plane. These polygonal paths are strictly increasing in d and decreasing in a. At d=d(x_j), the first path has a no greater than a(x_i)<a(x_j), the second's start. At d=d(z_m), the first path has a at least a(z_l)>a(z_m), the second's end. Both comparisons are in their common d interval because the F-eligibility of the terminal paths supplies d(x_i)<d(x_j)<d(z_m)<d(z_l). Hence the two suffix paths intersect at an interior crossing of their d domain (possibly at a real root or along an overlapping segment). Swap suffixes at a crossing point. Any preceding real root on one side is F-below the crossing and any following real root on the other is F-above it, so the spliced lists are valid F-chains. Paths retain disjoint original real roots; a crossing point need not be a new root. No extra boundary root can occur on either suffix because each path contains precisely one C* root. Therefore this operation preserves the cover, swaps the two terminal matches, and realizes the order-preserving boundary matching by reducing inversions.

Let G_i be the path ending at z_i and H the path ending at x_k. All roots of G_i satisfy d≤D_i,a≥A_i, and its particular x_i has d(x_i)≤D_{i−1} (where D_0=d(x_1)). Split G_i into its initial F-chain part P_i with d≤D_{i−1} and its remaining F-chain suffix R_i with d>D_{i−1}. Every latter root lies strictly after x_i on this F-chain, so its a≤a(x_i)<A_k. It is inside the physical rectangle

    D_{i−1}<d≤D_i, A_i≤a<A_k.

The R_i are mutually disjoint, both as root sets and by their disjoint d windows. All P_i are active at the virtual (D_{i−1},A_i) slot; H is active at the last virtual slot (D_{k−1},A_k) because its terminal x_k satisfies the neighboring domination; the outside loop paths remain active at their unchanged slots. Thus the virtual arc list admits an actual active F-chain cover of EVERY root except these particular late suffixes R_i. This is a direct constructive capacity proof, not an assumption that the virtual list is an actual critical matrix.

The earlier second-stage nested partner allocation works for any such active role2 slots using actual M_1,M_0 and the canonical rectangle pair measure, even when the slot coordinates are virtual. Indeed it uses only d_x≤D,a_x≥A and each slot's F-chain property. Hence the exact algebraic virtual capacity pays all retained root weights w_0w_1 (unit role2). The original capacity exceeds the virtual capacity by exactly Σ_iΔ_i. The remaining gap is thus the charge of the disjoint actual suffixes R_i compared with the explicit Δ_i PLUS the slack in the virtual slot chain capacities.

There is also a purely rectangular capacity argument for existence of such omitted groups: U={d>D_0,a<A_k} is an F-upset missing R*, so its loop valuation holds on all its sub-upsets. It contains exactly the internal loop terminals, and any full cover at x_k restricts to a loop-only cover there. Every cut rectangle that loses one unit at step i lies inside U, and its old maximum role2 chain must occupy all its eligible loop slots (including z_i). Its member allocated z_i lies in the corresponding R_i subset, so deleting those suffixes reduces every lost rectangular max-chain demand by at least one. This independently shows that all remaining actual role2 chain maxima are bounded by the virtual monotone rectangle capacities. It is not necessary to assume equality with them.

## 5. Why the lost Δ windows alone do not suffice

It would be natural to try to pay every omitted physical R_i from its own Δ_i, but those are different types of coordinates: pair requirements need not coincide with the roots' own scores. The following exact twelve-root actual stock with unit weights has precisely one nonloop role2 arc and one internal inversion loop:

    (a,b)=(69684,2048),(93542,7840),(14908,60950),(12375,72604),
    (39805,52687),(61203,57744),(63766,68743),(63290,26543),
    (55854,71496),(79842,18752),(84432,75377),(27491,73512).

Its role2 nonloop arc has zero-based input/output ranks (9,11), in-root label 9 and out-root label 1; its inverted loop is at (11,8), root label 0. The precise Δ=0, even though the corresponding physical inversion window contains that actual loop root (and therefore an omitted suffix of positive size). The actual original and algebraic virtual volumes both equal 45. The internal pair payment of Section 2 totals 12 in this example (well above the minimal three boundary/loop roots). This is not a counterexample to direct count and not a counterexample to a compensation using virtual slot slack. It explicitly refutes a per-window payment relying on Δ alone.

## 6. Independent controls and honest remaining task

The checker enumerates exact single-nonloop unit roles and their upset minima, confirms the neighboring loop dominations, verifies local V(e)≥1 and V(z_i)≥2, constructs the virtual arc algebraic list, checks exact disjoint Δ sums and every discrete lost-cut threshold entry, and compares original algebraic V sum with the independent actual plane-body volume enumeration. In the 5,000 stock bank there are 1,429 eligible single-nonloop rotations, 3,333 minimal boundary roots and 1,904 internal loop inversions (all exact ladder spans). There are 1,011 zero Δ windows, 2,907 physical root occurrences in the windows, summed Δ=1,693, actual total volume 24,728, virtual algebraic capacity 23,035, and internal slot payment 17,084. The separate fixed negative control above is exact. These checks supplement the analytic path-exchange and algebraic identities; the full remaining-suffix payment is deliberately not claimed.

The main open task in this reduced case is now sharp: prove that the actual pair slots' unused chain capacity, together with the disjoint Δ windows, compensates all late F-chain suffix products R_i. A naive comparison of their root count to Δ fails even in a small actual stock. Any complete proof needs nonlocal pair/chain reassignment or an equivalent exact charge on the virtual slack.