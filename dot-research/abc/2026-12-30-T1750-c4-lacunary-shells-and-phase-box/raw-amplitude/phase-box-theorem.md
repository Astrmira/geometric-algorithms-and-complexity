# Exact rational box exclusion from the reciprocal phase-free quadratic identity

For every actual pair of known ordered projective directions, let A be its forward middle angle gap and D_i,D_j its raw normalized endpoint differences. With t_i=tan(pi D_i), t_j=tan(pi D_j), and s=(r-1/r)/2, the earlier exact identity is

    t_i²+t_j²-2 t_i t_j cos(2 pi A)-s²(1-cos²(2 pi A))=0.

Suppose rational closed intervals I_A subset [0,1], I_i,I_j subset (-1/2,1/2) are proposed, and true stretch is known in [RL,RH] with RL>1. Evaluate tangent intervals at the outer endpoint bounds (tan is strictly increasing here), evaluate cosine on the gap interval using monotonicity on [0,1/2] and [1/2,1], and use the exact rational interval s²∈[((RL-1/RL)/2)²,((RH-1/RH)/2)²]. All sine, cosine and tangent endpoint enclosures are computed using elementary alternating-series tails and outward Machin pi intervals. For tangent endpoints the rational argument upper bound is required below pi/2; ordinary finite candidate boxes such as |D_i|<0.49 have this property. Cosine endpoints at A=0,1/2,1 are exact, and near pi its lower bound is clipped conservatively to -1. Perform rational interval products and squares (a square interval containing zero has lower endpoint zero).

If the resulting interval for the left-hand side strictly excludes zero, the three actual angular quantities cannot be jointly in their closed boxes. Therefore the six affine alternatives

    A<=lo_A OR A>=hi_A OR D_i<=lo_i OR D_i>=hi_i
       OR D_j<=lo_j OR D_j>=hi_j

cover all actual geometry. The direction-order/wrap premise is checked independently, and raw differences use the existing two cut shifts. Exact prefix partitions are valid. The branch generator records only the rational endpoints and stretch bounds; a checker independently recomputes the whole interval exclusion. A floating candidate bisection may select large useful boxes, but no floating value is used as evidence.

When applied in the current eight-site refinement, the lower stretch RL must satisfy RL²<10 with the separately established G=10 exact global exclusion, and RH²>target G. If no such lower theorem is being invoked one can instead use RL=1 with the interval formula still valid (our present code uses RL>1). This is a distinct stronger local phase-coupling cut, not a new contrast bound without all atlas leaves.

The replay compares exact interval residuals against actual rational principal directions and actual stretch, using atan angle enclosures to form the actual boxes. It also constructs small explicit impossible boxes yielding both signs of strict residual exclusion.
