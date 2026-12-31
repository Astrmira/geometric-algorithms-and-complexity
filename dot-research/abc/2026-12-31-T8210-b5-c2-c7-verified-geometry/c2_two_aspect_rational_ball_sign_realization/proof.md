# Two axis-ratio ellipse families: positive rational approximate-score and exact-sign 3D ball realizations

This complements the preceding exact-score obstructions c2_two_aspect_exact_score_sharp_rank and c2_ellipse_score_projective_sphere_obstruction. Although two distinct ellipse aspect strata cannot in general reproduce all numerical scores exactly by real sphere powers, every finite planar axis-parallel ellipse family having at most TWO squared aspect-ratio values admits arbitrarily accurate scaled true sphere-power scores and an exact ordinary 3D ball sign realization. For rational input it preserves linear bit-height. This is a constructive result, but it does not yet handle the many aspect ratios of the general dyadic table in C2.

## 1. Data and two-branch rational perturbation of the coefficient quadric

Write the actual outside-positive score of an original planar axis-parallel nondegenerate ellipse as
                   E(s,t)=A s²+X s+B t²+Y t+C,
where A,B>0, X=−2Ax, Y=−2By for its center, and C=A x²+B y²−R, R>0 its positive threshold in these score coordinates. The squared reciprocal axis ratio is represented by ρ=A/B. Assume every ellipse row in a finite family has one of two distinct positive ratios ρ_1<ρ_2. (One ratio is already directly realizable by fixed affine coordinate scaling into ordinary balls.) Row thresholds R and the product AB are unrestricted; constant area is not needed here. The previous exact-score rank obstruction for two strata concerned the degenerate homogeneous quadric
                (A−ρ_1 B)(A−ρ_2 B)=0.
We explicitly deform it to the genuine nondegenerate sphere quadric, permitting only a vanishing perturbation of the original scores.

Put Δ=ρ_2−ρ_1>0, g=Δ B>0, S=X²+Y²+C²>0. Positivity S holds for every nondegenerate ellipse: if X=Y=0 then center is zero and C=−R<0. Choose ε>0 and write λ=sqrt(ε). Define two perturbed variables u,v as follows:
       low-ratio original row (A/B=ρ_1):   u=ε S/g, v=−g;
       high-ratio original row (A/B=ρ_2):  u=g, v=−ε S/g.
Both have u>0 and v<0, with EXACT identity uv=−ε S. Invert the two ratio coordinates to obtain new positive coefficients
                    B'=(u−v)/Δ,
                    A'=(ρ_2 u−ρ_1 v)/Δ .
These are rational operations if original coefficients and ε are rational. As ε→0, A'→A and B'→B; the changes are O(ε) on a fixed finite original family. Importantly this perturbation does not require solving a quadratic root or preserving R or AB exactly. It is applied only to build genuine sphere scores arbitrarily close to the original numerical ellipse scores.

Now put Z_5=−v>0 and define the actual physical 3D row point
                    p=λ (X,Y,C)/Z_5 .                        (1)
The homogeneous lift
                    Z=(λ X,λ Y,λ C,u,Z_5)
satisfies the exact true sphere quadric
                    Z_1²+Z_2²+Z_3²−Z_4 Z_5=0
because εS+uv=0. Equivalently ||p||²=u/Z_5. Thus Z/Z_5 is exactly the feasible homogeneous row vector (p_1,p_2,p_3,||p||²,1) of a real ordinary 3D physical point. This is not a limiting approximation to sphere membership at this stage; for every ε>0 the new data are exactly on the standard physical lift.

## 2. Actual ordinary query spheres and exact perturbed power scores

For a finite original planar query (s,t) with (s,t)≠(0,0), put
           a=(ρ_2 s²+t²)/Δ>0,  b=(ρ_1 s²+t²)/Δ .
If the original query family includes the origin, replace all its s coordinates by s+ε (or any common tiny nonzero shift tending to zero that avoids simultaneous zero on the finite query set). For sufficiently small ε such a common shift keeps every query nonzero and avoids singular a at the origin. In the following formulas s,t denote these possibly slightly shifted query coordinates. The shift is optional when the original queries already avoid the origin.

Define the actual ordinary sphere center and squared radius by
         c=−(s,t,1)/(2aλ),
         r²=||c||²−b/a
              =(s²+t²+1)/(4 a² ε)−b/a .                     (2)
For any fixed finite query family, all r² are strictly positive for sufficiently small ε, since 4ε ab<s²+t²+1 and the chosen shift preserves bounded finite coordinate values. Near an original zero query, a becomes small but remains strictly positive, and the positivity inequality is even easier. These are real sphere queries, not formal signed quadrics with negative squared radius.

Using A',B' from §1 yields the exact perturbed numerical ellipse coefficient score
       E'=A' s²+X s+B' t²+Y t+C
          = a u + b Z_5 + (s Z_1+t Z_2+Z_3)/λ
          = Z_5 [ a||p||² + b + (s p_1+t p_2+p_3)/λ ] .
By direct squared-distance expansion of the genuine sphere in (2),
                 r²−||p−c||² =− E'/(a Z_5).                 (3)
Both multiplicative factors a and Z_5 are positive. Hence outside-positive ellipse scores correspond to inside-positive physical ball powers via the single global reversal sign and positive row/column scalings. The product of those scalings restores exactly E', whose entrywise difference from the complete original finite matrix of E tends to zero as ε→0, including if there is a vanishing query shift at the origin. This proves arbitrary precision APPROXIMATE score realizability for two aspect strata, despite the established exact-score impossibility on rich two-aspect grids.

The limiting construction is allowed to be very ill-conditioned: e.g. high-ratio rows have Z_5→0 and some physical coordinates diverge, while sphere center sizes grow with 1/λ and potentially faster at the shifted origin. This is precisely why the rank-five nondegenerate quadric can approach the previous unique rank-two ideal row quadric. We do not claim compactness of physical realizations.

## 3. Exact finite sign realization, including boundary conventions

If every original finite row/query score is nonzero, choose ε sufficiently small that the perturbed E' preserves all their signs. Equation (3) then gives exactly the original ellipse incidences by real open balls (indeed all tested ball inequalities are strict, so closed balls agree too).

If original scores may vanish, first change only the constant term C of each ellipse row by a sufficiently small amount: add a tiny positive δ if the original ellipse is open (so its boundary scores become strict misses), or subtract a tiny positive δ if originally closed (boundary scores become strict hits). This preserves all originally nonzero signs by finiteness, keeps the two ratio values unchanged and preserves a positive original threshold for a small enough adjustment. It turns the required original binary classification into strict signs of the modified scores. Now perform the ε perturbation and optional query shift small enough to preserve these strict signs. Equations (1)–(3) give actual real ordinary spheres with **exactly the original requested membership convention on every original finite query label**, and again all new scores are strict. This is a general sign-realization statement for any finite family using at most two axis ratios (arbitrary centers and scales), not just the constant-area score obstruction example.

Combining this positive approximation theorem with the preceding robust three-ratio obstruction: for the rich reciprocal-axis score families with the required independent center/query grids, the sharp threshold for *exact* numerical score representation is one axis ratio; arbitrary close scaled numerical scores are possible for any finite two-ratio family, while the explicit rich three-ratio witness has a positive absolute score approximation distance from all scaled ordinary ball powers. Neither statement yields a general exact sign impossibility for three or more ratios. The dyadic C2 table normally ranges over many aspect scales; a new trick would be needed to combine this two-stratum deformation across those scales with a single common physical query bank.

## 4. Rational bit-height: all operations can be made short and exact

Suppose the finite original ellipse coefficients A,B,X,Y,C and planar query coordinates s,t are rational with numerator/denominator bit bound b (or original centers, squared axes, and threshold are rational of that bound, yielding O(b) coefficient bits). Computing two ratios, Δ, g, S uses only a fixed number of rational operations per row. Every nonzero number so obtained has magnitude between 2^(−O(b+1)) and 2^(O(b+1)). The same holds for every original nonzero row/query score, independent of how many labels are present, because each score uses fixed-degree arithmetic. Thus there is a uniform lower gap 2^(−O(b+1)) for nonzero signs.

Choose the boundary adjustment δ as a sufficiently small positive dyadic of O(b+1) bits, preserving all originally nonzero signs and positive ellipse thresholds; use the appropriate sign for the row convention. All modified row scores are now nonzero rational with uniform gap 2^(−O(b+1)). All modified coefficients remain O(b+1) bits. Choose λ a positive dyadic of sufficiently small O(b+1) bits and ε=λ². Then the construction above is entirely rational: u,v are rational, (1) uses λ rather than extracting an irrational square root, and (2) is rational. Choose constants in the magnitude exponent sufficiently large so that |A'−A|,|B'−B|, and the optional query shift ε contribute less than half the modified strict score gap uniformly. The bounds hold since corrections are ε times fixed rational expressions of O(b+1) coefficient bits, with all s,t bounded by 2^(O(b+1)). If shifting s, choose ε smaller than half every nonzero original |s| so that no new simultaneous zero is created. The transformed query a=(ρ_2 s'^2+t²)/Δ is then strictly positive, of O(b+1) rational bits, and all a,b magnitudes are at most 2^(O(b+1)); sufficiently small ε ensures 4ε ab<s'^2+t²+1 and thus every r²>0. All denominators Z_5,a,Δ,g,λ used are nonzero and have O(b+1) rational bits even when very small. Every final physical data coordinate, sphere center coordinate and squared radius therefore has O(b+1) rational numerator/denominator bits, by fixed-length arithmetic. No algebraic rounding or floating computation is needed to preserve signatures; exact sign equality follows from (3) and chosen strict gap.

The hidden absolute constants depend only on fixed formula length and chosen exponent margins, not on the number of rows or queries. This is a linear bit-height transfer for at-most-two-ratio rational finite ellipse incidence systems. It does not promise O(b) small real coordinate magnitudes or stable floating evaluation.

## 5. Independent actual sphere replay

Run node check.js. The exact rational reference uses 30 actual planar ellipses of two different squared aspect ratios 1/2 and 3, multiple different B values, different centers and thresholds (not restricted to equal areas), and 35 actual query coordinates including the origin. Some rows use open boundary convention and others closed, with 102 exact original boundary incidences. At three decreasing dyadic ε scales it constructs each real physical data point and each real ordinary sphere center and positive squared radius via the rational formulas above. It recomputes numerical sphere powers by direct squared distances, verifies the exact row/column factorization equality (3), the approximation error bound on this fixed numerical bank, and for separately boundary-adjusted rows verifies every actual original sign including zero boundary cases. All resulting coordinates and radii remain exact rational quantities. The output distinguishes approximate numerical score realization from exact binary sign realization.
