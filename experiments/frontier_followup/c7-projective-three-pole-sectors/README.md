# Three explicit isolated-pole sectors cannot retain the original C7 traces

The earlier positive projective + Möbius example showed an intrinsic old trace loss in one very small parameter neighborhood. This result gives **three homogeneous-ratio sectors of the exact admissible chart**, with no absolute lower bound on the small denominator, in which retaining all original 550 traces is impossible under **every subsequent Möbius map**:

| Pole site p | Required old trace lost | Sufficient sector beyond positive denominators |
|---|---|---|
| 56 | (56,83,110) | d_38,d_51,d_109 ≥ 2 d_56 |
| 82 | (4,31,82) | d_12,d_56,d_109 ≥ 2 d_82 |
| 109 | (25,82,109) | d_54,d_56,d_81 ≥ 2 d_109 |

The table requirements use only the named denominator ratios; other site denominators still must be positive but can also approach zero. Each sector contains an open region of arbitrarily small positive d_p along its own distinct genuine projective face. This is not a lower bound on all missing traces and does not bound the final count at 550: exchanging several old traces for several new ones remains a distinct question.

The verifier uses original exact rational sites and the canonical projectivity about the centroid of anchors (0,26,108,134). It reconstructs an original strict ball for each old trace. The exterior blocker is a required point strictly between two outsider points in the reference configuration. The convex relation survives projectivity by positive reweighting of coefficients; hence no strict exterior ball can pick out all target points. The same convex premise directly excludes a strict affine halfspace trace.

The interior blocker uses a signed affine circuit with coefficients c_i positive on its requested labels, negative on its excluded labels. After projectivity the coefficients reweight by d_i. Its signed squared-norm gap has sign equal to Σ_i s_i/d_i, where s_i=c_i||p_i−o||². The pole site p is in the target with s_p>0. In each case the verifier proves Σ_(s_i<0)|s_i|/s_p<2. Therefore d_i≥2d_p on those three negative sites forces a strictly positive gap, contradicting a strict interior ball. Any other positive terms only strengthen the exclusion. A Möbius map pulls a ball back to one generalized spherical side, all of which have now been excluded. No movement of witnesses, mesh, or ball-center optimization is assumed.

Finally the exact 36-vertex closure of the full admissible chart is reconstructed from 21 source planes. At each of the three pole faces its vertex barycenter has d_p=0 and every other denominator positive. An explicit nonzero radial cap, recorded in CHECK.txt, yields the sector with strict inequalities. This establishes a true pole-reaching open region, not a larger fixed numerical radius.

Replay:

    python -B verify.py ../c7-550-affine-anisotropy/SITES.json | diff - CHECK.txt
