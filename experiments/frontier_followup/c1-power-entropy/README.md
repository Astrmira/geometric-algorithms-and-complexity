# C1: five power coordinates cannot carry even a cherry-picked dense line dictionary

This concerns the **actual** line addresses of [note 75](../../../notes/75_strips_and_four_dimensional_scales.md), not a shattering witness built from unrelated strips. It is a restriction on how the sample is placed, not an upper bound for arbitrary points in three-space.

## Statement

Let k→∞, ln M = Θ(k), and D be any subset of the integer rectangle 0≤i<k, 0≤j<M. Use addresses x=i/k, y=j/M. Put each address at a point of three-space by one of a bounded number of rational maps of bounded degree in x,y. Choice of map per address is **arbitrary**. Coefficients, assignments and D may change with k; no lower bounds on denominators other than being nonzero at assigned sites. Fix α>0. Consider any selected family of open Euclidean balls, with arbitrary centers and radii, such that each ball

* contains at least αk assigned sites on some one line j=bi+c from note 75 (integer 0≤b<M/(4k), 0≤c<M/2);
* contains at most k·M^{o(1)} assigned sites in total, with a uniform exponent tending to zero.

There is a transversal of **o(kM)** assigned sites. Thus this placement class cannot realize even a favorable subcollection of the heavy note-75 line traces with the required Ω(kM) transversal. Neither deleting some of the on-line hits nor allowing the stated off-line contamination evades the result. The same holds for any fixed number of pieces each with sign tests in a common real polynomial space of dimension ≤5 and bounded degree, with negative values denoting hits.

Indeed clear each map to common denominator Q and numerators A₁,A₂,A₃. The ball tests belong to the span of

    Σ Aᵢ²,   QA₁,   QA₂,   QA₃,   Q²,

after multiplication by Q². This uses actual Euclidean power, including the radius term, and imposes no relation across the different query parameters. Dimension five is essential to the argument; note 75 uses all six quadratic monomials in the plane.

## 1. Why double lines consume at least six dimensions

Write L=y−sx−t. For a fixed finite-dimensional space V of bivariate polynomials let E consist of (s,t) for which some nonzero F in V is divisible by L². This is algebraic: the linear map taking F to the coefficients in x of F(x,sx+t) and F_y(x,sx+t) must lose column rank. The entries are polynomial in s,t.

If E is the whole plane, let m≥2 be maximal such that for every (s,t) some nonzero element is divisible by L^m. This is bounded by the degree, and the analogous condition uses derivatives of orders 0 through m−1. On an open set of maximal matrix rank where multiplicity m+1 is impossible, solve by a nonzero pivot minor, fixing one free component to one. This gives a smooth nonzero local section F(s,t)∈V with F=L^m R and L not dividing R at the base parameter. R is smooth by monic division in y. At that parameter the six members

    F, F_s, F_t, F_ss, F_st, F_tt

are independent. In a relation, divide by L^{m−2} and set y=sx+t. The second-order terms give m(m−1) R(x,sx+t) times a combination of x²,x,1, forcing all three coefficients to vanish. Dividing the rest by L^{m−1} similarly eliminates both first derivatives, then F itself. Hence for dimension ≤5, E lies in the zero set of a **nonzero** polynomial.

## 2. A scale selection lemma

Let Λ be a set of M^{1+δ} or more line parameters (s,t)=(kb/M,c/M) in the bounded parameter box, for some fixed 0<δ<1. These are 1/M-separated in sup norm. Set h=1+δ/2 and maximize

    # (Λ ∩ B∞(u,R)) / R^h

over closed squares with 1/M≤R≤2. A maximizer exists by compactness after restricting centers to a fixed large box. Its ratio is Ω(M^{1+δ}), but square packing bounds its numerator by O((MR)²). Consequently

    (MR)^{2−h} ≥ const · M^{1+δ−h} = const · M^{δ/2},
    MR ≥ const · M^{δ/(2(2−h))}.

Move this square to the unit square centered at zero by subtracting u and dividing by R. The uniform mass on its retained parameters gives any sup ball of fixed radius 0<ρ<1 mass ≤ρ^h for sufficiently large M, by maximality (ρR≥1/M). This handles dictionaries arbitrarily concentrated near one slope, intercept or narrow curve; simply taking an unscaled limit would not suffice.

Here is the elementary consequence we use. No proper polynomial zero set can contain **all subsequential limits** of the rescaled retained parameters. Indeed in the compact square such a zero set admits a finite open square cover with sum of radii to power h less than 1. To see this, at each zero of a nonzero polynomial some derivative vanishes there with a nonzero first derivative (use the first nonvanishing Taylor order). The regular loci of finitely many such derivatives are covered by countably many bounded Lipschitz graph patches by the implicit function theorem and second countability. Each bounded patch has such covers of arbitrarily small cost, using O(1/ρ) squares of radius O(ρ); sum a geometric cost budget and use compactness for a finite subcover of the zero set. If all subsequential limits lay there, eventually every retained parameter would be inside this finite open cover by compactness. The mass bound contradicts this.

## 3. From a heavy thin ball to the double-line condition

Work separately within one piece, replacing α by α divided by the number of pieces. Every ball is heavy on its indicated line in at least one piece at this adjusted constant, denoted a. Let the uniform total-hit cap be kU with U≥1 and U=M^{o(1)}. Set q=ceil(4U/a), η=qk/M. In each occupied vertical column of this piece preselect every site lacking q other sites within vertical distance η on **either** side (below or above). This costs O(q(1+1/η)) per column: divide [0,1] into intervals of length ≤η and only the first or last q sites in each can be exceptional. The total is o(kM).

For every remaining unhit ball and its designated line, at least ak/2 on-line hits in this piece are sandwiched above and below by misses at vertical distance ≤η. Otherwise more than ak/2 distinct columns would each contribute at least q further hits, exceeding kU. This uses no sampling assumption on D and no bound on the gaps at other sites.

We claim only M^{1+o(1)} different designated lines can remain (an upper bound). Otherwise apply §2 along a subsequence with some fixed δ>0. Simultaneously change sample coordinates to

    x'=x,    y'=(y−u₁x−u₂)/R.

Line parameters now undergo exactly the rescaling of §2. Vertical sandwich widths shrink to η/R=qk/(MR)=o(1). Transform the sign polynomials by substitution; degree stays bounded and the common space retains dimension ≤5. Pass to a subsequence with the corresponding orthogonal projection matrices in the fixed monomial coefficient space converging to a projection onto V of dimension ≤5. This follows from bounded entries, symmetry, idempotence and trace.

For **any** subsequential limit (s,t) of retained parameters choose the associated witnessing balls. Normalize their transformed sign polynomials by the positive Euclidean norm of the coefficient vector and pass to a further subsequence. The limit F is nonzero and lies in V. For each sandwich, the polynomial in y' has two distinct roots bracketing the negative site, since the misses have nonnegative values; Rolle gives a derivative zero between them. If the degree bound is d, select d+1 sandwiched columns spaced by a fixed positive amount in x', e.g. take evenly spaced ranks among ≥ak/2 positions on the 1/k grid. After a subsequence their limits are distinct. Both F(x,sx+t) and F_y(x,sx+t) vanish at these d+1 places by coefficient convergence on bounded boxes. They vanish identically by degree, so L² divides F. This puts every subsequential parameter limit in the forbidden algebraic set of §1, contradicting §2.

## 4. Turning line entropy into a small net

Along a fixed line the negative trace of a degree-d polynomial on the piece is a union of at most d+1 intervals in column order, including the possibility of an empty trace. Thus there are at most (k+1)^{2d+2} different on-line traces. Together over all remaining lines and pieces their number B is ≤M^{1+o(1)}. Each designated trace has at least ak sites. Sample the entire roster independently at rate

    p = [ln(1+B/M) + ln k] / (ak) = o(1).

For each missed designated trace add one arbitrary point of that trace. The expected additions are at most B exp(−pak)≤M/k. Together with the preselected exceptions this proves the result. No new sample sites are introduced.

**Prefix consequence.** At any fixed depth of the note-75 prefix lift, choose one suffix completion per prefix and restrict to just that copy of the line table. If the placement on those representatives has the stated bounded rational complexity, one gets o(kM) chosen representatives per prefix for the exact line-times-prefix tests, uniformly by the subsequence proof. For 2^r such groups this is o(2^r kM), not the intended Ω(2^r kM). In particular it applies at depth zero. It does not bound other ball traces unrelated to the selected lines, unbounded-degree encodings, arbitrary reassignment of geometric positions, or the free-sample C1 problem.

The proof is self-contained aside from elementary analysis. The optional exact replay checks the rank-six jet boundary, the algebraic obstruction for a five-dimensional quadratic example, and the finite tilted-column sandwich bookkeeping; it is not a finite approximation to the compactness argument.
