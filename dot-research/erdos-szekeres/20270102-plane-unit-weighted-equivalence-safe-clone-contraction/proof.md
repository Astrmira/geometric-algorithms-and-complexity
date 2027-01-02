# Unit and fully weighted plane-count conjectures are equivalent by one-sided geometric cluster contraction

## Statement

For a finite actual strict-stage planar stock S, define the exact plane degree body D_Π(S,W) using the three role-chain maximum weights at cuts a+c+d=0, with arbitrary nonnegative real root-role weights W. The unrestricted weighted conjecture is

    Vol D_Π(S,W) ≥ Σ_x w0(x) w1(x) w2(x).

The unit conjecture is this statement for all roots unit in all roles.

**Theorem.** The unit conjecture for arbitrary actual planar stocks implies the full real-weight conjecture, and the converse is immediate. It suffices to use a one-sided *upper* contraction of the expanded unit stock into the weighted stock. No claim of exact lower realization of the expanded degree body, no arbitrary-thickness lift at zero motif medians, and no unproven macro packing is required.

## 1. Integer-weight local cluster construction

First assume all role weights are positive integers. For each root x with stage vector s(x)=(a_x,c_x,d_x), form a cluster of exactly w0(x)w1(x)w2(x) points by the 3-digit hierarchy

    s'(x;i,j,k)=s(x)+δ(i v0+ε j v1+ε² k v2),

    0≤i<w0(x), 0≤j<w1(x), 0≤k<w2(x),

where v0=(1,1,-2), v1=(-2,1,1), v2=(1,-2,1), all having sum zero. Let M bound all integer widths, and choose ε>0 so small that 2M ε/(1-ε)<1/2, then choose the outer scale δ arbitrarily small.

For two distinct members of the same cluster, the first differing digit dominates the later terms in every individual score: a nonzero difference of that first digit contributes magnitude at least its level's scale, while the total subsequent-coordinate difference is less than half that. Their pair is therefore comparable in precisely the role of the first differing digit; its two incident scores increase in the corresponding digit order. For distinct clusters, taking δ sufficiently small preserves every original strict interroot stage comparison.

Any local increasing role-r chain has at most w_r(x) members. It must fix all preceding digits, since crossing a preceding level has pair type different from r and hence creates incomparable roots in role r. It may use different digits at level r, but at most one member per such child because any pair within the same child differs first at a later role. Thus length ≤w_r(x). In fact fixing all other digits and varying the role-r digit realizes equality. There are exactly the product number of distinct points in the cluster.

All these comparisons have strict margins. The scores describe actual planar points (a,b=-d). If ordinary planar general position is required, make a sufficiently small generic rational perturbation of the entire finite expanded coordinates. Rational points are dense, and the finitely many stage-equality/three-collinearity algebraic hypersurfaces can be simultaneously avoided in an open box of coordinate choices (choose coordinates sequentially or use nonvanishing polynomial density). This preserves all strict local pair comparisons, original intercluster stage orders, and any strict macro endpoint-sum margins required below. Thus the construction stays within ordinary actual strict-stage or no-three-collinear scope as desired. The proof does not require the original real coordinates to be rational.

## 2. Upper contraction of any actual plane-compatible chain triple

Give the expanded stock S' unit weights. Consider any plane-compatible triple of nonempty selected role chains in S'. Within each role chain, all visits to a fixed parent cluster are contiguous because every individual stage order preserves the original order on the clusters. Contract each such visit to its original root. The result is a strictly increasing eligible macro chain in that role: any two different visited clusters were comparable in this role, so their original roots are comparable in it in exactly the same order. By Section 1 the expanded chain's count is at most the total original w_r of its contracted roots.

The three contracted chains are compatible in their shared cuts. If a macro lower endpoint strictly exceeded its macro upper endpoint, the two distinct original root scores would have a positive separation and their expanded descendant scores preserve its sign, contrary to compatibility of the original selected expanded chains. If both endpoints come from the same parent root, their macro equality is allowed (inclusive cut).

It remains to verify the actual zero-sum cut condition, rather than merely independent compatibility. For contracted chains their lower endpoint sum and upper endpoint sum are the sums of three actual stage scores taken from the finite original stock. Failure of the zero-sum plane condition, when intervals are nonempty, is exactly lower sum >0 or upper sum <0. Among all finitely many such macro endpoint choices there is a positive minimum absolute value of a nonzero sum, if any occur. Choose δ and final coordinate perturbation small enough that every expanded endpoint score differs from its parent's score by less than, say, one tenth of this margin. Then any strictly offending macro sum would keep its sign after expanding its three endpoints, impossible because the expanded cut box has a zero-sum point. A macro endpoint sum exactly zero is already allowed, so this proof does NOT require a generic nonzero sign condition for all mixed endpoint sums. If no nonzero sums occur there is no such margin constraint.

Therefore every positive-volume expanded degree box is contained componentwise in a genuine plane-admissible weighted original box. For zero-volume coordinate faces, the corresponding compatible pair or singleton of nonempty role chains can also be contracted; the actual pair-projection extension theorem extends every compatible two-role macro choice to a plane-compatible third singleton, preserving the existing pair. A single role choice extends as well (or is the corresponding pair's zero-coordinate face). Thus the closed body containment holds including coordinate faces, though only its volume consequence is needed:

    D_Π(S',unit) ⊂ D_Π(S,W).

Notice the direction. We never claim every weighted original box has an expanded witness; that would demand substantially stronger geometric lift conditions at nongeneric zero-sum events.

## 3. Reduction of all weights to integers

If some root has a zero role weight, its product contribution vanishes. Delete all such roots first. The remaining weighted degree body is contained in the original (each of its compatible triple witnesses is an original one), and the target product sum is unchanged. If nothing remains the inequality is trivial.

Apply the construction to all remaining positive integer widths. The expanded stock cardinality is exactly Σ_x w0 w1 w2, and the presumed universal unit count theorem yields

    Σ products = |S'| ≤ Vol D_Π(S',unit) ≤ Vol D_Π(S,W).

For rational weights, multiply each entire role block by a common positive integer denominator so all integer widths are obtained. Both the degree body volume and product sum scale by the product of these three factors, because every role capacity scales by its own factor and actual cuts are unchanged. Divide back. Arbitrary nonnegative real widths follow by rational approximation: for the fixed original stock there are finitely many admissible cut patterns (or selected chain triples), and their box corners depend continuously on the weights via finite sums or finite maxima. Volume of a finite union of these bounded boxes is continuous in their corners, for example by inclusion-exclusion or by a direct bound on symmetric differences. The target product sum is also continuous. No uniform continuity in the changing expanded stocks is needed.

The converse is the unit specialization. This proves the exact equivalence.

## 4. Independent controls and relationship to earlier cluster work

The checker uses actual strict integer-coordinate macro stocks with mixed motif possibilities, positive and zero integer widths. It constructs scaled integer lexicographic three-digit clusters, then applies tiny exact integer perturbations after a common rescaling, verifying absence of collinear triples by exact integer determinants. It checks every macro intercluster pair comparison and every first-differing-digit local comparison, independently computes actual local role-chain maxima (equal to widths), constructs the actual plane body for expanded and original stocks by exact singleton/open-interval cut enumeration, and checks every expanded maximal box is dominated by an original weighted plane box. Thus no wrong zero-sign lifting is silently assumed.

The 500 bank controls comprise 1,541 original roots, 6,456 expanded actual unit roots (71 empty deletion cases), 84,221 exact macro/local pair comparisons and 3,567 local rank checks; 880 expanded maximal plane boxes contained in the respective original bodies, total expanded positive unit cells 11,299 versus 11,717 original weighted cells. These totals are not a proof of the unit conjecture. They verify the one-sided contraction and include stocks in which equality of the two bodies does not hold, as permitted.

This result is different from previous exact/generic macro composition and local width box-fill constructions: the only needed inclusion here is the SAFE UPPER contraction, sufficient to reduce arbitrary real weights to the unit case even at mixed zero medians. Consequently a genuine proof of the unit direct plane-count inequality would also settle its full weighted version, while a weighted counterexample could be expanded into a genuine unit counterexample.