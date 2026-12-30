# Generic rank-one limit hull flips inevitably supply offending triangle-edge facets

This gives a deeper obstruction to the specific 5D tangent-lift edge-blocker completion (T2335), beyond the single genuine seed T2385 and its DHJ transfer T2430. The mechanism works for an arbitrary generic tangent-parameter bank on a selected macro line. In particular choosing a clever monotone ordering of the u parameters alone does not avoid the residual mixed triangle candidate. The physical theorem below uses allowed generic choices of the auxiliary guard parameters and sufficiently small delta and zonotope scale, not every conceivable auxiliary polytope. It does not obstruct five-dimensional nonsimplicial near-one transversality in general.

## 1. A forced hull flip in the normalized adjacent-suffix problem

Fix a macro line with k>=6 distinct ordered parameters s_i and generic distinct |u_i|<1/4. Generic here includes no collinear triple of points (s_i,u_i). Let beta range through

    J=[-2 max_i u_i,-2 min_i u_i] subset (-1/2,1/2),

and define continuously moving planar points

    (s_i, F_i(beta)),   F_i(beta)=|u_i+beta/2|-beta u_i-beta/2.

These are the exact height constraints for a quadratic score on two adjacent suffixes in the zero-curvature limit along the macro line. Indeed write the local suffix coordinate v=t-t0, b=beta-1, and

    Q_0(s,v)=A(s)+v^2+b v,

where A is affine. The tangent evaluation at suffix v is

    A(s_i)+v^2+b v+u_i(2v+b).

At v=0 and 1, the two values differ by beta+2u_i. Nonnegativity at both is exactly A(s_i)>=F_i(beta). The minimizing integer suffix is v=0 when beta+2u_i>0 and v=1 when beta+2u_i<0. Since |b+2u_i|<2 and b is in (-3/2,-1/2), no integer v outside {0,1} can tie the minimum: the unconstrained minimizer -(b+2u_i)/2 lies strictly between zero and one (using |beta|<1/2, |2u_i|<1/2). Thus a linear upper support of the F points yields a supporting normalized score on all the integer suffix rows, not just on these two.

At beta=-2 max u, all labels are on the negative branch of the absolute value. F is a negative nonzero affine rescaling of u (slope -(1+beta)). Its upper convex hull in s order is precisely the lower convex hull of the original (s,u) stock. At beta=-2 min u, F is a positive nonzero affine rescaling (slope 1-beta), so the upper hull is the original upper convex hull. The endpoint hull vertex lists differ: all s distinct, the two lists share the two extreme s labels, and because the stock is noncollinear at least one inner vertex belongs to one list but not the other.

Along a continuous one-parameter motion of planar points with fixed distinct abscissas, the list of strict upper-hull vertices is locally constant wherever no upper supporting line contains three labels. At both endpoint parameters the hull is nondegenerate by no three collinear original (s,u) points. Therefore at some INTERIOR beta_* in J a line A(s) supports above the F labels and has at least three contacts. With generic data it has exactly three contacts and none of the k labels sits at the absolute-value cusp at beta_*. To justify the generic qualification, on any fixed assignment of signs sigma_i=sign(u_i+beta/2) the F values are affine in beta:

    F_i=(sigma_i-beta)u_i + (sigma_i-1)beta/2.

A specified triple's collinearity equation is an affine polynomial in beta whose slope is nonzero generically (the determinant against columns 1,s varies nontrivially with each independent u). If all three signs agree its possible root is beta=±1, outside J, since the original points were not collinear. Otherwise the interior root beta_* is a rational function of those three parameters. At such a root the additional fourth height depends nontrivially on its independent u (coefficient sigma-beta_* never zero in J), so a quadruple contact is a proper algebraic exclusion after clearing the nonzero determinant denominator. A cusp equality beta_*=-2u_j is also a proper exclusion: if j is outside the triple vary its u independently; if it is in the triple, fixing beta=-2u_j and varying one other independent u gives a nonzero collinearity coefficient at |beta|<1/2. There are only finitely many triples, fourth labels and sign assignments. This proves the required open dense generic conditions, using no numerical general-position assumption.

The three contact labels at beta_* necessarily use BOTH suffixes v=0,1 strictly. If they all used the same v, their F values would be the same nonzero affine rescaling of the u values, contradicting the no-three-collinear assumption. In particular the hull flip gives three different macro labels, not a repeated macro contact.

There is a further automatic rank fact. Put w_i=v_i+u_i for the three chosen contacts. Their first two lifted mean coordinates (s_i,w_i) are affinely independent. Otherwise w_i is an affine function of s_i on these three labels. On the contacts,

    A(s_i)=-(b+2v_i)w_i+v_i^2.

Two of the three have the same v, hence determine A as the corresponding affine expression in that affine w(s). For the odd-v contact to lie on it would require w_i=1/2 (equating the v=0 and v=1 formulas). But w_i belongs to (-1/4,1/4) or (3/4,5/4), impossible. Also A's slope is nonzero: its values on the two same-v contacts differ because u distinct and their coefficient -(b+2v) is nonzero.

Choose any integer t0>=2 with t0+1 <= M-1, e.g. t0=2. In global scaled coordinates the exact limiting score is

    Q_0(s,t)=A(s)+(t-t0)^2+b(t-t0).

It has exactly the chosen three original zeros on the line, and strict positive scores on all the other original rows, including suffix endpoints t=0,M+1. At suffix zero its base value A(s)+t0^2-b t0 is strictly positive throughout the full letter abscissa interval: A majorizes all F labels, whose absolute magnitudes are bounded by 1 (|u|<1/4, |beta|<1/2), and t0>=2 makes the added term larger than four. The affine extension between extreme letters preserves this lower bound.

This is already a uniform obstruction to trying to choose u merely so no mixed three-distinct-macro support can occur when the normalized tangential curvature vanishes. The intermediate hull flip is forced, not a special numerical configuration.

## 2. One-line genuine auxiliary-edge simplex for arbitrary generic row parameters

Use the scaled physical one-line stock of T2335/T2385,

    A_it=(s_i,t+u_i,s_i^2,s_i(t+u_i),t^2+2t u_i),
    t=1,...,M.

It is an invertible affine-rescaling of the actual tangent-Veronese lift on a planar line. Choose M sufficiently large after the finite s,u bank is fixed. The ordinary auxiliary centers are all endpoint labels at t=0,M+1, plus for each distinct macro pair i,j a center with s_lambda in a small open interval about their midpoint and the three centers

    (s_lambda,0,s_lambda^2,0,0),
    (s_lambda,0,s_lambda^2+C_ij e_ij^2, +K_ij e_ij^2/delta,0),
    (s_lambda,0,s_lambda^2+C_ij e_ij^2, -K_ij e_ij^2/delta,0),

where e_ij=s_j-s_i and independent C_ij>1/4,K_ij>0 are allowed rational parameters. Use auxiliary C=conv(centers) and Z the centered sum of segments from the same generator families as T2335: all nonzero four-label planar-null directions for suffix offsets in {0,1}, all center differences, and the five coordinate axes. Parallel generators may be normalized/deduplicated. Put G=C+tau Z, and take the actual hull of G and the originals.

Take genericity also to exclude three-collinear planar mean triples of distinct macro indices in the finitely many offsets r in {0,1} (a proper linear exclusion in the independently variable u values). Thus the four-label planar-null relation is unique up to scale for all relevant patterns. Choose four distinct macro labels at one suffix r=0. By genericity [1,s,u] has rank three and their nonzero planar-null relation yields the pure moment vector

    w=(0,0,W_ss,W_st,0),

where W_ss and W_st are both nonzero generically. Indeed vanishing of W_ss or W_st would be respectively the determinant exclusions [1,s,u,s^2] or [1,s,u,su] on these four labels. These are proper polynomials (use u=s^3 for the first and u=s^2 for the second). So w is one of the recorded generators.

For the forced three contact labels of section 1, define an affine family Q_a by t^2 coefficient 1, st coefficient a, s^2 coefficient -a W_st/W_ss; determine its remaining three coefficients (constant, s-linear, t-linear) by the three exact actual tangent-evaluation zeros. This is an invertible linear system by the planar mean rank just proved. Thus Q_a=Q_0+a R with Q_a(w)=0 identically. The score at a=0 is precisely the limiting support from section 1. For all sufficiently small |a|, every other original value stays strictly positive.

For a bounded sigma put a=delta sigma. All pair ordinary centers and all endpoint centers have strictly positive Q_0 values. The scaled covariance guard values tend, as delta->0, to

    Q_0(s_lambda,0) ± K_ij e_ij^2 sigma.

Choose the K parameters so the positive ratios Q_0(s_lambda,0)/(K_ij e_ij^2) are distinct (an open dense exclusion, with no loss of their required positivity). The first minimum-center zero as a increases is then a unique negative covariance guard, at a_C=delta(sigma_*+O(delta)), with simple decreasing evaluation and strict gaps to all other centers, for sufficiently small delta. All three original zeros persist and every other original remains strict there.

We ensure that, aside from generators parallel w, every generator has a nonidentically-zero evaluation on Q_a. For all planar-null directions, the only way both Q_0 and R can vanish identically is tt=0 and st=(W_st/W_ss) ss, exactly proportional to w (the constant and linear parts have no effect on planar-null directions). Coordinate directions are not identically annihilated: tt=1, st has derivative one, ss has nonzero derivative, t-linear coefficient b-2t0!=0, and A has nonzero slope as shown above.

Choose the ordinary center parameters lambda generically to make their Q_0 values distinct, also from endpoint values, since Q_0(s,0) is affine with nonzero slope. Both covariance guards of the same pair share that Q_0 base score, but their affine R-evaluations are distinguished from each other and their ordinary center for small delta (the terms ±K e^2/delta dominate fixed C terms). Different pair groups remain distinguished by their Q_0 values.

For endpoint centers on one fixed suffix v_e=t_e-t0, t_e=0 or M+1, their Q_0 affine evaluations are distinct generically. If one of two labels is not among the chosen triple, vary that independent u with coefficient 2v_e+b!=0, while Q_0 is determined by the triple; this is a proper algebraic exclusion for each possible triple/sign pattern. If both are in the triple with the same chosen v_i=v_j, their endpoint difference is exactly 2(v_e-v_i)(u_i-u_j)!=0. If the two triple labels use different v, say v_i=0 and v_j=1, then u_i>u_j and their endpoint-score difference is

    2v_e(u_i-u_j)+beta+2u_j.

The last term lies strictly between -2(u_i-u_j) and zero; hence this difference is nonzero both for v_e<=0 and v_e>=1. Endpoint values from suffix M+1 are strictly larger than all suffix-zero endpoint values for sufficiently large M, as their positive quadratic growth dominates the fixed finite coefficients. Thus every distinct center difference is nonidentically evaluated on Q_a.

At a_C, the minimum of Q_a on G equals

    min_center Q_a - tau sum_g |Q_a^linear(g)|,

strictly negative for tau>0 because the generators span all directions. Slightly earlier the unique center minimum is positive, and thus the displayed minimum is positive for sufficiently small tau. By continuity there is a root a_tau near a_C where the center is still unique and all other originals strict. Avoid the finitely many a-roots of the nonidentity generator evaluations: for any fixed such a in the relevant neighborhood the zero-support identity determines at most one tau, as the summed absolute value is positive. Choose sufficiently small rational tau avoiding these values and preserving all designated original row facets. Locally the support score at this root is affine in a with nonzero slope (the simple center-crossing slope dominates the fixed-sign zonotope perturbation for small tau).

The exposed auxiliary face is exactly a genuine segment parallel w (unique center, exactly the parallel-w segment direction(s) free). Its two endpoints plus the three original contact vertices are affinely independent. Their original triple difference space has dimension two and injects to the planar mean coordinates. The nonzero planar-null w adds a third independent direction. If the connection from an original point to one auxiliary endpoint lay in the span of these three directions, every Q_a would tie that endpoint to the original triple, since it annihilates those directions. But on the fixed local sign cell its affine score has a simple zero at a_tau, not an identity. Hence connection adds the fourth independent direction. With exactly these five exposed points, they are the vertices of a genuine exposed four-simplex facet.

Every designated row square is strictly positive on all centers (endpoint suffixes are outside [1,M], the other centers have t and tt zero, so the designated value there is t0^2>0). Shrink tau to preserve these strict margins. Generic rank five for each original row, previously proved by the original u determinant exclusions, ensures actual designated facets, whose parabolic s projection exposes every original row label as a vertex. This verifies an ordinary physical 5-polytope, not merely a limiting support pattern.

Thus the original auxiliary-edge blocker on a single rich line has a genuine residual triangle-edge simplex for all generic s,u banks (after the stated allowed generic auxiliary parameter choices, sufficiently large M and small delta,tau). The previous explicit seed was not an isolated source of this failure.

## 3. Extension to a full DHJ block

The same argument transfers to the near-one ratio DHJ edge-blocker construction, with the selected full varying-coordinate macro line L and positive-weight projection as in T2430. There is no need to seed its tangent parameters near the old numerical example: choose the selected line's generic u arbitrarily in the open dense set above. Every macro's abscissa in the adapted e,d frame lies between the extreme letters of L by that positive-weight projection, and all macro-pair centers can be chosen on their corresponding segment. Hence the strict positivity of A(s)+t0^2-b t0 on the full letter interval, proved in section 1, applies to every center lying on L. It also supplies the same required finite strict margins for all endpoint centers.

Use precisely the collinear macro-pattern generator list allowed in T2335/T2430 (all actual four-original contacts are collinear by the earlier guard theorem). A different line not parallel to L has a strictly positive limiting square score at ordinary centers off L; its covariance guard has positive leading contribution from the sufficiently large independent C parameter. Thus the first center zero occurs at one of the selected-line negative cross guards exactly as above, and original points off L retain a strict positive leading transverse square. For collinear-pattern generators on lines not parallel to L their leading moment evaluations are nonzero by the same two cases in T2430: with >=3 distinct macros the line-line moment coefficient is nonzero by the generic Vandermonde exclusion; with two repeated macro pairs the cross moment coefficient is nonzero by their distinct suffix offsets. Lines parallel to L give the same pure-moment argument as section 2. For center differences use the T2430 generic base-center proof: an ordinary center's score varies nontrivially with its own lambda (offparallel line direction gives a nonzero quadratic coefficient, parallel gives the nonzero slope of A); different off-line endpoint macro scores are distinguished by leading transverse squares or independently variable off-line u coordinates, and same-macro endpoints differ in the next coefficient; on-line endpoint distinctness is the explicit generic proof above. Nonparallel guard coefficients C may be chosen independently to exclude remaining leading coincidences, and parallel covariance differences at the same ordinary center have nonzero R-evaluations from their independent K. These finite exclusions hold after clearing denominators; the existing T2430 choices take rational delta small after all macro and u parameters. They therefore identify every remaining possible generator identity with a parallel-w direction, exactly as in section 2.

The same small-tau root argument now gives an actual residual mixed simplex in the full DHJ stock, preserving all designated high-transversal row facets and retaining the vanishing auxiliary proportion for arbitrarily large M. In particular generic choices of tangent offsets on the selected line cannot by themselves complete this specific zonotope method. As in T2430, this is a method obstruction, not an impossibility of arbitrary 5D ordinary nonsimplicial near-one polytopes or even of substantially changed auxiliary completions.

## 4. Exact independent replay

Run python3 check.py. It constructs multiple actual rational one-line stocks with different s_i,u_i rather than using the old seed. It locates interior hull flips by exact enumeration of cusp-sign cells and three-label collinearity times, verifies each has three distinct macros, both suffixes and actual planar-mean rank, reconstructs the full auxiliary center and planar-null generator inventories, and certifies a genuine mixed simplex at exact rational a,tau. It verifies positivity of all nonselected original and auxiliary center/segment support expressions, the affine rank-five certificate, all desired rich designated row facets, and all finite strict gap/sign restrictions. This finite physical replay concerns the one-line mechanism; the DHJ transfer above is analytic and relies on the same already-established generic off-line exclusions as T2430, with the new generic on-line hull-flip construction replacing its seeded line.
