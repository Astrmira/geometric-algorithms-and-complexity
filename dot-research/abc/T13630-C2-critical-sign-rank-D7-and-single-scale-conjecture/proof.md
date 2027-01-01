# 262. A sign-rank threshold for strong nets, and bounds for the critical/all-level digital bands

This packet separates abstract sign representation, actual Euclidean balls, and coordinate precision. It gives a critical level lower bound on sign rank, not an exact determination of that rank. A speculative actual R³ realization question is recorded separately.

## 1. Sign rank at most four forces linear strong nets

Let a finite labelled range space on N labels have a sign matrix admitting a real rank-r representation with r<=4. Concretely write column feature vectors v_i∈R^r, one for every label, and row vectors u_Q∈R^r, one for every range Q, with u_Q·v_i strictly positive or negative according as the label belongs or does not belong to Q. No row or column is zero because signs are strict.

Choose a generic real linear functional a on R^r with a(v_i)!=0 for every label; this avoids finitely many proper hyperplanes. Split labels into P+ and P- by the sign of a(v_i). On each part put

    w_i = v_i/a(v_i) ∈ {w:a(w)=1}.

The common affine hyperplane has dimension r-1<=3. For the positive part of labels, Q is exactly the affine halfspace u_Q·w_i>0. For the negative part, it is exactly the affine halfspace u_Q·w_i<0. This division and normalization is done once for all queries. Every sign remains strict, and both orientations are ordinary affine halfspaces on their respective stock; no restriction on the query size is needed. Parts may have widely disparate sizes or be empty.

The classical strong epsilon-net theorem for points in R³ with halfspace ranges gives O(M/h) labels meeting all affine halfspaces containing at least h of a M-point part, for each positive integer h<=M. We use the strong, rather than weak, theorem of J. Matoušek, R. Seidel, E. Welzl, How to Net a Lot with Little: Small Epsilon-Nets for Disks and Halfspaces, SoCG 1990 pp.16–22; journal version https://www.sciencedirect.com/science/article/pii/092577219290006E . This is a theorem for arbitrary finite sets, with an absolute constant independent of M,h. In our labelled chart repeated w_i are allowed. To use the finite-set statement, perturb them to pairwise distinct chart points sufficiently slightly to preserve all original strict signs of the finitely many row halfspaces; the net of the perturbed labels maps back to the original labels with the same incidence. Dimension less than three can be embedded affinely into R³. Thus the standard theorem applies without assuming generic point labels or equal part sizes.

For threshold k in 1,...,N, a range containing at least k labels has at least ceil(k/2) in one of P+,P-. Apply the theorem separately at h=ceil(k/2) to each part of cardinality at least h (omit smaller parts). The union of those two actual-label nets hits every k-heavy original range, and its size is at most C (|P+|+|P-|)/ceil(k/2) <=2 C N/k. Empty parts and k near N are included in the same argument.

Consequently every finite labelled sign-rank-at-most-four system satisfies the universal bound

    tau_k <= C' N/k    for every k.                           (1)

This is a sufficient structural condition stronger than VC dimension; it follows from a classical geometric strong-net theorem via a simple two-chart projective argument. The contrapositive applies to any family whose normalized strong-net cost is unbounded as N grows. It is not assumed that arbitrary sign-rank-five systems are actual 3D balls.

## 2. Application to the critical signed reverse-bit band

For clarity take the isolated reverse-bit stock of N=2^n labels, one n-bit word and its reverse as the two coordinate addresses, and restrict to the level-sum L=n signed band K_n defined in 259. By the exact prefix property (each specified prefix pair of total depth n fixes exactly one word) and the clean/dirty equal-parity path argument of packet 254 sections 1–2, this critical band system satisfies

    tau_(k_n)(K_n) >= N/8,   k_n=ceil((n-1)/4).                 (2)

Specifically 254 equation (3) has Q=2^L and k_L=ceil(N(L-1)/(4Q)); at L=n and N=Q this is exactly (2). The proof there uses only the prefix-pair counts, so it explicitly applies also to the isolated reverse-bit sequence from section 1, not only the nested Pascal sequence. The queries at this threshold are the true signed band traces, and the lower refers to selected original labels. The older geometric transfer to shells is not needed for the present incidence argument.

If sign rank of K_n were at most four for arbitrarily large n, (1) would imply tau_(k_n)<=C'N/k_n, contradicting (2) once k_n>8C'. We conclude

    signrank(K_n) >= 5    for all sufficiently large n.       (3)

This is a lower bound only. It does not assert signrank(K_n)=5. From 259 we also know VCdim(K_n)=3 for n>=4, so even a VC-three critical range family can require sign rank at least five and logarithmically larger strong nets than every rank-four incidence system.

The all-level reverse-bit band B_n has the stronger exact bound signrank(B_n)>=6 for every n>=9 by the projective six-label certificate of 260. Its VC dimension equals four for n>=6, by 259. Thus VC dimension alone misses both different obstructions. Critical rank five would be consistent with the homogeneous lift dimension of ordinary 3D balls, but actual physical ball lifts impose further concrete constraints and are not equivalent to an arbitrary sign-rank-five factorization.

## 3. A common polynomial-bit actual-ball realization in dimension seven

For completeness the same full signed-band architecture can be realized by actual ordinary balls in a higher dimension with polynomial clearance. This bounds the missing physical dimension without making a 3D claim.

Let the base-eight Cantor addresses X,Y and query x,y have depth at most n as before, using all n-bit reverse-bit labels. For each L<=n put T=8^-L, P=(X-x)(Y-y). The exact signed-band test is

    T/2 < P < 2T.

Define the polynomial

    A(X,Y)=(P-T/2)(2T-P)=-P²+(5/2)TP-T².

It is positive exactly on the signed band. All signs are strict on these digital stocks: for a hit P lies between (36/49)T and (64/49)T, so both factors have a fixed positive multiple of T; nonhits either have P<=0, or a positive exponent different by at least one, whence P<=(64/49)T/8 or P>=(36/49)8T. In particular |A|>=c T² for one absolute c>0 (e.g. c=1/10). These are the same first-difference gaps used in packets 249 and 254.

The polynomial has fixed leading biquadratic term -(XY)² and its remaining terms are in the linear span of

    1, XY, X²Y, XY², X², Y², X, Y.

Thus all signed-band rows (all levels and all queries) are strict sign evaluations of a linear functional on the nine-dimensional feature vector including X²Y². Consequently signrank(B_n)<=9, and the same upper holds for K_n. This is an upper bound, not an equality.

More specifically write

    A(X,Y)=-(XY)² + b + b1 XY + b2 X²Y + b3 XY²
                         + b4 X² + b5 Y² + b6 X + b7 Y.

Choose a single rational epsilon=8^(-2n)/64 and use the physical R⁷ stock

    p(X,Y)=(XY, epsilon X²Y, epsilon XY², epsilon X²,
                   epsilon Y², epsilon X, epsilon Y).

It is injective on the digital labels because its final coordinates recover X,Y. For any row choose the ball center

    c=(b1/2,b2/(2epsilon),...,b7/(2epsilon))
    and squared radius r²=||c||²+b.

Then its exact Euclidean power at p is

    r²-||p-c||² = A(X,Y) - epsilon²[(X²Y)²+(XY²)²+
                                             X^4+Y^4+X²+Y²].

All addresses lie in [0,1], hence the subtracted error is at most 6epsilon². Since T>=8^-n this is smaller than cT²/2 for every allowed row, preserving every strict sign. If the row is nonempty its computed positive power at any included label implies r²>0. For an empty row a separate positive-radius ball remote from the compact stock is sufficient. Thus every required trace in the full all-level architecture has a genuine actual ordinary-ball realization on one R⁷ stock, with no shell difference.

All monomials of addresses and all query coefficients have rational numerator and denominator of O(n) bits, because their degrees are fixed and the address denominator divides 8^n. Scaling by epsilon and dividing center coefficients by it preserves O(n) bit size. The squared radii have O(n) bits as well. Every nonempty row admits a rational radius if desired: its actual squared-distance gap is >=c 8^(-2n)/2 while its center/radius magnitude is at most 2^O(n). A rational dyadic approximation to its positive square root at precision 2^-C n for a sufficiently large absolute C changes every squared-radius comparison by less than half that gap. Its radius is bounded below by the square root of an included power, so such an approximation remains positive. The ordinary relative radial clearance, normalized by 1+r+||p-c||, is also >=2^-O(n) on the whole stock, by the difference-of-squares identity. For empty rows a fixed remote ball can have the same uniform qualitative bit/margin bound.

Thus the specific exact full all-level reverse-bit architecture has physical ball dimension at least four (260) and at most seven, with explicit O(n)-bit realization in dimension seven. For the critical architecture the present lower is sign rank five, hence physical dimension at least three for large n; the same dimension-seven upper applies. The nontrivial dimension bounds are scoped to preserving all incidences of the given digital family. Existing unrestricted full-log constructions in dimension four are different and already known; this higher-dimensional result is not a new free dimension-four result.

## 4. Scope and controls

The rank-four strong-net implication and its critical application are analytical, relying on the classical strong halfspace-net theorem and the proven exact path lower (2). The independent native control for the physical dimension-seven upper evaluates actual rational data monomials, query polynomial signs, and genuine Euclidean squared-distance powers on small digital stocks; it checks both presence and absence including empty/nonempty radius cases. No finite control is used to infer the lower in (3), and no rank-five or physical R³ upper is claimed.

A separate conjecture proposes a genuinely single-scale dimension-three phenomenon. The all-level obstruction in 260/261 and its arithmetic-progression/deletion consequences remain valid and distinct, regardless of the outcome of the critical problem.
