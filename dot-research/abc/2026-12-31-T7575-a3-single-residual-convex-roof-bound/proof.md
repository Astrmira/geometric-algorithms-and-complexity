# A3: convex-roof transfer gives a sub-1.18 bound for a single residual chord

## Result

If a strictly convex Euclidean stock has an unrestricted optimal solution with only one edge e outside its forced set F, then

    C−W₀ ≤ √(6√3−9) (U−W₀),     √(6√3−9)=1.17995967957….

The proof works for any feasible F+e irrespective of its optimality as an upper bound in terms of |e|. Combined with the independent all-distances-distinct six-point family, the supremal single-residual ratio lies in [2/√3,√(6√3−9)]. These constants differ by about 2.19 percent relative to the lower one. We do not claim optimality of the upper bound. The many-self-noncrossing-residual result still has the √2 bound; this improvement uses the availability of either side for the first replacement of the sole chord.

## Local geometry and the missing alternate helper

Rescale and rotate e=ab to a=(−1,0), b=(1,0). Let L(w)=(|aw|+|bw|)/2. When e is admissible it does not cross any forced edge, so no repair is necessary. Otherwise chapter 19-length gives a witness pair v=(p,h), t=(q,−k), h,k>0, whose segment crosses ab and |vt|≤min(|at|,|bt|). The same chapter proves v can replace the other endpoint on every row for which it was a serving helper at a or b. Squaring the witness comparison gives

    2hk + 2(|q|−p q) ≤ E = 1−p²−h².

In particular |v|<1 (also directly by the diameter-disk lemma), P=|p|<1 and E>0. If L(v) is already small enough we use v. The issue is what to do if v would impose a large total length.

For any stock vertex (X,Y) above ab, strict convexity puts it on the upper arc a,…,v,…,b. If it is before v, the triple consisting of that vertex, v and b implies Y≤h(1−X)/(1−p). If it is after v, the triple a,v,that vertex gives Y≤h(1+X)/(1+p). At v these hold with equality. Consequently the global upper bound

    Y ≤ h(1+|X|)/(1−P)

applies to every stock vertex, including the lower arc. This is the convex-roof step: it rules out arbitrary extremely high targets on which t could fail, without requiring t to be an admissibility witness itself.

If 2hk/(1−P)≤1−q²−k², then t is also a universal replacement. Indeed b improves at a precisely for X>0. Put A=hk/(1−P); then

    (1+q)X−kY ≥ (1+q−A)X−A > −A ≥ (q²+k²−1)/2.

Strictness at X>0 follows since 1+q−A≥[(1+q)²+k²]/2>0. Squaring distances shows that the final condition is exactly strict improvement by t at a. At b for X<0 use 1−q instead, giving the same conclusion. No rows with X=0 were originally paid by ab. This argument controls every row at both ends, not just a and b asking for each other.

## The sharp cutoff for this sufficient roof inequality

Let B=6√3−9 (4/3<B<2), β=√B. Suppose L(v)>β. The standard ellipse with foci ±1 and semimajor axis β gives

    h² > H=(B−1)(1−P²/B),   E < E₀=2−B−P²/B.

Here H>0 and E₀>0. We prove

    E₀/(1−P) + E₀²/(4H) ≤ 1.

Multiplying by 4B²H(1−P)>0, the numerator for the desired nonnegative difference factors as

    (P−B)² [ P³+(3−2B)P²+B(B−2)P+B(3B−4) ].

The cubic's derivative is 3(P−B/3)(P−(B−2)); its minimum on [0,1] occurs at B/3 and equals (4B/27)(B²+18B−27). This vanishes at the selected B. Thus the inequality is elementary and does not depend on numerical or sampled certification.

The witness comparison implies 2hk≤E−2(1−P)|q|, |q|≤E/[2(1−P)]≤1/2 and k≤E/(2h). Hence

    2hk/(1−P)+q²+k²
       ≤ E/(1−P)−2|q|+q²+E²/(4h²) ≤1.

This proves the roof criterion and therefore t serves all a/b rows that e served.

It remains essential to check that the **other** repair t is actually cheap. In variables |q|,k, the witness triangle is 2(1−P)|q|+2hk≤E. Because L is convex and even under horizontal reflection its maximum on this triangle is bounded by its values at (0,0), (E/[2(1−P)],0), and (0,E/(2h)). The horizontal endpoint has coordinate at most 1/2, hence L=1 there. For the vertical endpoint write z=P²/B and σ=2−B<1. Since E₀=σ−z≤σ(1−z) and H=(B−1)(1−z), one has

    E/(2h) ≤ σ/[2√(B−1)] ≤ √(B−1),

the last inequality already holding at B≥4/3. Thus its L-value is ≤√B. In either case (direct v or alternate t) one finds common helper w with |aw|+|bw|≤β|ab|. The two spokes are themselves plane. Keep only endpoint bundles for which a spoke is needed. The visible shortening/mark transfer of chapter 19-length, as detailed in the previous A3 packet, now applies to these spokes with F temporarily removed: each bundle has a single fixed source, so its helper only shortens and never branches. All final chords become admissible and F may be reinserted without crossing. This proves the complete plane-solution bound.

## Controls

The first replay verifies the bivariate polynomial factorization and its derivative as formal integer polynomials, independently of evaluating B. A separate rational-subdivision audit also proves the slightly looser bound at B=(59/50)² over the whole continuum by 931 closed/empty dyadic boxes/nodes. This second audit is not needed for the stronger symbolic theorem. Targeted physical-stock tests retain 29,215 strict integer convex hulls, including 7,740 actual admissibility witnesses and 1,848 for which the first witness exceeds the stronger nearby test threshold 59/50. For these it explicitly checks the alternate length and all applicable true target rows at both ends, including 1,187 rows at sites beyond the four defining vertices. These fixed controls do not justify treating the upper bound as sharp for real navigating stocks.
