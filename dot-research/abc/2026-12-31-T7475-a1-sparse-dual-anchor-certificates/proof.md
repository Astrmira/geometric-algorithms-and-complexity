# A1: sparse dual certificates for quantized cosine anchor comparisons

## What gets stored

Let B be the matrix of m known unit anchor columns b_j. Query q is a true unit vector, but only trusted intervals l_j≤⟨q,b_j⟩≤u_j have been observed. For a pair of unit stock candidates write d=x_i−x_j, so its signed real-cosine score difference is ⟨q,d⟩. A predictor record stores the indices and signed coefficients of a sparse vector y, and a valid upper bound R≥‖d−By‖. Then the scalar

    L(y,R) = Σ_{y_j≥0} y_j l_j + Σ_{y_j<0} y_j u_j − R

is a guaranteed score-difference lower bound for the actual query. This follows by expanding d into By and a residual and using the unit norm of q. Any record may be used even if the remaining anchor intervals are unknown. Store several records per common comparison edge if useful; the maximum of their valid lower bounds is valid. A positive bound proves i wins; failure to prove it calls for another certificate or the reference scores. This targets repeated pairs in actual greedy/beam comparisons rather than pretending to cover all O(n²) pairs with constant storage.

Coefficients may themselves be quantized: recompute a conservative residual radius for the *stored* coefficients, or if only the old radius is known add Σ|y_j−ŷ_j| by unit anchor norms. If the reference kernel has additive score errors ε_i, ε_j relative to real cosine, use an outward lower bound exceeding ε_i+ε_j to prove that strict comparison; a real tie does not establish an exact native tie. Actual score bounds, inclusion of fallback in all ambiguous cases, memory traffic and throughput require separate implementation and measurement. The theorem changes no production code.

## When is this certificate complete?

Assume at least one feasible unit query. With R equal to the true residual norm, the supremum of L(y,R) over all real y equals the minimum of ⟨q,d⟩ over the *closed unit ball* and observed intervals. In particular if rank(B) is less than ambient dimension this equals the true minimum over unit **sphere** queries. Thus in that case every strict universal win admits a finite record proving it. For proof of a positive threshold τ use supremum>τ, not merely equality.

To see the dual identity put separate nonnegative multipliers A,C on the lower and upper inequalities. Minimizing over the ball the Lagrangian ⟨q,d⟩+A·(l−Bᵀq)+C·(Bᵀq−u) gives A·l−C·u−‖d−B(A−C)‖. For a fixed signed y=A−C the best choice takes positive and negative parts since l≤u. Interchange the infimum over the compact convex ball with the supremum over multipliers by the finite-dimensional bilinear minimax theorem (compact side is q; affine continuous on both sides). The supremum over multipliers before this interchange gives infinite penalty for any infeasible q and the original objective on feasible q. This proves equality of values even at tangencies, not necessarily attainment by multipliers.

For sphere exactness fix the projection of a ball minimizer onto V=span(B). The remaining orthogonal norm can always be filled up to the sphere when V is proper. If d has nonzero residual choose the filled part antiparallel to it; if it has none, filling does not affect the objective. All anchor readings are unchanged and the objective does not increase. Conversely the sphere is contained in the ball.

## Sparse upper bound and sharp obstruction

Let r=rank(B). Every *finite* coefficient witness can be replaced by a record on at most r anchors with at least as strong a bound. For fixed z=By, maximize A·l−C·u subject to B(A−C)=z and A,C≥0. This feasible finite-dimensional linear program is bounded above by ⟨q,z⟩ at any consistent query. It has an optimal basic feasible solution with at most r nonzero variables, and the residual norm ‖d−z‖ is unchanged. Alternatively eliminate linearly dependent signed atoms by a linear null move in a nondecreasing objective direction until one coefficient vanishes; boundedness prevents an increasing recession. The LP proof suffices without an online LP: it is a certificate-size result and not an assertion that the best support is free to find.

The number r sometimes really is necessary. Take r orthonormal anchors, an extra free dimension, stock candidates x±=±(Σe_j)/√r, and exact readings t_j=1/(2r). Such a unit query exists by filling the free coordinate. With all anchors the signed score gap is positive and is certified with zero residual. On any proper subset, fix even all but one anchor at the observed values and assign the missing coordinate −√(1−(r−1)/(4r²)). This is compatible with the retained observations and makes the comparison negative. A record supported on the proper subset therefore cannot certify the win. This is about the support of certificates, not a claim that every ordinary query requires r reads.

## Necessary boundary distinctions

1. The supremum can fail to be attained. In dimension two with anchor e₁ observed at exactly 1, the only query is e₁. For d=e₂ the true minimum is zero, but every finite y yields y−√(1+y²)<0. A real difference equal to this d is realizable by two unit candidates with a shared component, or use d=2e₂ and stock ±e₂. A tie which always goes to one ID may thus have no finite record certifying its zero margin.
2. If the anchors span the whole ambient space, sphere and ball can differ with interval readings. In two dimensions take coordinate anchors with observed intervals [0,3/5] and [0,4/5]. The sole compatible unit query is (3/5,4/5), giving e₂ a strict win over e₁. The ball also contains (3/5,0), reversing the order. Every dual record remains safe, but the absence of one cannot prove ambiguity among true unit queries.
3. Sufficiency for a fixed bank of short records does not imply necessity for that bank. Exact joint certification applies to the supremum over all coefficients as specified. A finite native floating kernel is not interchangeable with real unit geometry.

## Independent controls

The verifier uses actual integer radius-five three-dimensional stock/query points, signed coefficient approximants rounded before computing their residuals, and outward-bucketed anchor readings. It tests 13,920 pair/bucket combinations under three sparse masks and 78,300 individual query comparisons. On this small stock 2,060 strict wins certify; 806 are obtained by the two-anchor mask where neither individual mask certifies. These are real geometry checks, not a latency or production rate. A separately derived analytic one-anchor primal minimizes f(t)=at−b√(1−t²) (b>0) on the observed interval. Its unconstrained minimizer or an active endpoint and explicit dual optimize to the same value; 3,510 rational-Pythagorean-endpoint boxes test the endpoint signs and exact equality using only integer arithmetic. The limiting examples and support bound are also checked independently as finite controls.
