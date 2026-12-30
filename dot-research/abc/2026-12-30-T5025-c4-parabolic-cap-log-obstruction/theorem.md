# C4 — Full-log obstruction for a clipped parabolic subgraph, even with fixed transverse span

This is a precise warning about a possible method for the ordinary zero-margin affine ellipse shape-law question. Decomposing true extreme ellipse tips into translated concave pseudoparabolas plus one-sided linear cutoff does not by itself give any sub-full-log strong net bound: that broader convex cap range family already has the full logarithmic lower.

Consider the actual strict planar parabolic caps
P(a,B)={(x,y): (B²/2)(x−a)²<y<B²}, a∈[1,2), B≥1.
Their transverse horizontal half-span at the ceiling is the constant √2 for every B; the bottom is a single parabola apex and the ceiling is flat. These are smooth strictly convex lower graphs clipped by a single horizontal line (apart from the ceiling joins). Their strong epsilon-net worst order is Θ(R log R), R=1/ε≥2, with the lower R log₂ R/9. In particular the more general family made from concave quadratic hypographs intersected with ONE coordinate halfplane, after swapping and reflecting coordinates, already requires the full logarithmic order. Its unclipped graph boundaries pairwise cross at most twice. Thus a generic pseudoparabola-plus-clip approach cannot close the true ellipse shape-law open case. Any successful reduction has to use the actual relation among shape, cutoff, curvature, and translation; this corollary does not prove the same lower for other coupled cap laws, nor for the original affine |λ|≠1 ellipse class.

## Proof by strict physical transfer

The user's primary dyadic-grid source is Cao, Xiao, Zhao, *Tight Bounds for Strong Epsilon-Nets for Three-Dimensional Balls and Axis-Parallel Ellipses*, arXiv:2612.15139v2, https://arxiv.org/html/2612.15139v2 (the same construction is in the monograph's geometric-transversal chapter). Their finite actual row coordinates (X_R,Y_R) and query parameters (a,B) give, writing Δ=a−X_R and h=Y_R/B>0, the following rigorous strict margins (Lemma 3.2):
* incidence: 0<Δ≤h/2 and h<1/4;
* nonincidence: h≥2 or |Δ|≥2h.

Take as the actual parabolic-cap data label (X_R,Y_R²) and query P(a,B). Its two inequalities are simply
Δ² < 2h²,   h<1.
Every incidence satisfies both strictly. Every nonincidence lies strictly outside at least one of the two constraints: h≥2 puts it strictly above the cap, while |Δ|≥2h forces Δ²≥4h²>2h². Thus these genuine convex parabolic caps realize exactly the same complete dyadic incidence table, including every nonincidence and strict margin. The source's avoiding-path bound and net transfer (Lemma 2.1 and Proposition 2.3) give the same R log₂ R/9 lower, even if only ranges with strictly more than εN labels need be hit. The class is fixed-degree semialgebraic with finite VC dimension (for example intersection of two bounded-degree polynomial inequalities), so the standard epsilon-net theorem gives the matching O(R log R) upper.

After the rigid coordinate change (u,v)=(−y,x), P(a,B) becomes the region
−B² < u < −(B²/2)(v−a)².
The right boundary is one global concave quadratic graph; any two such graphs intersect at most twice or coincide. The additional constraint is just one linear coordinate cutoff. Thus this exact transfer disproves a universal sub-full-log upper for that broader clipped graph model. It does not contradict linear nets for the unclipped pseudograph ranges or for actual robust ellipse tips. The geometric reason this auxiliary cap family permits the old transposed-grid construction is that its total long depth and parabolic curvature coefficient are proportional, giving constant transverse width, exactly the special behavior exploited by the fixed-width tangent ellipse lower. The original affine λ≠±1 family has a different scale relation, and the transfer above does NOT preserve that shape law.

## Independent exact replay

Run `python3 replay.py` (standard library arbitrary integers only). It instantiates the original dyadic scale formulas at depths 1–5, actual distinct stock coordinates and actual parabolic caps. The strict inequality Δ²<2h² compares an integer square with a binary power; bit-length tests implement the comparison exactly, falling back to full integer squaring when necessary. Stock coordinates are dyadic real numbers, not floating approximations. All trace masks are reconstructed and checked against the dyadic rectangle incidence rows; every nonincidence is additionally shown strictly outside some constraint. The original avoiding-path count lower is independently checked over all selected subfamilies through depth 3, then fixed 500 random subfamilies at each deeper depth (the source's general proof, not those tests, establishes the universal combinatorial lemma).

Native exit 0: 73,560 actual exact cap membership tests, 2,616 strict hits, 70,944 strict misses, 5,132 avoiding-path controls, depths 1–5 with up to 64 actual different labels and 1,024 actual cap ranges in one stock. Exact coordinate denominator exponent reaches 393218 without approximation. This supplies a concrete reason to abandon the overly broad cap clipping upper subproblem and retain actual scale-coupling restrictions in the original geometry line.
