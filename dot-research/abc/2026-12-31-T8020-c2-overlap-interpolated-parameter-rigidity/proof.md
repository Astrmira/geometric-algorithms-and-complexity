# Overlap-aware sphere parameter rigidity via real convex interpolation

This is a precision-free sufficient condition for cheap nets of ordinary 3D balls and a stronger inverse for possible full-log hard families. It uses the main monograph's 10-proxies shallow-auxiliary-range theorem. The earlier 10-pencils parameter-plane theorem treats a cone containing an exact sign trace. Here two actual spheres may have substantially DIFFERENT traces: a coordinate-slice interpolation need only preserve their overlap and is allowed to use any labels in their union. Consequently the necessary rigidity applies to a whole family of comparable-mass overlapping true balls, not just parameter representations of the same trace.

## 1. Crossing a fixed parameter slice with enough actual overlap

On N physical 3D labels let I(B) be the actual trace of an original open (or consistently closed) ordinary ball B. Use its affine-normalized homogeneous power coefficients
      q_B=(1,-2c_B,||c_B||²-r_B²),      Z(p)=(||p||²,p,1),
with actual score F_B(p)=−q_B·Z(p). Its true ball membership is F_B>0 (closed ≥0).

Let ℓ be any affine hyperplane in the four-dimensional parameter chart q_0=1, or equivalently a nontrivial slice of a homogeneous parameter hyperplane. Fix a finite list of L such hyperplanes. Call an original B of |I(B)|≥k eligible when there exists an actual auxiliary ordinary ball C in the same physical stock (it need not belong to the original hard family), such that
    |I(B)∩I(C)| ≥ α |I(B)|,       |I(C)|≤H |I(B)|,
and the closed straight parameter segment [q_B,q_C] meets at least one listed hyperplane. Assume 0<α≤1 and H≥1. Then all eligible original balls have a physical strong net of size
             O((R/α) ln(2 L H/α)),    R=N/k,                (1)
with constant depending only on fixed dimension. There is no numerical bit, radius spread, margin or low-overlap condition on the original balls. The auxiliary C may be chosen separately for each B and may be an actual overlapping ball with outside positions different from B.

Proof. Let q'=(1−λ)q_B+λ q_C be a parameter intersection with a listed slice, λ∈[0,1]. For any physical p its exact interpolated power is (1−λ)F_B(p)+λF_C(p). Thus with the consistent boundary convention,
            I(B)∩I(C) ⊆ I(q') ⊆ I(B)∪I(C).                (2)
The first holds even for closed common boundary points, the second because outside both powers have the common complementary sign. The same applies at a segment endpoint. The auxiliary q' has first coordinate exactly one; if it includes a positive physical hit, its implied ordinary radius square is positive, and in the closed case with any hit it is nonnegative. One need not otherwise regard it as physical: its signs suffice. No interpolation of centers/radii separately or squared-distance approximation is used.

On a fixed affine slice in q0=1 write q'=q_*+λ_1 v_1+λ_2 v_2+λ_3 v_3 with fixed first coordinate one. Its sign is a fixed data score g(p) plus a linear form in three actual feature scores z_1(p),z_2(p),z_3(p). Partition physical labels by the three fixed sign classes of g. On each nonzero class divide by |g|, obtaining an ordinary 3D affine halfspace in the features z/|g|; on the zero class the same is a homogeneous 3D halfspace in z. A class contains at least one third of the shared physical labels in (2). The proxy T that is I(q') restricted to this class therefore has
             |I(B)∩T|≥α|I(B)|/3,       |T|≤(1+H)|I(B)|.
On any m-label substock the union of all these auxiliary slices and their sign-class restrictions has O(L m(j+1)^2) traces of size at most j, by the usual 3D shallow halfspace bound used in the main monograph (same fixed-sign normalization as in the preceding componentwise coefficient proxy proof). Duplicate labels under maps and zero classes are harmless. Use main chapter 10-proxies "Approximation by shallow traces" with a=α/3, b=1+H and the actual sphere family as targets. It yields (1).

The fixed slice need not contain **any** exact representation of B's original trace. We use a shared actual portion of two different traces and allow bounded extra labels in their union. This is why (1) is available even when the individual exact-trace parameter cone is very narrow.

## 2. Coarse projective cell rigidity of any full-log hard family

Suppose for R=N/k→∞ a family F of true k-heavy ordinary balls has τ(F)≥c R ln R for fixed c>0. Normalize a physical ball's parameter vector by
                    u(B)=q_B/||q_B||_∞.
Fix α∈(0,1), and choose a sufficiently small fixed δ(c,α)>0. Set H=R^δ and m=ceil(R^δ). In q-space list all homogeneous hyperplanes
      q_i = (j/m) q_l,     i≠l, i,l∈{0,...,4}, |j|≤m.
After restricting to the physical chart q0=1 there are L=O(m) valid affine slices; discard ones with empty intersection or redundancies. Applying (1) to this list removes at most (c/4)R lnR labels for sufficiently large R, because ln(2LH/α)=2δ lnR+O_α(1). Take C=B itself in the eligibility criterion to include all B whose parameters already lie on one of the listed slices. The unhit residual still costs ≥(3c/4)R lnR.

For every actual remaining B, **every other actual ordinary sphere C** on the same stock satisfying
         |I(B)∩I(C)| ≥ α|I(B)|,      |I(C)|≤R^δ |I(B)|
must lie in exactly the same open parameter arrangement cell as B. Otherwise their segment crosses one of the listed hyperplanes (including an endpoint equality) and B would have been hit. This holds even for auxiliary C with a trace outside the original hard family. In a cell the largest absolute coordinate of q is unique, of fixed index l and fixed sign: the comparisons q_i=±q_l and q_i=0 are part of the arrangement. Every ratio q_i/q_l, i≠l, belongs to a common interval between consecutive j/m values, since the ratio has modulus≤1. Therefore the two actual normalized parameter vectors obey
                         ||u(B)−u(C)||_∞ ≤1/m.               (3)

Equivalently, any actual ordinary ball C with normalized parameter outside this O(R^−δ) cell must either overlap fewer than α fraction of B's actual hits or have >R^δ times its physical inventory. There is no restriction on C's radius, center, bit precision or whether its trace has enough labels to belong to the original hard query bank. This is an overlap-aware rigidity necessity for the entire physical repertoire. In particular, one cannot find a small/moderate-inventory off-center auxiliary ball sharing a significant part of a remaining row unless its **actual projectively normalized power coefficients** are close.

If desired also remove true balls with >Ak physical hits at ordinary VC net cost ≤cRlnR/4, A=A(c) sufficiently large, to keep a residual with k≤|I(B)|≤Ak. Then any C of at most R^δ k or equivalently the stated data-dependent cap that is projectively separated must share fewer than α |I(B)|≤α A k true labels. The threshold α can be chosen in advance to match a desired fixed fraction of k. We do not claim the same residual simultaneously for all possible α, grids or changing chosen parameter coordinates unless their finite slice counts are paid.

## 3. Scope and relation to prior work

The coarse cell arrangement and exact whole-sign slice counting are known in main 10-pencils.tex. The new ingredient here is true-overlap interpolation (2) and the bounded-union proxy, allowing C to have a different trace and removing the need for a single exact trace cone to hit the slice. This strengthens parameter rigidity in a direct way and requires no bit budget.

The projective neighborhood (3) is not a Euclidean bound on c or r without a checked normalization regime: for enormous centers/radii many physically different balls can occupy nearby normalized q cells. The result also does not guarantee an α-heavy off-center auxiliary C of bounded mass exists; mass-cliff and local cap-crowding constructions can prevent it. It supplies a falsifiable necessary property for full-log C1/C2 families, not a contradiction or global upper by itself.

For a query family including both open and closed conventions simultaneously, apply the theorem to the two consistent subfamilies separately at constant cost. The pair interpolation proof uses a consistent convention on B,C and the interpolated auxiliary. All stated true membership quantities are physical labels, not feature-space substitutes.

## 4. Exact physical replay

Run node check.js. Five ordinary integer-coordinate physical stocks, 100 original spheres, 2,200 original power comparisons. Across open/closed tests there are 939 actual comparable-mass/high-overlap ordered pairs, of which 937 have different actual traces. Independently evaluate 54,985 true affine parameter-segment crossings with exact rational interpolated centers and squared radii; 1,209,670 original physical sphere memberships agree with the affine score. All 248,620 actual shared-hit events survive, and 644,922 union-outside events remain outside. Boundary and zero-slice-score cases are tested. A separate bank of real rational spheres lying strictly in the same open parameter cell verifies 961 pairwise normalized-cell cases and 4,805 exact coordinate diameter inequalities. This is a direct control of the new interpolation and coarse-cell argument, not a reproduction of the established shallow auxiliary sampling proof.
