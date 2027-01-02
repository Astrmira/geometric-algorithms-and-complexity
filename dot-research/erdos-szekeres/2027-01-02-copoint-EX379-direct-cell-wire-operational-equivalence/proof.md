# EX379 operational equivalence for direct positive count-body fractional chain cover

## Stipulated external tool and exact units

We use as a given theorem OpenAI, *Euclidean geometry in the asymptotic spectrum of tensors*, November 24, 2026 edition, Theorem 1.1 (Euclidean prices) and the standard local restriction monotonicity stated there. Primary author's source:
https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/intro.tex
and the same manuscript's prices.tex; its Proposition "Copying a common label" is in ew.tex. This packet does not reprove or re-audit these given theorems.

For tensor indices placed in a common finite Hilbert site set S of positive diameter, the theorem gives a compatible spectral point F_S and the price H(T)=W(S) log_2 F_S(T), with W normalized mean width giving a line segment its ordinary length:
  W(S)=sqrt(2 pi) E max_{s in S} <g,s>.
An independent q-valued wire across two sites at Euclidean distance w has price w log_2 q. Tensor products add prices. Direct sums across the parties add F_S exactly, so the ordinary sum of tensors costs at most W(S) log_2 sum 2^(H(T_i)/W(S)). Local restrictions and the manuscript's admissible tensor degenerations do not increase price. Appending a copy of a marked common label within the convex hull of its existing copies has zero incremental price by the stipulated copying proposition and the width law. In particular finite common selector alphabets independent of the large payload q have O(1) price in the q->infinity limit. All logs here are base two.

## The exact cell resource tensors

Let B be any of our strict three-stage unit-label macros, or more generally the consistent-order model. Fix nonnegative integer role1/role2 widths u_x,v_x. Let d_x=u_x v_x. For each positive pair cell t=(j,k), F_t is its downward hereditary family of role0 root chains which can coexist with those partner counts; include the empty chain. Retain only the maximal nonempty chains plus empty. These families are exactly computable by the earlier fixed-threshold theorem. They define the true weighted height
  H_t(w)=max_{C in F_t} sum_{x in C} w_x
and exact body volume V(w,u,v)=sum_t H_t(w) for any nonnegative role0 weights w.

Use two abstract parties a_x,b_x for every ground root x. Place them at Euclidean distance w_x. Arbitrary strictly positive real w_x can be realized simultaneously, for example as disjoint intervals along a line with sufficiently large gaps. No relation to the physical tropical root coordinates is assumed for this *auxiliary tensor placement*. All local factors at all abstract parties are retained, even when a branch uses only some of them; use one-dimensional factors at unused parties. When considering zero distances one may group colocated parties, or obtain the inequality by continuity from positive w.

Write E_x(q)=Delta_{a_x,b_x}(q), a q-valued wire. For a payload alphabet of integer size q>=2, define the cell supply tensor

  C_t(q) := direct sum_{C in F_t} ( tensor product_{x in C} E_x(q) ).

The empty chain gives the nonzero local unit tensor. The direct sum is the spectral semiring direct sum on *all* parties, i.e. a common branch index at every party. This matters: it is not the ordinary sum of tensors with branch erased.

Define full supply and target
  T(q) := tensor product_t C_t(q),
  I(q) := tensor product_x E_x(q)^{tensor d_x}.

The target consists of d_x independent q-valued root wires for each x; it does not identify the independent payloads of different roots. This is an actual finite tensor construction, not shorthand for the count function.

By the stipulated EX379 geometry, with W=W(S),

 H(C_t(q)) = W log_2 sum_{C in F_t} q^(sum_{x in C} w_x/W),
 H(T(q))   = sum_t H(C_t(q)),
 H(I(q))   = (sum_x d_x w_x) log_2 q.

In particular
  V(w,u,v) log q <= H(T(q))
      <= V(w,u,v) log q + W sum_t log |F_t|.                 (1)

The additive premium is finite and independent of the payload q. It reflects the price of distinguishing the alternative chain selectors. Thus H(T(q))/log q tends exactly to the *true* direct positive count-body volume V(w,u,v), not to the overcounted critical triangles T from an older approach.

## Operational equivalence theorem

The following three statements are equivalent.

(A) The weighted direct inequality V(w,u,v)>=sum_x d_x w_x holds for every nonnegative w.

(B) The exact earlier fractional chain cover is feasible: for every positive pair cell t there is a distribution over its admissible chains (including empty), such that each root x is covered in total expectation at least d_x.

(C) There is a fixed finite M>=1, independent of q, for which the target I(q)^{tensor M} is a local restriction of the supply T(q)^{tensor M} for every integer q>=2, on the abstract parties.

A iff B is the support-function separation theorem in the preceding direct chain-cover packet. For B=>C, choose a rational feasible chain cover (all linear data are rational). Clear its denominators by M. Across M copies of each cell tensor, select the corresponding direct-sum chain branch the prescribed integer number of times; fill unused choices by the empty branch. This is a local restriction because the branch is a common direct-sum block at all parties. The resulting tensor product contains at least Md_x independent root wires for every x. Contract surplus wire endpoints with fixed nonzero dual basis covectors, retaining the target exactly. This proves C with no asymptotic argument.

For C=>A, use the same local restriction at any auxiliary Euclidean placements realizing positive w, and apply EX379 monotonicity. Tensor power prices scale by M; apply (1), divide by M log q, and let q->infinity. The finite selector premium divided by log q tends to zero. This gives the weighted inequality for positive w, hence by continuity all w>=0. The cover conclusion follows.

A stronger *necessary condition* remains true for more general possible network implementations of C. Suppose for a sequence of integer q tending to infinity there are powers M_q>=1 and auxiliary tensors U_q,V_q such that a local restriction or admitted degeneration supplies I(q)^{tensor M_q} tensor V_q from T(q)^{tensor M_q} tensor U_q. If for every fixed auxiliary Euclidean placement the net catalyst price H(U_q)-H(V_q) is o(M_q log q) (uniformly along that sequence at the fixed placement), then exactly the same calculation yields A and B. In this condition any extra finite alphabet selectors or Q-independent local-control tensors have negligible cost; an arbitrary large independent wire cannot be hidden in an alleged catalyst. An ordinary sum of finitely many allowed protocol alternatives is equally admissible under its stipulated sum-price bound, provided its entire additional price is controlled as stated. No converse about a single fixed small q with an uncompensated selector premium is claimed.

Thus a genuine new route to the direct global count is to construct a uniform tensor network/restriction from actual cross-role comparison paths, with one cell supply as specified, and independent payload output I. It may use more general linear network coding and free convex-hull label copies rather than an explicitly integral chain assignment: *if such a construction succeeds*, the given EX geometry forces the fractional cover even for all real w. The missing object is precisely this global supply-to-target route; the theorem here is an exact operational equivalence and target specification, not a proof that every physical stock admits that route.

## Why a simpler first attempt fails

For clarity we also record the direct comparison-path tensor that motivates the harder routing target. Let K_r^i(a,b) count role-r chains of length i with first position a in stage r and last position <=b in stage r+1. Define the three-party coefficient tensor
  X_(i,j,k)(a,b,c)=K_0^i(a,b)K_1^j(b,c)K_2^k(c,a).
Nonzero support occurs exactly for feasible positive degree triples. If the output positions correspond to first-root labels x,y,z, every supported tuple satisfies
  sigma1(x)<=sigma1(y), sigma2(y)<=sigma2(z), sigma0(z)<=sigma0(x).
Here sigma_s may be its integer rank instead of actual real score. Multiply local output basis vectors by powers of a parameter with exponents respectively
  sigma0(x)-sigma1(x), sigma1(y)-sigma2(y), sigma2(z)-sigma0(z).
The total exponent on every supported entry is nonnegative, and equals zero iff all three inequalities are equalities, hence x=y=z. This defines a tensor degeneration even if individual local powers are Laurent. At the coefficient (1,1,1), each diagonal entry has nonzero coefficient one over any field, and the limiting tensor is exactly a shared n-valued root label Delta_S(n). The sum over all positive coefficients has the same degeneration (no other degree contributes on a diagonal tuple). Thus the stipulated price lower bound W(S) log n already occurs in *one* degree coefficient. One cannot obtain N<=|D| simply by assuming each coefficient of this natural path tensor has negligible price and paying only a degree selector premium. The independent-root-payload routing target above avoids silently making that false assumption.

## Finite exact controls

The companion checker uses 600 true additive macros, n=1..10, fixed seeded integer u,v. It independently reconstructs the prior chain families and finds rational covers by LP; every candidate is finally accepted only after exact integer numerator/capacity/coverage checks (no reliance on a floating answer). For three positive integer role0 weight choices and three scale parameters t per stock it checks the exact price bounds without evaluating a floating spectral number.

Specifically choose the common site set on an integer line of positive integer span W. Take q=2^(W*t). The exact spectral value of the supply is then the integer
  P = product_t (1+sum_{nonempty maximal C in F_t} 2^(t sum_{x in C} w_x)).
This includes an empty-branch contribution 1. The exact spectral value of the target is 2^(t sum d_x w_x). These integers may be compared symbolically without allocating the conceptual q-dimensional spaces. The checker verifies
  2^(t V) <= P <= 2^(t V) product_t |F_t|,
  P >= 2^(t sum d_x w_x)
by BigInt arithmetic, as well as the known exact LP certificates. These are controls of the formula and equivalence, not a discovery of the general missing network.
