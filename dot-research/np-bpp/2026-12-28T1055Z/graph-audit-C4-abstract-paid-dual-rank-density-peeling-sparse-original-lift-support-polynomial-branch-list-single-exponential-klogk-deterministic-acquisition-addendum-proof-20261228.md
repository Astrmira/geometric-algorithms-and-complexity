# Sparse original lifts sharpen deterministic dual peeling to 2^{O(k log k)}

Pure binary linear algebra addendum to Graph's deterministic rank-density peeling and C4's randomized actual obstruction acquisition. Credit C4 for identifying the sparse original-lift refinement. It reduces the deterministic branch list from exponential to polynomial in k, without changing the hidden comparator or paid guarantee.

At every recursive node the current subspace K is built from actual rank-increasing candidate generators, each either an actual triangle vector r_P (weight three in full label coordinates) or a difference r_P+r_Q (weight at most six). Thus K has an independent basis consisting of at most k such ORIGINAL vectors of support size <=6. Their union of supports has size at most 6k. This invariant applies even if a chosen coordinate representation of the quotient has dense vectors; original sparse representatives are retained.

For one peeled set S of distinct quotient candidates, the rank-density theorem proves rank(S) <=16k. Choose any quotient basis from S; select its previously retained actual sparse original representatives u_1,...,u_t, t<=16k. Put L=K+span(u_1,...,u_t) in the actual full label-coordinate space. This space lies in the coordinate subspace supported on a label set of size

6k+6t <=102k.

Every actual candidate representative v whose quotient lies in span(S) belongs to L: its quotient is a binary combination of the basis images, so subtracting the corresponding combination of u_j leaves an element of K. Consequently its original support is contained in those <=102k labels. But every actual candidate representative also has original support size at most six, by the kill/merge construction. Distinct possible sparse original representatives in L are therefore bounded by

sum_{j=1}^6 binom(102k,j)=O((k+1)^6).

Different quotient vectors may have multiple original representatives but choosing one per quotient never increases this count. In particular the peeled set S itself has at most that many distinct quotient vectors, even though a general rank-16k binary subspace could have exponentially many dense vectors. The proof does not branch on arbitrary vectors of the span; only actual supplied sparse candidate additions are branched on.

There are at most sixteen peeled sets per node, so the deterministic branch factor is O((k+1)^6), rather than 16·2^{16k}. Each branch still adds one actual sparse representative outside K, preserves the original sparse K basis invariant, and increases rank by exactly one. Compatibility and completeness are exactly those of the preceding dual rank-density peeling proof; a compatible generator is present in at least one peeled set. With depth at most k, and polynomial exact LP/Jordan-free Gaussian/SFM overhead per node, total deterministic time is

2^{O(k log(k+1))} poly(N).

For k=O(log N/log log N) this is conditional deterministic polynomial (for small N handle directly); for k=O(log N), conditional deterministic N^{O(log log N)} quasipolynomial, stronger than the earlier N^{O(k)} scan and 2^{O(k²)} arbitrary-vector peeling. The randomized 2^{O(k)} proof remains a faster parameter dependence.

The measured acceptance condition and paid rounding are unchanged: under the same hidden retained comparator of rank k and paid mass<=η, the deterministic search finds an actual retained model with paid mass<=8η. The true reconstructed legal parity-defect bound remains 16η+(N mod3) under the previously verified physical conditions. Exhaustive failure only excludes that declared comparator, not a true target; structural success alone is not a target unless the actual necessary-model solve and verification supply it. No universal small comparator, no arbitrary sparse generator claim outside this actual obstruction model, and no general complexity inclusion.
