# Right positive bank reduction: full actual d1 sector to a narrow ETV case

This is a general sector result, not restricted to negative clones, B-only parents, binary trees, or any fixed coordinate architecture.

Let P be a finite plane stock in strict GP with distinct x and y coordinates. Write B for positive-slope ordered edges and C for negative-slope ordered edges. The actual d1 sector assumptions are:
- ordinary Xcup maximal length≤a edges;
- rotated cup under (-y,x) maximal length≤b edges;
- every cup consisting of C edges has length≤1 edge (d≤1);
- every convex subset has at most K points.

Integers a,b≥1. At zero slack K=a+b. Where explicitly stated we also impose the original ordinary Xcap≤b+1 edges. We count chains in edges and forbidden cup/cap configurations in vertices. The result includes all possible C relation graphs obeying d≤1; no cluster representation is assumed.

**Theorem.**
1. If K≥a+b and a≥2, the ETV instance with forbidden convex K+1, forbidden cup a+2 and forbidden cap K+1 implies |P|≤C(K,a). No ordinary Xcap hypothesis is needed. In particular the zero-slack d1 count |P|≤C(a+b,a) is conditional on that single ETV instance.
2. At zero slack K=a+b, assuming the original Xcap≤b+1, it suffices instead to use the much narrower ETV instance

       convex K+1, cap b+3, cup a+2.                    (1)

   This is exactly a three-term ETV binomial row, one step beyond the classical n≥cap+cup−3 range. More generally every intermediate cap parameter described below also suffices.
3. For **all arbitrary actual d≤1 stocks with min(a,b)≤2**, the zero-slack sharp bound C(a+b,a) is unconditional, without imposing ordinary Xcap. This uses Baek's proven 4-cap/4-cup ETV theorem. The a=1 or b=1 cases are elementary.
4. For the **full arbitrary actual a=b=3,d≤1 sector with original extra Xcap≤4**, the sharp zero-slack bound is 20, using the primary computer-assisted ETV theorem M_7(5,6)=25 of Schroeder (Theorem 5.2 and reflection). This conclusion is about arbitrary physical sector stocks, not a fixed central rank census.

All upper transfers are constructive embeddings followed by the exact stated external ETV instances. The elementary sharp lower is the ordinary positive Pascal stock of C(a+b,a) points, with pure cup≤a, pure cap≤b, and hence convex≤a+b, rotated cup≤b and Ccup=0. It also satisfies the extra ordinary cap. Thus the zero-slack upper statements really are exact extremal equalities in their scopes.

## 1. The geometric bank lemma

Take any finite GP increasing positive stock R, whose pure ordinary cup maximum is r and ordinary cap maximum is q. Translate it far to the right of P, and upward enough that every R y exceeds every P y. Choose horizontal translation sufficiently large that every cross slope P→R is positive and strictly smaller than every positive internal slope of P or R. Negative internal P slopes are then automatically smaller than all cross slopes. If a relevant positive internal edge set is empty, impose no bound from it. This construction is possible because all coordinate sets and slope comparisons are finite: first fix a positive y gap, then increase the x translation without affecting the internal slopes. All cross triple signs are strict because a triple with two labels in one stock contains an internal edge whose slope lies strictly on one side of the cross-slope interval. Hence the union is actual GP with distinct x,y and contains P unchanged. Real coordinates suffice; rational coordinates can be used whenever P is rational.

For an old point i let v_B(i) be the maximum number of edges of a **pure positive B-cap** starting at i. Let f_C(i)=1 if some negative outgoing edge from i exists, zero otherwise. Then

    v_B(i)+f_C(i)≤b.                                     (2)

Indeed reversing an outgoing positive cap under (-y,x) gives an increasing-x path with negative slopes that strictly increase, ending at i. A negative outgoing edge from i becomes a positive slope in the rotated coordinate order, and can be appended. If f_C=0 the first path alone is enough. All these actual points have distinct rotated x coordinates. This proof only uses one C edge and has no relation-graph or cluster hypothesis.

For any fixed old-to-bank endpoint pair (i,j), a cup crossing from P to R must use only negative P edges before its crossing edge: any positive internal P edge would have slope larger than the low cross, contrary to the increasing cup slopes. By d≤1, at most one such old negative edge can occur. It must start at i, so its number is bounded by f_C(i). After the crossing edge the path can be any positive cup ending at j within R. Consequently its maximal fixed-endpoint length is bounded by

    U_(i,j)≤1+f_C(i)+u_R(j)≤r+2,                        (3)

where u_R(j) is the maximal pure incoming cup length within R. Conversely if desired, the f_C edge and any attaining R incoming cup can be joined with the low cross, so the displayed first bound is exact for this embedding. A crossed cap before the crossing edge can use only positive P edges, because a negative edge followed by a positive cross would be an increasing turn. No internal positive R edge can follow the low cross in a cap. Therefore

    C_(i,j)≤v_B(i)+1.                                    (4)

It too is attained by its maximal pure old cap followed by the cross to j.

A convex polygon with extreme endpoints i,j splits into fixed-endpoint cup and cap chains, with total vertex count equal to their sum of edge lengths. Combining (2)–(4),

    H_(i,j)≤2+f_C(i)+v_B(i)+u_R(j)≤2+b+r.                (5)

This bounds every convex polygon meeting both stocks because its leftmost endpoint lies in P and rightmost endpoint lies in R. No assumption of a particular original P split polygon, or mutually reachable maximizing chains with different endpoints, is used.

It follows that if r≤a−2, the enlarged stock P∪R still has ordinary Xcup≤a and convex size≤K whenever K≥a+b and R's own convex size≤K. Its whole ordinary cap is at most max(old Xcap,q,b+1) by (4). These are true physical inequalities. In particular no new negative edge is introduced at all across the join.

## 2. Explicit sharp bank inventory

For nonnegative integers r,q, take the ordinary full low Pascal positive parent tree with pure cup budget r and pure cap budget q. The earlier exact mixed-parent ETV analysis proved that the substock consisting of parents whose maximum fixed-endpoint convex size from any earlier parent is ≤K has pure cup≤r, cap≤q, convex size≤K, and exact cardinality

    E(r,q,K)=sum_{j=max(0,K−1−q)}^{min(r,K−1)} C(K−1,j)

when K−1≤r+q, otherwise C(r+q,r). This lower construction is classical ETV geometry and can also be seen directly: in the full low Pascal tree a leaf with r_i R letters and initial k_i L letters has maximum incoming convex size q+r_i−k_i (zero for the first leaf); counting its sublevel histogram by initial L run gives the displayed truncated binomial row. We use it only as an actual construction, never as an assumed general ETV upper. It has positive slopes and can be embedded by Section 1.

Take r=a−2≥0. With q=K−1 the bank has size

    |R|=sum_{j=0}^{a−2} C(K−1,j).                        (6)

Its own cap does not matter to the uncapped reduction. The enlarged stock forbids convex K+1, cup a+2, and automatically cap K+1 because every cap is convex. The ETV upper for these vertex parameters is

    |P∪R| ≤ sum_{j=0}^{a} C(K−1,j).

Here K+1≥a+2 since b≥1, so this is a valid ETV parameter range. Subtract (6), leaving

    |P|≤C(K−1,a−1)+C(K−1,a)=C(K,a).                     (7)

This proves claim 1, conditional only on the stated ETV instance. At positive slack c>0 it is not claimed to be a sharp slack law.

At zero slack K=a+b and with old Xcap≤b+1, choose an arbitrary integer 0≤ℓ≤a−2 and let q=K−1−ℓ≥b+1. The bank size becomes

    |R|=sum_{j=ℓ}^{a−2} C(K−1,j).

The enlarged ordinary cap is≤q by Section 1. Thus the corresponding ETV upper for forbidden cap q+2=K+1−ℓ, forbidden cup a+2, forbidden convex K+1 is the sum from j=ℓ to a. Subtraction again yields C(K,a). Choose ℓ=a−2 to obtain q=b+1 and the narrow instance (1), with exactly three summands j=a−2,a−1,a. This is one step beyond the trivial ETV range: the forbidden cap plus forbidden cup equals (K+1)+4. We do not assert that this three-term ETV instance is known for arbitrary parameters.

As an independent unconditional coarse consequence under extra Xcap, even the ordinary cup–cap theorem on the enlarged stock with ℓ=a−2 gives

    |P|≤C(K+1,a)−C(K−1,a−2)
        =C(K,a)+C(K−1,a−1).                            (8)

This is a bank transfer of the classical binomial bound, not claimed to be the best available sector estimate.

## 3. Unconditional consequences and axis symmetry

If a=1, every triple of P is an ordinary cap, so P is wholly convex and |P|≤K (if only one or two labels the same statement is immediate). If b=1, apply this after rotation. At zero slack this is C(a+b,a).

If a=2, bank (6) consists of one singleton. The enlarged stock has no 4-cup and no convex (K+1)-gon. By reflection and Baek's Theorem 1.6, its maximum size is C(K,2)+1, so |P|≤C(K,2). At K=a+b this is the desired exact bound. No ordinary Xcap is used.

For b=2 swap the x,y coordinates, not merely negate one coordinate. The swapped ordinary cup maximum equals the original rotated cup maximum: swapping is the reflection of the rotated coordinate chart in its horizontal axis coordinate (the first coordinate changes sign), which reverses ordered chains and preserves the property of increasing consecutive slopes. Its rotated cup maximum likewise equals the original ordinary cup maximum, since the resulting chart differs from the original by horizontal reversal. Positive B edges preserve increasing parent order. A C-only chain reverses order under the swap and its slopes become reciprocals; reversal together with the sign of the reciprocal monotonicity preserves cup versus cap for these negative chains. Equivalently the determinant sign changes from axis swap and from reversing the ordered triple cancel. Therefore d≤1 is preserved, convexity is invariant, and the a=2 result applies. The whole ordinary Xcap need not be invariant under this swap, which is why the symmetry assertion uses the no-Xcap theorem.

For a=b=3,K=6 and original Xcap≤4, choose ℓ=1. Then the bank is a 5-point positive strict cap (r=1,q=4). The enlarged stock has no convex heptagon, no 5-cup, no 6-cap. Schroeder's Theorem 5.2 proves M_7(5,6)=25 and its mirrored case M_7(6,5)=25, in that source's order (forbidden cap, forbidden cup). Subtract the five bank points, yielding |P|≤20. The positive 3-by-3 Pascal stock gives20, so this is a full actual sector equality under the extra cap. We do not claim that the corresponding a=b=3 sector without ordinary Xcap is thereby closed.

## 4. External attribution, and exact scope

- J. Baek, *On the Erdős–Tuza–Valtr conjecture*, Theorem 1.6 and the downward implication Theorem 1.5, primary article: https://www.sciencedirect.com/science/article/abs/pii/S0195669824001707 . The 4-cap result applies after reflection to 4-cups. We use its theorem, not a new proof of it.
- M. Schroeder, *Erdős–Szekeres: Upper Bounds for Convex Heptagons and Octagons*, Theorem 5.2 (computer-assisted): https://michaelschroeder.ai/research/ErdosSzekeres/erdos_szekeres_upper_bounds_v1.pdf . The exact (7,5,6) and reflection are the external sharp restricted capacity used here.
- J. Baek and M. Balko, *The Erdős–Szekeres Conjecture Revisited*, SoCG2025, Section 4 (classical and Valtr ETV lower constructions), primary paper: https://drops.dagstuhl.de/storage/00lipics/lipics-vol332-socg2025/html/LIPIcs.SoCG.2025.13/LIPIcs.SoCG.2025.13.html . Our explicit low Pascal sublevel bank is an equivalent directly verified physical lower construction.

The new work is the right low-slope bank embedding and its exact fixed-endpoint reduction for arbitrary d≤1 actual geometry, including its narrow ETV dependency and the finite unconditional consequences. It is not an unconditional solution to general ETV, all d1 parameters, or the full Erdős–Szekeres conjecture. The native controls independently build actual integer banks, recompute all crossed endpoint ranks for arbitrary old stocks (including examples with non-cluster negative C graphs), and check the exact bank row counts and subtractions.

### Optional more general d observation

In the same bank embedding, if every C-only cup has at most d≥1 edges, replace f_C(i) by its maximal outgoing C-only cup length d_i. Reversing a maximal positive cap then following that C-only cup still gives a rotated cup (the C chain preserves cup direction under this rotation), so v_B(i)+d_i≤b. Cross cup≤1+d+A_R and convex≤2+b+A_R. Thus whenever r=min(a−d−1,K−b−2)≥0, any bank with pure cup≤r and its own convex≤K safely joins. Conditional ETV subtraction gives the corresponding row from j=r+1 through a if its cap window is chosen as above. This is a separate general-d transfer formula, not a claim of the sharp unrestricted general-d sector extremal value.
