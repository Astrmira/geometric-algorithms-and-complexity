# Zero-margin tip epigraphs: slope-ordered curvature, static linear nets, and a quadratic persistent-prefix obstruction

## Main partial result for the original C4 affine law

For any fixed inner slope 0<=lambda<3 in the axis-parallel affine law

    a_s=exp((lambda+1)s+c), b_s=exp((lambda-1)s+c),
    kappa_s=a_s/b_s²=exp((3-lambda)s-c),

choose a fixed sufficiently narrow normalized horizontal tip depth gamma>0 (specified below). The left ellipse boundary near that tip has an exact global C² convex continuation F_s, such that the following unbounded ordinary epigraph translates have **linear** strong nets on arbitrary finite planar stocks, across all real scales s:

    A(s,t,l)={ (x,y): x >= l+F_s(y-t) }.

The same holds with strict inequalities. Moreover their dual upper envelope for m sample labels has a canonical complement subdivision with O(m) cells and constant-size defining sets, after ordinary finite-sign genericity. The key structure is not algebraic degree: the curvature expressed as a function of tangent slope is strictly ordered in s, giving a monotone birth order for sample winners.

For the original actual left-tip cap with horizontal depth at most gamma a_s, membership is **exactly** A(s,t,l) intersected with the prefix x<=l+gamma a_s, where l=h-a_s is its tip abscissa. Consequently we reduce that precise remaining tip geometry to the ordered-prefix variant of this epigraph family. The present linear-net result is for the untruncated epigraph; it does **not** by itself hit actual ellipse tip queries, because a selected epigraph label may lie beyond the permitted x cutoff. We isolate the exact complication.

A second new result explains why the most direct persistent-sweep generalization from ordered planar halfplanes fails here: even with the exact continued elliptical tip curves, some n-point stocks have at least n(n-1)/2 distinct adjacent winner pairs across sample prefixes in physical x order. Thus static envelope linearity does not imply linear total persistent prefix complexity. This is an obstruction to one canonical-cell method, not a lower bound against an O(R log log R) true tip net.

## 1. The exact tip continuation

Choose u0 in (0,1) with u0²<(3-lambda)/6, and put gamma=1-sqrt(1-u0²). Let z0=b_s u0. Define the even function F_s on the whole real axis by

    F_s(z)=a_s(1-sqrt(1-(z/b_s)²)),             |z|<=z0.

For |z|>=z0 continue by the quadratic matching value, first derivative and second derivative at z0 (reflected for negative z). Equivalently on the positive tail

    F_s(z)=F_s(z0)+v0_s(z-z0)+K0_s (z-z0)²/2,
    v0_s=(a_s/b_s)u0/sqrt(1-u0²),
    K0_s=kappa_s/(1-u0²)^(3/2).

This is an even strictly convex C² function, with F'_s strictly increasing onto the real line, and F''_s>=kappa_s>0 everywhere. It is jointly locally Lipschitz (indeed C¹, enough here) in s,z: the cutoff moves smoothly, pieces match, and the square root on the inner piece stays uniformly away from zero. For the true ellipse centered at (l+a_s,t), the left-tip cap x<=l+gamma a_s has exactly the condition

    x<=l+gamma a_s,    x>=l+F_s(y-t).

Within |y-t|<=z0 this is the true left graph and is below the horizontal center line x=l+a_s (in the sense of x coordinate); outside that interval the continuation exceeds gamma a_s, so the capped epigraph accepts no extra points. Thus the closed cap equality is exact, and corresponding strict/capped boundary variants follow from the same inequalities. No positive margin was used.

## 2. Curvature ordered by slope, not by the fixed local position

For each real slope v let z_s(v)=(F'_s)^(-1)(v), and write K_s(v)=F''_s(z_s(v)). In the inner ellipse piece the explicit equations give

    K_s(v)=kappa_s (1+v² exp(-4s))^(3/2).

On either quadratic tail K_s(v)=K0_s, with join |v|=v0_s. The join matches and v0_s increases as exp(2s). For fixed v, on the inner regime,

    derivative_s ln K_s(v)
      = (3-lambda)-6 [v² exp(-4s)/(1+v² exp(-4s))]
      >= (3-lambda)-6u0² >0.

On the tail derivative is 3-lambda>0. Continuity at its only possible join proves K_s(v) is strictly increasing in s for every fixed v.

This orders the Bregman remainder

    D_s(v,d)=F_s(z_s(v)+d)-F_s(z_s(v))-v d.

Precisely, for s2>s1 and d!=0,

    D_(s2)(v,d)>D_(s1)(v,d).                                   (B)

For proof write V_s(d)=F'_s(z_s(v)+d). This solves the slope equation with positive derivative K_s(V_s) and initial value V_s(0)=v, or equivalently

    d= integral_v^{V_s(d)} dw/K_s(w).

For d>0 the integrand for s2 is strictly smaller than for s1 at every w: to reach given positive d its upper limit must be strictly larger. Hence V_(s2)(d)>V_(s1)(d)>v. For d<0 the same reversed integration shows V_(s2)(d)<V_(s1)(d)<v. Integrating V_s(u)-v from 0 to d proves (B), also when d is negative (reversed integration sign). No assumption about quadratic approximation or derivative monotonicity at the same physical z was made.

As a related simple geometric consequence, two translated continued graphs from distinct scales have at most two intersections. At a zero of the difference of their first derivatives, the common derivative slope v is equal and the derivative of that difference is K_(s2)(v)-K_(s1)(v)>0 (order the scales). Such zeros can occur at most once: each is an isolated upward crossing, and two would force a non-upward zero between. Rolle gives at most two distinct graph intersections. At equal scales a nontrivial vertical shift makes their first derivative difference everywhere one sign; pure horizontal offsets give constant differences. This also illustrates the static structure, although the dual argument below is stronger for a future prefix strategy.

## 3. Static dual envelope: monotone winner births

Take a finite stock (x_i,y_i) with all y_i distinct, ordered by increasing y_i. A dual query parameter (s,t,l) hits label i precisely when l<=G_i(s,t), where

    G_i(s,t)=x_i-F_s(y_i-t).

For a pair i<j, at fixed s the difference G_i-G_j strictly decreases with t, since F'_s is strictly increasing. The quadratic tails make this difference tend to opposite infinities as t runs to +/-infinity. There is exactly one crossover t_ij(s), continuous in s; continuity follows either from monotone-root bracketing and continuity, or the implicit-function theorem locally. At any fixed scale each label's winner domain for the upper envelope is an interval of t, possibly empty or a single tied point. This follows by intersecting the pairwise halfline tests. The sequence of active winners is in increasing y order.

At a winner i with t=t1, s=s1, write v=F'_(s1)(y_i-t1), d_j=y_j-y_i. In its own slope coordinates the pair margin becomes

    G_i-G_j=x_i-x_j+v d_j + D_s(v,d_j).

By (B), if i is a winner at s1, then at larger s2 and at the same own slope v (choose t2=y_i-z_(s2)(v)) it is the **strict unique** winner. Thus the active domains as intervals in own v coordinates are nested expanding with scale, and a label can activate only once. All labels eventually activate: at v=0 the remainder D_s(0,d_j)>=kappa_s d_j²/2 grows to infinity. The two extreme y labels have unbounded winning tails at every fixed s, and nonextreme labels, when active, have bounded t domains locally in s by continuous pair roots.

If a nonextreme label first activates at finite s, its domain was empty below that scale and starts with a single tied t point. It cannot first have a strict winner there by continuity (that would already occur below); nor can it first have a positive-length all-tied domain, because pair differences are strictly monotone and there are finitely many pairs. At a generic birth exactly three labels tie: the new label and its two formerly adjacent active neighbors. More explicitly the lower and upper bounds of its prior possibly empty interval meet, contributed by one lower-y and one higher-y competitor. Every ordered triple can have such a three-way equality at most once across all s: in that triple alone, middle label then has singleton winner domain, its strict domain absent below by monotone activation, and strict present above. This argument also rules out a triple-tie interval.

At any scale the active sorted list thus changes only by insertions of previously inactive labels. If several births have the same scale at distinct t, account for each local insertion; if nongeneric four-way ties happen one can perturb as below. A birth creates at most two new adjacency pairs and changes winner domains for only the adjoining labels. Hence the total number of adjacency pairs over all scales is at most 2m-3 (two extreme labels active initially), and the total number of constant-neighbor winner patches is O(m). This is a statement about the static sample and the continuous *entire* scale axis, not sampled scale bins.

## 4. Canonical cells and strong linear net for complete epigraphs

For any given finite trace table, make the halfspace-side query signs strict by shifting l a sufficiently small amount per query (outward for closed, inward for open). All other parameters unchanged. Tiny perturbations of stock coordinates preserve all these finite strict signs. Choose all y_i distinct; with these fixed, choose generic x_i to avoid any four functions tying at a single (s,t,l). The bad x quadruples are images of the locally Lipschitz map (s,t,l)->(l+F_s(y_i-t))_{i in the quadruple}, from R³ to R⁴, hence measure zero (cover the domain by compact boxes; on each a Lipschitz 3-dimensional image has 4-dimensional measure zero). There are finitely many quadruples. Thus generic finite sign preservation is always available. No generic claim about uncountable arbitrary queries is required: finitely many traces suffice.

For a nonempty sample, define one cell for each maximal scale interval over which active winner i and its left/right active neighbors j,k remain the same. The open parameter cell is

    s in (s0,s1),   t_ji(s)<t<t_ik(s),   l>G_i(s,t),

with missing-neighbor bounds +/-infinity. They partition the generic missed query domain. At a birth, only cells of new label and its two adjacent labels change, so count O(m) for sample size m. If births at distinct t occur at the same s, handle each, or skip zero-length patches. Empty sample has one whole-space cell.

Each possible cell has a defining set D of at most seven stock labels: i, its two finite neighbors, and any two extra labels at each finite endpoint of its scale interval. At start or stop, the event is either i's own birth (its two new neighbors witness it), or one/both adjacent neighbor births inserting between i and an old/current neighbor. Include both appropriate labels of each such local triple not already present, at most two additional labels per endpoint. No other boundary events exist. Define conflict set K as all original labels whose dual hit region l<G_j(s,t) intersects the open cell. Then D is disjoint from K and a cell appearing in one sample has **exact appearance criterion**

    D contained in S,    K disjoint from S.                   (A)

Necessity follows because all envelope/birth witnesses are selected and the cell interior misses the sample. For sufficiency, the included i and absence of conflicts ensure i is the winner throughout the open s,t domain. The neighbor labels j,k ensure its domain can't extend beyond either finite crossover bound, since the respective neighbor strictly wins past it. Thus the full domain equals the cell's t interval throughout the stated scale interval.

At a finite endpoint, included witnesses force the maximal constant-neighbor interval to stop/start exactly there. If i itself is born between old neighbors j,k, at the triple tie its domain wrt just those two is a singleton; by strict slope monotonicity it cannot have any winner domain at a strictly smaller s. Otherwise consider a new label h inserted between i and old right neighbor k (left is mirrored). Before this triple birth, h is inactive between i,k, so at their crossover G_k=G_i>G_h; equivalently t_ik<t_ih. After birth h has strict winner interval between i,k, giving t_ih<t_ik instead. Thus including k in the start witness prevents the new boundary t_ih from already being the correct boundary before the event, and including h at a stop prevents the old t_ik from persisting past the event. The strict activation argument applies to the three-label subsystem and holds for all scales on the respective sides. If two neighbor changes are simultaneous their two triples give the same conclusion. The label identities cannot change without moving a crossover bound on an open interval because no ordered triple ties on an interval. Infinite endpoints are by definition unconstrained. This proves (A) without relying on a generic triangulation heuristic.

For completeness this family has absolute finite VC dimension. Each G_i=G_j equality is one graph t_ij(s), and on surface i the equality graphs with different j,k cross at most once by the preceding triple property. Consequently their arrangement in (s,t) has O(m²) cells. Each nontrivial strict trace can be parameterized by placing threshold l immediately below the smallest hit height G_i, moving parameters generically to make all heights distinct without changing signs. The set of greater heights is then one comparison sign region on surface i. Summing over i gives O(m³) total traces on m labels (plus empty/full), so shattering imposes an absolute VC bound. Pair-curve arrangements here are graphs that cross/meet finitely and at most once per pair, sufficient for the elementary quadratic region bound.

For threshold k on n labels choose Bernoulli sample probability pi=min(1,A/k) for a sufficiently large absolute A. If pi=1 take all labels. Otherwise expected sample size is A n/k=O(R). Every missed heavy query can be made generic while preserving its finite strict trace and hence lies in one open complement cell. Its k+ hits are contained in that cell conflict list. For each appearing cell with h=|K|>=k, choose an ordinary bounded-VC strong net in its conflict labels at absolute threshold k, size O((h/k) log(2+h/k)). This hits every such missed query. By exact appearance (A) its appearance probability relative to Bernoulli pi/2 is at most 2^7 exp(-pi h/2). After multiplying by repair cost it is bounded by a fixed constant for all h>=k when pi k=A. The expected number of cells at pi/2 is O(pi n+1)=O(R). Hence expected total repair O(R), yielding O(R) strong nets. The worst lower Omega(R) is immediate from many separated interval clusters on the y axis, exposed by translates of one fixed epigraph.

This proof constructs linear nets for the unbounded continued epigraphs at zero margin, from all raw finite labels (not just coefficient samples or representatives).

## 5. Quadratically many actual persistent-prefix adjacency configurations

Intercepting the exact epigraph by x-prefix is the original tip-cap restriction. One might hope to invoke an ordered-halfplane persistent envelope proof in that auxiliary model. Static linearity just proved does not suffice, and indeed the actual persistent adjacent-pair count can be quadratic.

First use the exact quadratic surrogate F(y)=kappa y²/2. On stock y_i=i, x_i=i³, take any prefix of m labels and any j<m, and choose kappa=2(2j+m). Define f(i)=i³-kappa i²/2. The line chord through (j,f(j)) and (m,f(m)) satisfies for every other prefix integer i

    f(i)-chord(i)
       =(i-j)(i-m)(i+j+m-kappa/2)
       =(i-j)²(i-m)<0.

Thus (j,m) is a strict upper hull edge, equivalently its two G heights tie as unique joint maximum for some real t (negative chord slope divided by kappa). This holds for all 1<=j<m<=n, so all such pairs occur in envelopes of different x-prefixes, a quadratic number of distinct adjacent-pair configurations.

This transfers to the **true** continued tip family for any fixed lambda<3, not just the surrogate. For a fixed n there are finitely many chosen positive kappa values, each determines an actual finite s via the affine law. Simultaneously scale stock to y_i=delta i, x_i=delta² i³ and query t to delta times the previous t. For all our finite test t neighborhoods, as delta->0 the relative y distances are inside the true ellipse piece and

    F_s(delta z)/delta² -> kappa_s z²/2

uniformly on each compact test interval, by the square-root Taylor expansion at zero. Choose small two-sided rational neighborhoods around each quadratic crossover where the two labels exchange order, and every other label stays strictly below both (by the strict chord gap). Uniform convergence preserves their strict signs and separation on those neighborhoods. Since true G_j-G_m is strictly monotone in t, it has a unique crossing there; at that crossover other labels are strictly lower. Hence every pair (j,m) really is adjacent in the actual prefix upper envelope at its actual s.

All incidences can be made generic by a further tiny coordinate perturbation. Every relevant gap was strict, so no degeneracy or equality reconstruction is used. The result shows the linear total persistent bound of the ordered-halfplane method cannot be imported merely from static envelope linearity. It remains conceivable to repair the original tip prefix problem by exploiting the coupling of cutoff x=l+gamma a_s to scale, different decompositions, or a new sampling approach. No full-log lower or full zero-margin upper of the original C4 problem is asserted by this obstruction.

## 6. Exact finite controls

For the actual affine slope lambda=2,c=0, kappa=e^s rational yields actual axes a=kappa³,b=kappa rational. Take u0=7/25 (sqrt(1-u0²)=24/25 rational), so the continuation value/derivatives and all tail evaluations are exact rationals. The exact replay uses integer-power rational root brackets for interior ellipse scores, independently checks strict slope-curvature ordering through joins and all Bregman inequalities at rational slope/displacement test pairs, then computes actual pair-crossover brackets and active lists for random rational stocks over a scale bank. It verifies active sets nested and static adjacent-pair count linear. In the actual true-curve prefix bank n=30 it verifies every one of the 435 strict adjacent pairs via rational bracketing on either side of its crossover, while independently certifying interval-separated other labels and the exact polynomial reference signs. Every tested point lies in the original ellipse-arc piece, not just in a fitted quadratic tail. These are finite exact controls of the written analytical claims, not numerical evidence substituting for them.
