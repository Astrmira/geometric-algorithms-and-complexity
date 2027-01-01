# 251. Every analytic nonumbilic surface locally supports a fixed law with full logarithmic shell strong-net hardness; all witness middle radii approach one fixed finite radius

## Theorem and scope
Let S be a real-analytic regular surface in ordinary Euclidean R³ with at least one nonumbilic point. There exists a compact subset of an arbitrarily small neighborhood of a nonumbilic point, and a fixed nonatomic probability law mu supported on that subset, such that:

* Its strong mass-net minimum for actual spherical shells is Theta((1/epsilon)(1+ln(1/epsilon))) at all small epsilon.
* On one infinite iid sequence from this same mu, almost surely every sufficiently large prefix P_N has, simultaneously at all integer thresholds 1<=k<=N, strong spherical-shell net minimum Theta(min{N,(N/k)(1+ln(N/k))}).
* One may use shells centered at centers of a family of spheres tangent to S in the chosen local patch, where the tangent spheres have a single common finite radius r0>0. At each discrete witness scale the same inner and outer shell radii work for all query centers of that scale. Both radii tend to r0 from below as the scale increases. The shell signs have geometric margin bounded below by a constant times an exponential in minus the scale depth, so at finite polynomially many query scales they admit O(log N)-bit rational center/radius approximation and also short-bit data rounding if exact surface membership is not required.

Constants and the constructed law may depend on the local surface. The neighborhood can be chosen within any given nonumbilic open patch; the construction chooses a point in that patch where any nonidentically-zero analytic pure-section coefficient has nonzero leading coefficient. No statement for arbitrary smooth nonanalytic surfaces, entirely umbilic surfaces, or every law on a surface is made. Most importantly, these are actual two-boundary spherical shells, **not single ordinary balls**. This result extends the fixed Cantor saddle law in packet250 to a local curvature mechanism with finite-radius spheres, rather than approximating planes by spheres of diverging radius.

## 1. Use the two null foliations of a sphere-contact Hessian

Choose a local analytic regular parametrization p of S and oriented analytic unit normal n (restrict the chart if necessary). Use the principal curvature convention that the second fundamental form is n dot p_ij. On a nonumbilic neighborhood the two principal curvatures are different. Choose a nonzero constant kappa0 strictly between their values at one nonumbilic point, and shrink the neighborhood so it stays strictly between them throughout. This is possible even if the interval contains zero, by choosing a nonzero intermediate value. For every query point q on the surface in this neighborhood put

       c(q)=p(q)+n(q)/kappa0,     r0=1/|kappa0|,
       f_q(z)=r0²-|p(z)-c(q)|².

These are actual ordinary spheres tangent at p(q) with the same radius r0. At z=q, f_q=0 and its first source derivatives vanish. Its Hessian at contact, keeping q fixed, is

        2(II/kappa0 - first fundamental form).

In principal coordinates its two eigenvalues relative to the metric are 2(kappa_i/kappa0-1), of opposite signs. Thus this contact Hessian is indefinite at every q.

The two null line directions of an analytic nonsingular indefinite quadratic form are locally analytic and transverse (e.g. solve its quadratic slope equation in charts away from a vertical direction). Each analytic line field is locally the span of a nonvanishing analytic vector field, with analytic flow-box coordinates. Choose an analytic first integral U constant along one field and V constant along the other. Their differentials are independent because the fields are transverse. This gives one common analytic coordinate chart (U,V) in which both coordinate tangents are null for the contact Hessian **at every query point**. This step does not assume curvature-line coordinates vanish to higher order, nor does it prescribe such null directions separately at different data labels.

Write in this chart h,k for coordinate displacements from q, and put
         Phi(q;h,k)=f_q(q+(h,k)).
It is analytic in q,h,k on a small open neighborhood of zero displacements. At every q the constant, linear, and pure second-order terms vanish:
         Phi(q;0,0)=Phi_h=Phi_k=Phi_hh=Phi_kk=0.
The mixed coefficient g(q)=Phi_hk(q;0,0) is nonzero by indefiniteness. Reverse one chart axis if needed so g(q)>0 on a connected smaller neighborhood.

Separate the analytic function into pure sections and its mixed remainder:
 Phi(q;h,k)=Phi(q;h,0)+Phi(q;0,k)+hk G(q,h,k),          (1)
where G is analytic and G(q,0,0)=g(q). This division by hk follows, for example, from the convergent Taylor series after subtracting every pure-section term.

For either pure section, there are two alternatives:
* It vanishes identically on the connected analytic neighborhood.
* There is a minimal integer m>=3 (for the first section; write n>=3 for the second) whose Taylor coefficient in its displacement variable is not identically zero as an analytic function of q. All lower coefficients vanish identically. The section is therefore h^m A(q,h) (or k^n B(q,k)) with A analytic and A(q,0) not identically zero.

In the latter cases the nonzero sets of the leading coefficients are open dense subsets of the chart, by real analyticity. Pick q0 in their common nonzero set, and remain within the original nonumbilic neighborhood. Thus all present leading coefficients at q0 are nonzero. A section with no such nonidentically-zero coefficient is identically zero by analytic identity in its displacement and then the connected neighborhood. We make no nonvanishing assumption on higher derivatives at the initially chosen surface point; the move to q0 and the two possible absent pure sections are essential to the general analytic conclusion.

## 2. A two-scale resonant-gap normalization, suppressing pure-section false positives

We construct one fixed, not scale-varying, product Cantor law in the chart near q0. Let Mstar be at least the maximum of all present pure orders m,n and 3. Choose an even integer b sufficiently large, for example large enough that sqrt(b)>64 and
      (1+1/(b-1))^Mstar<1.01,
      (1-1/(b-1))^Mstar>0.99.
The variable b is the digit base, distinct from the second pure coefficient function B(q,k) in (1). Use binary addresses on this base, K_b={sum_j xi_j b^(-j): xi_j in {0,1}}. This set lies in [0,1/(b-1)].

Set g0=g(q0)>0. The physical chart point associated to (X,Y) in K_b² will be p(q0+(delta_x X,delta_y Y)), with fixed positive coordinate scales delta_x,delta_y. Query cells use the analogous finite L-digit values x,y followed by zeros. Then h=delta_x(X-x), k=delta_y(Y-y).

We tune the present leading pure-to-mixed coefficients to lie at exact **half-integer digit exponents** at q0. Namely whenever the first pure section is present, require
    (|A(q0,0)|/g0) delta_x^(m-1)/delta_y = b^(-J_x+1/2);
and whenever the second is present require
    (|B(q0,0)|/g0) delta_y^(n-1)/delta_x = b^(-J_y+1/2),
where J_x,J_y are positive integers allowed to be arbitrarily large.

When both are present, taking logarithms gives a linear system in ln(delta_x),ln(delta_y) with coefficient matrix
             [ m-1   -1 ]
             [ -1    n-1].
Its determinant is (m-1)(n-1)-1>0 and every entry of its inverse is positive. Consequently one can choose J_x=J_y=J tending to infinity and get both coordinate scales tending independently to zero while satisfying both coefficient equations exactly. When exactly one section is present, take delta_x=delta_y=delta and solve the corresponding positive power delta^(m-2) or delta^(n-2) for the prescribed half-integer power. Again delta tends to zero. When neither is present, the two scales can be arbitrary sufficiently small positive numbers; there is no pure coefficient to tune. This handles analytically vanishing pure sections without replacing them by approximate nonzero terms.

Set gamma=g0 delta_x delta_y>0. By continuity, choosing the large J (or small coordinate scales in the absent case) shrinks the whole source/data/query chart enough that, for all our data and query pairs, G/g0 is in [0.99,1.01], and each present pure coefficient A(q,h)/A(q0,0) or B(q,k)/B(q0,0) is also in [0.99,1.01]. The signs of the leading coefficients are then stable. Also require 2 gamma b^(-2) < r0²/2, possible by further increasing J. This is one fixed choice of chart scaling for the entire infinite law and all future scales L.

For unequal X,x in the digit set, let i be their first differing position. The difference has the sign of its first differing digit and magnitude in
        [(1-1/(b-1))b^(-i), (1+1/(b-1))b^(-i)].
Analogously unequal Y,y has first differing position j. Normalize the actual sphere power by gamma. In (1), for two unequal coordinates the mixed term and the present pure terms have actual absolute magnitudes within a factor [0.95,1.05] of the following ideal powers, respectively:

    mixed M = b^(-i-j),
    pure U  = b^(1/2-J_x-m i),      if present,
    pure V  = b^(1/2-J_y-n j),      if present.           (2)

This follows directly from the fixed coefficient equations, the coefficient variation just bounded, and the choice of b controlling the digit-gap factor even at the largest pure order. The mixed sign is sign(X-x)*sign(Y-y); each pure sign depends on its leading coefficient and the displacement, but we will not need to restrict it.

The key arithmetic separation is:
* Mixed exponents in (2) are integral; pure exponents are half-integral. Thus the ideal ratio of either pure term to the mixed is at most 1/sqrt(b) or at least sqrt(b).
* If both pure terms are present, their ideal ratios to the mixed satisfy
       U V / M² = b^(1-J_x-J_y-(m-2)i-(n-2)j) <= b^(-3).
  Hence the two pure terms cannot both dominate the mixed, and if their ideal magnitudes coincide they are both negligible relative to mixed. No opposite-sign pure cancellation at the dominant scale is possible.

Consequently the actual normalized power f_q/gamma has the sign of its unique dominant ideal-scale term and absolute magnitude between 0.8 and 1.2 times that term's ideal magnitude. If mixed dominates, the sum of both other absolute magnitudes is at most 2*1.05/sqrt(b) times M. If a pure term dominates, the mixed is at most 1.05/sqrt(b) times that term, and the other pure (if present) is much smaller by the product bound. The coefficient error .05 and these small corrections fit within the asserted .2 relative error. If a coordinate is equal, its displacement, mixed term, and corresponding pure section are all zero. The only possibly remaining term is a single half-integer pure scale, with the same magnitude control; if it is absent, the power is zero. These cases include exact coordinate equality, which can occur for net points and query prefix addresses even though the law has no atoms.

## 3. True ordinary concentric sphere bands and the central splits

For each L>=2 choose the physical shell centered at c(q) between the two squared radii

       r0²-2 gamma b^(-L)   and   r0²-(gamma/2)b^(-L).   (3)

Both are positive, by the fixed chart-scale constraint. They depend on L but not on the query cell q; they approach the same finite r0² from below. Membership in the actual ordinary shell is precisely the positive power band

                 (1/2)b^(-L) < f_q/gamma < 2b^(-L).     (4)

All half-integer dominant scales are outside this band: after the factor [0.8,1.2] the nearest larger/ smaller half steps differ by sqrt(b)>64, so a half-integer pure dominant value still cannot be counted, regardless of sign. Likewise mixed integral exponents other than L are outside. When mixed dominates with i+j=L, the band holds precisely if its sign is positive, because 0.8..1.2 of the target magnitude lies strictly between the two band endpoints. Thus a physical hit implies **both addresses first differ, have total first-difference position i+j=L, their signs agree, and the mixed term dominates**. There are no additional false-positive scales from the pure sections or highly anisotropic displacements. This is the role of half-integer coefficient tuning; a mere local Taylor estimate without this exclusion would not suffice for a strong-net lower.

Moreover define the central layer set
         J_L={i: ceil(2L/5)<=i<=floor(3L/5)},
         d_c=|J_L|.
For all sufficiently large L this consists of valid internal layers and d_c>=L/10. In these layers, j=L-i and each of i,j is at least 2L/5. Any present pure order is >=3, so for such a pair its ideal ratio to mixed is at most
     b^(1/2-J_x-mi+L) <= b^(-1/2-L/5),
or similarly on y. Thus mixed necessarily dominates for **every actual label-query pair in every central valid split**. All equal-sign central first-difference pairs are strictly included in the true shell. For noncentral splits with i+j=L there may be false negatives if a pure term dominates; no positive band outside the exact total L is created.

The actual sphere-power signs have uniform gap at least a fixed constant times gamma b^(-L) from both shell boundaries for matching and nonmatching points: correct mixed values lie in [0.8,1.2] of the target, while wrong signs, other integral values and half-integer dominant values are separated by the large base gaps, and zero power is far from the positive band. Radial margins follow by factoring a difference of squared distances; real distances and radii are uniformly bounded on the compact chart patch so denominators for this conversion are bounded. All finite families of such shells may therefore be approximated by true rational centers and inner/outer radii at O(L) bit resolution in the largest scale used, preserving exact trace signs. The unapproximated geometric statement has genuinely tangent sphere centers and one fixed finite tangent radius; this uniform approximation does not assert that arbitrarily rounded centers remain tangent to S.

## 4. Fixed-law strong mass nets: use all blockers for avoidance, central ones for mass

Define mu as the push-forward of two independent fair infinite binary-in-base-b address sequences under the fixed analytic chart and coordinate scales above. The chart is injective on the chosen compact patch, so this law is nonatomic. For level L use the finite L-bit query addresses followed by zeros, hence Q=2^L on each virtual query axis.

The exact same blocker characterization as in packet250 applies as a **necessary** condition to all physical hits: i+j=L, and the two last query prefix bits are equal (queries differ from the selected point's corresponding bits, of equal sign). Each selected point therefore has at most one possible blocker per internal layer, regardless of whether its sphere band actually includes it outside the central layers. Mark groups dirty from all these possible blockers of every selected point, so an avoiding path avoids even all potential hits, not just the central ones.

Inside every central layer, the characterization is also sufficient, by section 3. Each equal-parity blocker there has exactly mu mass 1/Q and each group aggregate 2/Q, because the data prefixes are fixed (last bits reversed relative to query). Any S with |S|<Q/8 dirties at most d_c |S| groups restricted to central layers. Run the full equal/opposite parity switch partition across **all** internal and endpoint layers exactly as in 249/250. All Q/2 resulting physical queries avoid S, since the path avoids each potential blocker even in noncentral layers. There are >d_c Q/4 clean central eligible blocks; their masses contribute disjointly to a single query across splits, so some avoiding query has mass >d_c/(2Q). Hits at noncentral layers can only increase that query's mass and never cause a selected hit because potential blockers in those layers were also marked dirty.

Thus tau_mu(epsilon_L)>=Q/8 at epsilon_L=d_c/(2Q). For large L, d_c=Theta(L), its consecutive increments belong to {-1,0,1}, and it is bounded below by (say) L/10. The thresholds eventually decrease to zero with adjacent ratios between 1/4 and 1; this follows from d_c>=2 and the above increment bound. The same interpolation as in 249/250 yields the full Omega((1/epsilon)(1+ln(1/epsilon))) lower for every sufficiently small epsilon on this fixed law. At masses bounded away from zero one chosen point and an adjusted fixed constant suffice. The bounded-VC upper matches.

## 5. Iid all-threshold profiles on the same law

For the fixed iid sequence of data labels from mu, at prefix N and level L with Q=2^L<=N and L sufficiently large, use only central layers for incidence counts, d=d_c. All arguments of 250 sections 4–6 apply literally there, because:
* eligibility on a central layer is exact first-difference same-sign blocking, so total central incidence I~Bin(Nd,1/2) by independent disjoint bit pairs xi_i,eta_(L-i);
* each central group's combined occupancy W_G~Bin(N,2/Q), regardless of other group dependence;
* changing one sample point changes at most two central group contributions per layer;
* marking every potential blocker on **all** layers gives avoidance of any selected point, while the dirty-group incidence loss is counted only on central layers.

For completeness the same clipped overflow calculation uses w=N/Q>=1, C=ceil(32w), F=sum_central_groups max(0,W_G-C). The binomial size-biased identity and Chernoff bound give EF<=Nd/2000 exactly as in 250, and bounded differences give
       P(F>Nd/48)<=exp(-N/5000),  P(I<Nd/3)<=exp(-Nd/18).
On the simultaneous good event any selected S with |S|<Q/(96*33) dirties at most d|S| central groups, losing fewer than C d|S|+F<=Nd/32 incidences. The clean central marked incidences thus exceed Nd/4. The full path partition avoids S (including all its noncentral possible blockers) and distributes these clean central incidences across Q/2 actual queries. Per-query central contributions are disjoint. Some avoiding actual shell therefore contains more than Nd/(2Q) sample labels. This proves
    tau_(k_L)(P_N)>= c Q,   k_L=ceil(N d_c/(2Q)),           (5)
with absolute c=1/(96*33), uniformly over the selected set S.

The exceptional probabilities summed over the O(log N) eligible scales and over all N are finite, so the first Borel–Cantelli lemma gives all such scale inequalities almost surely on every sufficiently large prefix. They come from one fixed iid law. At Lmax=floor(log2 N), d_c=Theta(log N), Qmax in (N/2,N], so (5) gives Omega(N) at threshold Theta(log N), and by monotonicity at all smaller thresholds. For intermediate thresholds use largest L with k<=k_L: the eventually nonincreasing k_L have k_L<=4 k_(L+1), which gives Q>=N d_c/(8k). Also log2(N/k)<=L+3, and d_c>=L/10; hence (5) gives Omega((N/k)(1+ln(N/k))) in the intermediate range. Thresholds above the first used scale have N/k bounded by a surface-independent finite constant (fix the first central L at a sufficiently large absolute value), so the trivial lower one works after adjusting constants. The usual finite-VC and stock-size upper bounds match the full minimum profile. This establishes a.s. all-prefix, all-threshold optimal shell hardness throughout and at the critical scales.

For any finite prefix, the witness scales up to Lmax and margins in section 3 permit O(log N)-bit rational query center/radius rounding. The same optional tiny distinct rational data rounding from 250 preserves all included/excluded shell signs; upper and lower bounds therefore also transfer to a finite short-bit stock, though the rounded points no longer have to lie exactly on the original analytic surface. The fixed-law statement itself is for actual unrounded surface data.

## 6. Meaning, contrast and open part
An indefinite sphere-contact Hessian gives two null foliations and a mixed term that can support the full-log high-overlap blocker structure. Higher-order analytic pure deviations along the null coordinate lines would ordinarily spoil highly anisotropic incidences. Half-integer tuning of the two coordinate scales separates these pure terms from the integer product bands, even when an anisotropic pure term dominates. Central valid splits retain a constant fraction of the full logarithmic layer count. This explicitly yields fixed-law hardness on every nonumbilic analytic surface locally, with one finite tangent base radius and thin ordinary spherical shells on both sides of a prescribed radial band (here both actual boundaries are just inside the common tangent sphere).

This criterion is proved sufficient for shells, not asserted necessary, not asserted for entirely umbilic or arbitrary nonanalytic surfaces, and not a full classification of shell strong-net hardness. It also is not a single-ball theorem: one side of (4) alone includes the wrong dominant scales; suppressing those scales or finding another physical one-sided incidence remains open. The weakly bounded radius of both concentric spheres does not amount to a short-bit construction for free ordinary-ball C2.

## Exact controls
The control includes a genuine circular cylinder of radius one, whose equal finite-radius tangent spheres have radius two and whose null coordinates U=theta+z, V=theta-z give exact sphere power
     4 sin²((h+k)/4) - ((h-k)/2)² = hk - (h+k)^4/192 + higher terms.
It certifies the real sine/cosine power inequalities by exact rational alternating Taylor bounds at rational chart coordinates (not floating sign tests), using a fixed rational small coordinate scale whose pure coefficient has the required separated half-step. It also checks the dominance/exclusion arithmetic for two unequal pure orders on a controlled polynomial mixed/pure remainder. The general analytic chart, coefficient scaling, and uniform probabilistic arguments are mathematical proofs independent of these finite controls.
