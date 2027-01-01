# A3 — universal Euclidean length equality under curvature pinching, now with sharp converse examples

The prior continuous-curve theorem `A3-universal-rim-normal-curvature` proved that every regular C² strictly convex closed curve whose positive curvature radius ratio is R/r≤2 has a strictly navigating rim on every finite sample. The independent `A3-rim-navigation-exact-length-equality` theorem implies that all those samples satisfy the actual U=C length optimum identity. Previously the sharpness of pinching two was shown only for the rim property. This supplement proves it is also sharp for the **actual unrestricted-versus-plane length equality**. It uses a generalization of the independent exact ellipse transition construction.

## 1. General symmetric tip theorem

Let Γ be the boundary of a compact strictly convex body in the plane, regular C², symmetric under both coordinate reflections. Suppose q=(0,b) is the top endpoint and p=(0,−b) its opposite bottom endpoint, b>0, and

    2b κ(q) < 1.

Then there exists a true seven-site stock on Γ whose unrestricted and plane Euclidean strict navigation length optima satisfy C>U. In fact the construction below determines their limiting forced-edge-subtracted prices.

The right boundary has the graph (f(y),y) for −b<y<b, with f(y)>0, f(±b)=0, f even and strictly concave. This follows from convexity of the body and its two reflections; strict convexity excludes any straight portion of its boundary. The graph is C² at all −b<y<b: the tangent direction cannot be horizontal in the interior of this interval, since its horizontal supporting line would then attain the extreme y there, contradicting uniqueness of the top or bottom. Thus f is differentiable there, and f'(y)<0 for 0<y<b (strict concavity and evenness).

The squared bottom distance as a function of y is

    G(y)=f(y)²+(y+b)².

At q the normal chord length is 2b, so 2bκ(q)<1 makes q a strict nontrivial local minimum of the squared distance from p along Γ, by the earlier continuous theorem's exact second derivative. Hence G(y)>4b² for y sufficiently near b from below. Also G'(0)=2b>0 because f is even and differentiable. There exists c∈(0,b) simultaneously satisfying

    G(c)>4b²,      G'(c)>0.                                  (1)

If G(0)≥4b² this follows immediately by increasing slightly from zero. If G(0)<4b², choose a level strictly between 4b² and some attained G(y)>4b². Starting from the last crossing of this intermediate level before that y, all subsequent values up to y are greater than the intermediate level. The mean value theorem provides a point with positive G' in this interval, where G>4b². This proves (1) without assuming any uniqueness of extrema.

Set h=f(c), R=(h,c), L=(−h,c), A=sqrt(h²+(b−c)²), D=sqrt(h²+(b+c)²), H=2h. The exact strict macro inequalities are

    D>2b,   D>A,   H<2A,   A<H.

The first follows from (1), the second from c>0, and H<2A from c<b. For the last, G(c)>4b² implies h²>(b−c)(3b+c)>3(b−c)²; in particular A²=h²+(b−c)²<4h². The squared top-distance function f(y)²+(y−b)² has negative derivative at c (f>0,f'<0,c<b), while bottom distance has positive derivative by (1). Squared distance to the opposite macro point also decreases as y increases locally on either side, because f'(c)<0.

Choose a small η>0. On the right graph take R0,R1 at heights c+η,c+2η. On the left graph take L0,L1 at heights c,c−η. Let T1=q and B=p. Choose T0 on Γ a sufficiently small arclength to the right of q, at positive horizontal displacement; one may take arclength η itself. The actual T0−q displacement has positive horizontal part of first order η and vertical part o(η) (in fact O(η²) by regular C² tangency). For small η the seven sites are distinct, in strictly convex cyclic order R0,R1,T0,T1,L0,L1,B. The local minimum at q implies |T0−B|>2b.

Exactly the same strict group comparisons as in the ellipse construction now follow from these analytic derivatives and macro inequalities:
- R1 closer than R0 to each actual top and left target, R0 closer to B. At each relevant macro target the derivative in increasing right height is strict; continuity controls the nearby actual target.
- L0 closer than L1 to each actual top and right target, L1 closer to B by the reflected argument.
- T0 closer than T1 to each actual right target, T1 closer to each actual left target, from the positive horizontal tangential displacement and the opposite nonzero macro horizontal components. T1 closer to B by the strict local minimum.
- L0 closer than R0 to B by (1). R0 closer than L0 to T1 by decrease of top distance with y, and still closer to T0: the first-order change −2(T0−T1)·(R0−L0) in that squared-distance difference is negative because the two horizontal components have the same positive sign and nonzero limiting R0−L0 horizontal component.

This provides every comparison used in the seven-site proof; for completeness the cost and row details follow.

## 2. Actual mandatory rows, two price limits and C>U

The unique nearest-other edges are the three small pairs and the vertical T1B, so

    F={R0R1,T0T1,L0L1,T1B}.

In particular for B, T1 distance 2b is shorter than T0 distance (strict local minimum) and all R/L distances (D>2b); every close-pair member instead has its literal partner at vanishing distance. These four compulsory edges occur in every strict navigator.

Buy the three optional edges R1T0, L1T1, R0L0. All ordered rows are served: R0's R1 pays top/left and L0 pays B; R1's R0 pays B and T0 pays top/left (A<H); T0's T1 pays left/B and R1 pays right; T1's T0 pays right, B pays bottom and L1 pays left; L0's L1 pays B and R0 pays top/right; L1's L0 pays top/right and T1 pays B (2b<D); B's T1 pays right/left (A<D) and top. Each within-pair target row is direct. Thus limsup(U−W0)≤2A+H.

The four R/L sources each have an uncovered mandatory-only row, specifically R0→B, R1→T1, L0→T1,L1→B. Every graph must buy an optional edge incident to each. In addition T0→R0 can only be served by a right candidate: its own T1 is worse, the left candidates have macro distance H>A and B distance D>A. Likewise T1→L0 can only use a left candidate. Every graph must therefore buy two distinct top-side edges, costs tending to A each, touching at most two of the four R/L vertices. At least two R/L sources still need new incidences outside these. Those can be jointly paid by one horizontal R-L edge (cost→H), or by at least two side edges (each cost≥A−o(1)); the same-cluster pairs were already forced. Because H<2A, the limit lower bound is 2A+H. Consequently

    lim_(η→0)(U−W0)=2A+H.

Every R-L chord properly crosses the compulsory vertical T1B: its endpoints have opposite horizontal signs and heights near c∈(0,b). Therefore a plane graph cannot share any optional edge between two of the four R/L active sources. It must buy at least four distinct such side edges, each cost≥A−o(1). Conversely the literal plane graph

    F ∪ {R0T1, R1T0, L0T1, L1T1}

serves all the rows. The previously displayed free graph's R0→B now uses T1 (2b<D) and L0→top/right now uses T1 (same top group and A<H); all its other payments remain. Right two top-side chords are nested in cyclic order, left two meet T1, and none crosses the compulsory vertical. Thus

    lim_(η→0)(C−W0)=4A,

and the actual residual ratio approaches 2A/(A+h)>1. For all sufficiently small η there is strict C>U on Γ, proving the symmetric tip theorem. It does not require any generic unrelated distance inequality; all needed decisions are strict.

## 3. Sharp universal curvature pinching threshold for U=C

For every C² regular strictly convex closed curve of everywhere positive curvature, let r,R be its minimum and maximum curvature radii. If R/r≤2, the previous continuous theorem proves universal navigating rims, including the endpoint; the previous discrete theorem then proves every finite Γ stock has U=C, indeed every unrestricted optimum is plane.

For each δ>0, the analytic sharpness curve from the earlier curvature packet

    ρ(θ)=1+(1+δ)cos^(2m)θ,      2(1+δ)/(2m+1)<δ,

with coordinates

    x_old(θ)=cosθ+(1+δ)cos^(2m+1)θ/(2m+1),
    y_old(θ)=sinθ+(1+δ)∫₀^(sinθ)(1−u²)^m du,

is symmetric under both coordinate reflections (from the parity of cos/sin and their odd antiderivatives). Swap its coordinate axes so the radius maximum at θ=0 becomes q=(0,b), with b=1+(1+δ)/(2m+1). Its opposite normal chord has 2b<2+δ=ρ(q). The earlier proof already established this is a regular analytic strictly convex boundary, with curvature radii min=1,max=2+δ. Thus q meets the symmetric tip theorem, producing an actual seven-point C>U stock on this analytic curve. No numerical approximation of curvature pinching is used.

It follows that the exact largest universal curvature-radius pinching ratio c for which *every* C² strictly convex positive-curvature curve with R/r≤c has U=C on *every* finite stock is **2**, with endpoint included. This is stronger than the earlier sharpness at the level of the rim property alone. It is a universal shape-class threshold, not a classification of all individual curves above the threshold (many such curves, e.g. some ellipses, may still have universal U=C).

## 4. Native exact controls

For rational δ the displayed curve is a finite binomial antiderivative polynomial of rational unit-circle coordinates. The verifier finds a literal rational normal-angle point with G>4b² and derivative in the toward-top direction strictly positive: in swapped coordinates and original angle θ, this derivative condition is x cosθ < (y+b) sinθ, since y decreases with θ between zero and π/2. It uses exact rational rotations to choose the seven actual sites at two small parameter scales, verifies all required strict row/nearest/plane comparisons, and independently solves the full remaining optional-edge cover family in both free and plane cases using exact outward integer square-root price intervals. Five distinct δ values (down to 1/100) produce strict actual C lower > U upper in every finite instance. The universal threshold argument is analytic and covers arbitrary real δ>0.
