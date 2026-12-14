# All twenty C7 projective facet centers now have a certified intrinsic old-trace loss

This supplement closes the last two projective denominator-facet centers, site labels **107 and 134**, in the exact 550-trace reference geometry. About each rational facet vertex barycenter there is an explicit parameter cube (intersected with positive denominators) where the original strict trace **(12,81,108)** has neither interior nor exterior spherical realization. No subsequent Möbius map can retain that old label because the strict affine halfspace case is excluded as well. Together with the 18-facet companion, this proves a pole-reaching old-loss neighborhood near every facet center. It is not a statement about every point on every facet or about whether some different non-retentive chart can have 551 traces.

The two exact inside circuits are (6,12,54,55,81) and (12,48,54,55,81). Neither uses the active pole, so its positive center gap stays positive by the same affine-denominator reciprocal bound. The outside circuit (0,12,56,81,107) has a positive finite center gap at facet 134. At facet 107 it instead contains the **actual pole with favorable positive sign**. For any positive chart ε-close to that barycenter, the pole site's denominator is at most ε times its coefficient ℓ¹ norm, hence its positive reciprocal contribution dominates the two negative terms, whose denominators are bounded away from zero. The verifier checks the rational inequalities explicitly for both mechanisms. This is not an evaluation of a chart at a point with a zero denominator.

The signed affine circuit also excludes a strict halfspace by exact cancellation, and a Möbius pullback of a strict ball is one such generalized spherical side. Radially contracting from each face barycenter toward the identity gives positive charts with arbitrarily small active denominator while staying inside the certified box. The complete 36-vertex admissible chart and the original exact strict old-trace witness are recomputed.

Replay:

    python -B verify.py ../c7-550-affine-anisotropy/SITES.json | diff - CHECK.txt
