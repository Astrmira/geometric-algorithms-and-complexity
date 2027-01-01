# A3 defect deficit-one full collapse and tie-safe linear tax via adaptive unused-edge witness

This strengthens the preceding general defect-deficit patch quotient theorem. The older construction using arbitrary short witness cycles left open a rank-one quotient for defect deficit Delta=1. The new adaptive witness rule gives a proof of full collapse in that case; the earlier empirical observation of collapse is no longer needed.

## Statement

In a bridge-free strict navigating block C, let beta, Q, q, Delta=2beta-q, H=C minus Q, beta_H and m=c(H)-1=beta-Delta+beta_H be as in the preceding defect-deficit theorem. The m greedy paired merge cycles are independently chosen, with total diameter <(3/2)W(Q_paired). Unused defects number h=Delta-2beta_H.

For EVERY unused edge z individually, there exists a genuine short witness cycle containing z, diameter<3|z|, linearly independent of the span of all m paired merge cycles. A suitable witness cycle can be chosen adaptively from the earliest merge cycle containing z. This does not assert simultaneous mutual independence of all unused witness cycles.

In particular, if h>0, the geometric patch quotient built by adding these adaptive witnesses has residual rank at most beta-m-1=Delta-beta_H-1. If Delta=1, then beta_H=0,h=1; adjoining that one unused witness to the paired family gives a FULL cycle basis. Consequently every such nontrivial bridge-free block has

diam(C) < (3/2) W(Q_paired) + 3|z| <= 3 W(Q).

The same real bridge-cut CDT sparse repair as previously then yields, for these Delta1 blocks, tie-tolerant residual block bound

B_C-W(Q)+4 q diam(C)
 < B_C+ (6q-1)W(Q_paired)+(12q-1)|z|
 <= 12q B_C =12(2 beta-1)B_C.

This is not claimed sharp. It is a new true subclass with arbitrary higher beta and nearest ties. Delta0 saturated theorem remains the better12 beta constant, beta1 is already exactly2. General Delta>=2 costs remain open. The previous arbitrary-witness contraction construction is not retroactively asserted to always collapse for Delta1; the **adaptive choice** below is what proves full basis/diameter.

## 1. Recap of paired merge geometry

At every greedy merge j of child clusters A_j and B_j the globally closest cross pair is x_j,y_j at scale K_j, and two actual newly paired defective edges x_j u_j, y_j v_j connect children. Their opposite intra-child links |v_j x_j|,|u_j y_j|<K_j. Choose strictly decreasing paths v_j...x_j and u_j...y_j, staying within their child clusters and the two open radius-K_j balls centered at the respective real target x_j,y_j. The paired cycle Z_j consists of these paths plus the two new edges. All prior proof properties hold without saturation: every Z_j has a new pair of defective edge coordinates not present in earlier Z cycles; it uses no Q edge assigned to any future merge, as future cross endpoints are not yet in one of the current child clusters. The Z_j are independent.

Let z=st be any Q edge NOT assigned as part of any pair, length L. We are free to choose one short witness cycle containing z. Prior universal short-witness construction: given an actual station w with |ws|,|wt|<L, follow true strictly decreasing paths w->s and w->t; neither can use edge z, because target distance along path <L and the opposite endpoint is distance exactly L. The union contains a simple path s...t avoiding z, hence a simple cycle upon adding z. Its vertices lie in the two open radius-L balls about s,t, diameter<3L. The novel step is the choice of actual w and restricted cluster where these paths occur.

## 2. Adaptive choice explicitly avoids later paired coordinates

Case I: z does not appear in any paired cycle Z_j. Then any witness cycle containing z is automatically independent of their span by the z coordinate alone. Use the ordinary short witness construction.

Case II: let j be the FIRST paired cycle Z_j containing z. Because z is unassigned, it cannot be either of that cycle's two paired cross edges. Thus z lies on one of its two actual decreasing intra-child paths, hence both endpoints lie in one child, say A_j (case B symmetric).

- If L>K_j, both endpoints of z have distance strictly <K_j from the original path's target x_j, because the path v_j...x_j was confined to the open radius-K_j ball. Therefore x_j itself is a genuine open-lune witness for z, distinct from s,t (if it were one endpoint then the other's distance to x_j equals L>K_j, impossible). Choose w=x_j.
- If L<=K_j, choose the ordinary true witness w of z inside C. Its distances to s,t strictly below L<=K_j force w to belong to A_j: at that moment every point outside A_j has distance to any of its points at least the globally minimum cross distance K_j.

In either subcase, w,s,t belong to A_j and the strict decreasing true paths w->s,w->t start at distances <min(K_j,L) to their respective targets. Therefore they cannot leave A_j at any point: outside stations have target-distance at least K_j at the merge's actual current partition, whereas path distances decrease strictly. They still avoid z because <L. Extract the same simple witness cycle C_z contained wholly in A_j, with diameter <3L, containing z.

Being contained in one child before merge j, this C_z contains NONE of the pair edges assigned at j or any later merge: those endpoints first become co-clustered only at their respective merge, whereas two stations already in A_j stay together forever. This property is exact even when several merge scales tie; argument uses the chosen hierarchy order, not numerical strict ordering of scales.

## 3. Independence argument and Delta1 full basis

Suppose a GF(2) linear combination of the Z_i equals C_z. If the largest index i with nonzero coefficient is >=j, one of the newly paired edges of Z_i has coefficient1 in the combination (it is absent from all earlier cycles), whereas it is absent from C_z. Contradiction. Otherwise only cycles strictly earlier than j participate, and all those have coefficient0 on z by minimality of j, whereas C_z contains z. Contradiction. This proves C_z independent of the paired span in Case II. Case I already proved directly.

Thus whenever there is at least one unused Q edge, we can certainly increase rank by one. The different unused witnesses can individually be independent of the paired span but potentially dependent on one another; no stronger general count is assumed.

For Delta=1 the earlier inequalities give beta_H<=Delta/2, hence beta_H=0, h=Delta-2beta_H=1, and m=beta-1. Exactly one adaptive cycle completes a full cycle basis. Since C is connected bridge-free, its basis cycles cover every original edge, and their vertex-intersection graph is connected. The same geometric sum-of-diameters argument as the saturated theorem gives
diam(C) <= sum basis diam < (3/2)W(Q_paired)+3|z|.
This collapses the adaptive geometric patch quotient completely. It proves a real unconditional geometric fact for all Delta1 blocks, rather than reasoning that the remaining quotient cycle is navigable.

For general h>0, adding all adaptively chosen witnesses (even if some mutually dependent) gives support containing all original Q and rank >=m+1, so the previous quotient rank estimate improves by at least one. All preceding total patch diameter budgets remain valid.

## 4. Actual plane-repair length inequality for Delta1

Once the whole C diameter is bounded by3 W(Q), retain all original bridges and all original RNG-good internal edges (strong Gabriel in the common bridge-ray constrained Delaunay triangulation). Remove only Q. The prior general sparse completion replaces each original directed defective edge's entire coverage by at most2 true edges in that common plane CDT. Thus at most4q new actual edges each of length <=diam(C). This holds with exterior targets and ties; all forced nearest F edges are good and retained. The old residual budget B_C retains B_C-W(Q); added cost at most4q diam(C) <6q W(Q_paired)+12q |z|. This yields the stated explicit coefficients. The original bridge cuts and residual bridge payments unchanged. The sharp beta1 theorem supersedes this bound there, and the general saturated Delta0 rate12 beta remains stronger.

## 5. Independent exact adaptive replay

check.js extends the previous entire deficit patch checker. For each unused Q edge in an actual block, it finds the earliest merge cycle containing it; when its length exceeds that merge scale, verifies the actual decreasing path's target gate is a strict open-lune witness, and otherwise checks the ordinary witness lies in the same child. It constructs actual decreasing paths constrained to the child and smaller threshold, builds a simple true short cycle, and performs independent GF(2) elimination against the ENTIRE paired cycle basis. Each must be nonzero modulo that span. Then extend the basis by all such witnesses, measuring their mutual independence (not assuming it), verify quotient rank against actual enlarged span, and check Delta1 always gives full beta rank and singleton patch.

Across6012 graphs/5695 actual nontrivial blocks,12868 unused defect witnesses each individually independent of paired span. Of these12730 never appeared in any paired merge cycle,27 required novel gate witness,111 used earlier-contained ordinary witness. The enlarged rank added11969 dimensions total (not all unused witnesses mutually independent). Every one of1132 Delta1 blocks has exact full basis rank and singleton quotient. General GF(2) rank and total patch diameter controls remain:33734 directed actual paths,90688 path vertices,368865 cycle diameter pair checks,20866 defects all covered. The exact independent proof is above; controls exercise both adaptive branches and do not replace it.
