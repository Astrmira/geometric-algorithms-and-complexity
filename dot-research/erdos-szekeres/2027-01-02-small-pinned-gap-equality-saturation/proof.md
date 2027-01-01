# Equality-table insertion saturation via independent pinned budgets

Ordinary GP plane weighted ES path dual. This extends the binary-price saturation theorem to many arbitrary-cost equality tables, including all with **total positive-price mass one**, and all whose zero-anchor gaps fall into the established local saturation classes. It uses the earlier B-worker pinned projective Kraft theorems as premises on their exact stated scopes, not the unrestricted conjecture.

Write S=D+1 for equality, with prices t_i nonnegative integers. Let the z old zero-price labels be the anchor sequence q_1<...<q_z; let m=sum_{t>0}2^-t, so D=z+m-1 and m is a nonnegative integer. If z=0 and m=1 then D=0, already saturated by ordinary rank Kraft and the unselectable-insertion equivalence (adding p with huge cost could not give a D0 violation). If m=0 all prices zero, saturated by full path. Below assume z>0 and m>0.

## Local gap budgets, including the boundary gaps

All nonanchor labels have positive prices. Separate them into the z+1 independent x gaps determined by the zero anchors. For an internal gap P between old anchors a,b define exactly the B-worker pinned budget

    G_ab = max_{J subset P} [sum_(consecutive x,y in a,J,b)(H_xy-1) -1 - sum_{i in J} t_i].

For the initial gap P before first anchor r define

    G_start = max( u_r, max_{nonempty J subset P}
                         [u_first + sum_(consecutive x,y in J,r)(H_xy-1) - sum_(i in J)t_i] ).

For the final gap reflect through the origin and reverse order (this exchanges cups/caps and swaps free endpoints while preserving L). All rank terms refer to actual stock, but their x intervals are entirely inside the relevant gap and boundary anchor. Empty gaps have G=0; nonempty gaps have G>=1: internal H_ab>=3 for any intermediate point, initial u_r>=1 for any point to its left, and final analogously.

The maximal net among paths required to select **all** zero anchors is exactly

    z-1 + sum_gaps G.                                     (1)

Indeed prices of anchors are zero; internal connectors split into their local contribution G+1; endpoint free ranks and the choices of positive written labels in start/end gaps give the corresponding one-sided budgets. Each positive selection in a gap uses only its disjoint x intervals, independently of all other gap choices. Thus for an equality stock sum G<=m. This is an inequality on the actual stock, not an assumption of global optimality of the anchor-pinned path.

## Exact initial-gap budget-one theorem

For a nonempty gap P before the first zero anchor r, G_start=1 iff

    u_r=1  and  t_i >= u_i^P + v_i^P for every i in P.     (2)

In particular gap mass T_P=sum_i 2^-t_i<=1.

Necessity. Empty J forces u_r<=1, hence equals one. Equivalently every triple i<j<r with i,j in P is a strict cap (GP); any cup triple would give incoming cup length two to r. Denote by u_i^P and v_i^P the ordinary incoming cup/outgoing cap ranks within the positive stock P. Since P precedes r, u_i=u_i^P. For any longest cap beginning at i within P, append r: its last old edge (if any) and the new edge to r form a strict cap turn by the triple condition. Conversely removing r from a cap i→r leaves a cap in P. Thus C_ir=v_i^P+1 exactly, and U_ir=1 (no two-edge cup to r). Hence H_ir-1=v_i^P+1. The singleton paid J={i} has local score u_i^P+v_i^P+1-t_i<=1, yielding (2).

Sufficiency. Under u_r=1 the same rank identity holds. For any nonempty J inside P the local score is 1+L_P(J)-sum t_i, because its last connector to r contributes v_last^P+1. For an arbitrary written path, L_P(J)<=sum_(i in J)(u_i^P+v_i^P)−(|J|−1), since each connector H_ij<=v_i^P+u_j^P by rank definitions. Condition (2) therefore gives nonempty score<=1−(|J|−1)<=1. Empty score u_r=1. This proves the exact iff. Ordinary two-coordinate rank prefix Kraft gives sum 2^(-(u_i^P+v_i^P))<=1, proving the local mass bound. In a local equality T_P=1, every t_i must equal u_i^P+v_i^P (else strict loss) and the ordinary rank-code Kraft sum is exactly one. The same theorem holds for the final gap by the described reflection.

This is the one-sided counterpart to the B-worker's all-size interior pinned G=1 theorem with projective product Kraft (es-pinned-budget-one-projective-kraft-proof.md, root-frozen prior result). It is not necessary to assume the entire weighted conjecture for the positive stock.

## Saturation of equality stocks whose gaps lie in known budget classes

Suppose every nonempty gap of an equality stock with z>0 satisfies one of:
* G=1, whether initial, internal, or final;
* G=2 for an **internal mixed-side** gap, with real points on both sides of its anchor chord.

For G=1 the mass bound T_gap<=G follows from (2) for end gaps or the B-worker prior interior pinned theorem. For mixed-side G=2 use the B-worker's exact all-size compatible projective Kraft theorem (es-compatible-projective-kraft-mixed-budget-two-proof.md, scope: both-sides independently nested, all mixed-side G2). The theorem does not cover general same-side G2 or boundary G2, and we do not silently include those classes.

Summing the local bounds and (1),

    m=sum_gap T_gap <= sum_gap G <= m.

Therefore every nonempty gap has exact mass T_gap=G, and the restriction to written paths containing all zero anchors already attains the global D.

Now insert an arbitrary GP p but forbid it as a written paid label. It belongs to exactly one x gap. All other local budgets stay unchanged. If the affected gap was empty, its unselectable local budget increases from zero to at least one, raising (1). If the gap was nonempty, let its local budget on the augmented stock with p unselectable be G^-. Rank monotonicity gives G^->=G. If nonsaturation globally held, (1) evaluated on these augmented ranks with old zero anchors would still give <=D, so G^-=G. Give p a sufficiently large positive integer price (finite many local paid paths selecting p, as in equality-insertion-saturation). This keeps the ordinary new local pinned budget exactly G. For G=1 the augmented stock belongs to the very same known budget-one class, independent of geometry; for an internal mixed-side G2 gap it is still mixed-side because old points on both sides remain. Thus its local weighted mass is at most G by the same theorem, whereas it equals old T_gap+2^-t_p=G+positive, a contradiction. This proves **arbitrary insertion saturation** of the specified equality stocks. p need not belong to any original price range; the local theorem must accept its chosen high cost, which these do.

## Immediate structural exclusions

* If positive price mass m=1, there is exactly one nonempty gap: each contributes budget >=1 and sum G<=1. Hence it is budget-one, and saturation holds for all such equality stocks, at any old positive price values. If z=0, the D0 argument already covers it. This subsumes the two-positive binary base case without needing five-point geometry, but the earlier independent binary proof remains valid.

* If #nonempty gaps=m, then all budgets are one by (1), so arbitrary insertion saturation holds even for many high-cost labels and many gaps.

* If m=2 and there are two nonempty gaps, both budget-one and covered. If there is one interior mixed-side gap, its budget is at least two (one point each side, H_ab>=4), hence exactly two, also covered. The unique same-side interior or boundary budget-two gap is not solved in general by this packet.

Consequently a hypothetical smallest weighted violation, deleting any maximum-price label p, yields an equality stock by the previous dyadic theorem. Its positive price mass cannot be one (nor zero), and it cannot have all its nonempty gap budgets in the above classes. This is a real geometric localization of the remaining obstruction, not a resolution of it.

## Further covered insertion region for a compatible one-sided G2 equality gap

A one-sided nested interior gap with G=2 has local mass<=2 by the B compatible-rank theorem (singleton t_i>=h_i-1 and product Kraft<=1). If its local mass equals2 and p is inserted preserving the gap budget, then an augmented gap that stays compatible-order (nested on both sides independently) remains covered by that theorem, again contradiction after choosing large t_p. If p is moved to the opposite chord side it produces a mixed-side G2 (if budget unchanged), also covered. Thus an unresolved nonsaturating insertion in such a nested budget-two equality gap must introduce a same-side nonnested anchored four (H_ab grows from3 to4 while G stays2). We do not assert impossibility of that branch here.

## Exact replay and scope

The independent verifier tests the boundary theorem's exact iff and local mass on actual GP stocks from right-anchor cap-ray order, plus saturation samples of boundary equality, and checks the zero-anchor gap decomposition independently against all actual paid paths containing all anchors. Additional actual multi-gap budget-one equality examples are tested for arbitrary open pair-line arrangement insertion chambers. B's prior projective theorem is used as stated; not re-proved by these finite controls. No general weighted conjecture or universal equality saturation is claimed.
