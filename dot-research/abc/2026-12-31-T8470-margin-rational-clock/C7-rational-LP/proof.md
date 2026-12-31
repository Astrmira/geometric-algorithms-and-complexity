# C7: rational-bank theorem and exact Bernstein LP positive certificates at rational switch times

This separate supplement concerns the stronger no-interior-tie fixed-clock convention of T8445. The construction and rationality argument were independently proposed by the campaign's parallel research and are independently verified here with exact integer banks. It uses classical degree elevation/interval positivity (V. Powers and B. Reznick, *Polynomials that are positive on an interval*, https://experts.illinois.edu/en/publications/polynomials-that-are-positive-on-an-interval/). No claim of novelty is made for the standard Bernstein positivity statement.

## 1. Exact LP hierarchy

Fix a real prescribed strictly ordered switch clock, finite label alphabet, and degree bound \(d\ge1\). For each run and rival take \(q(t)=p_{\rm winner}(t)-p_{\rm rival}(t)\) as in T8445. Transform its domain to the unit interval:
- finite run \((l,r)\): \(f(x)=q(l+(r-l)x)\);
- right or left ray ending at \(s\): \(f(x)=(1-x)^d q(s\pm x/(1-x))\);
- when the only run is the whole real line: \(f(x)=[x(1-x)]^d q((2x-1)/(x(1-x)))\).

The third map is bijective from \((0,1)\) onto \(\mathbb R\), since \((2x-1)/(x(1-x))=1/(1-x)-1/x\) has positive derivative and the two infinite endpoint limits. All multipliers are positive on \((0,1)\). Each \(f\) is a real polynomial; degree at most \(d\) in the finite/run-ray cases and at most \(2d\) for the entire-line case. Its coefficients depend linearly on the original polynomial bank and rationally (in fact via polynomial expressions in these transforms) on the clock. Thus exact required strict inequalities on the open runs are equivalent to every transformed polynomial being positive on \((0,1)\). Endpoint disputes, including multiple ties at a switch, do not require additional constraints; for adjacent winners, continuity of the positive inequalities on both sides imposes their equality at the switch.

For each common elevation level \(D\) at least the transformed degree bound, express each \(f\) in Bernstein basis
\[
 f(x)=\sum_{i=0}^D b_i B_{i,D}(x),\qquad B_{i,D}(x)=\binom Di x^i(1-x)^{D-i}.
\]
Require \(b_i\ge0\) for every coefficient of every comparison, and separately \(\sum_i b_i\ge1\) for each comparison. Every such requirement is linear in the unknown original bank (the clock is fixed). Thus one finite LP at level \(D\) suffices for a positive realization certificate.

**Soundness.** Every \(B_{i,D}\) is strictly positive on \((0,1)\), and there is at least one positive coefficient in every comparison. Thus all transformed differences are strictly positive on the entire open unit interval. Inverting each domain map gives exactly the required strong physical word, including both infinite rays or the entire line. No finite grid of comparisons is being treated as a surrogate for the continuous inequality.

**Completeness across finite levels.** For any strict feasible real bank, every transformed polynomial has \(f>0\) on \((0,1)\). Factor exactly its endpoint root multiplicities:
\[
       f(x)=x^a(1-x)^b g(x)
\]
where \(g\) is strictly positive on the closed interval. This follows by continuity and the signs of the first nonzero inward Taylor terms; \(a,b\) are nonnegative integers (possibly zero) and the degree is finite. Then \(\min_{[0,1]}g>0\).

For \(g(x)=\sum_{j=0}^m g_j x^j\), the degree-\(M\) Bernstein coefficient at index \(i\) is
\[
   \widehat b_{i,M}=\sum_{j=0}^m g_j\frac{(i)_j}{(M)_j},
\]
where \((u)_j=u(u-1)\cdots(u-j+1)\) and \((u)_0=1\). One direct proof is \(\sum_i (i)_j B_{i,M}(x)=(M)_j x^j\), obtained by cancelling factorials and using the binomial theorem. The ratio \((i)_j/(M)_j\) is the probability that all \(j\) draws without replacement from \(M\) objects belong to a specified subset of \(i\) objects. It differs uniformly from \((i/M)^j\), the probability with replacement, by at most \(j(j-1)/(2M)\): use the same independent draws, keeping them if all are distinct, and resample without replacement conditional on a repeat. Hence \(\widehat b_{i,M}-g(i/M)\) tends uniformly to zero, and for every sufficiently large \(M\) all coefficients are strictly positive. Finally
\[
 x^a(1-x)^b B_{i,M}(x)=
 \frac{\binom Mi}{\binom{M+a+b}{i+a}}B_{i+a,M+a+b}(x).
\]
Multiplying back preserves nonnegativity; only indices below \(a\) and above \(M+a+b-b\) are forced to zero. Thus for each comparison, at all sufficiently large total levels \(D\) it has nonnegative coefficients and at least one positive coefficient. The collection of run/rival comparisons is finite, so there is one common level \(D\) for all. A common positive scaling of the original bank makes all finite coefficient sums at least one, preserving every strict comparison.

Consequently the hierarchy of feasibility LPs is exact as a positive certificate scheme: the strong physical word is feasible if and only if some finite elevation level succeeds. Raising degree preserves nonnegativity by the usual convex combination of neighboring Bernstein coefficients. For \(n=1\) with no rivals the system is vacuous, as expected.

## 2. Rationality theorem

If all prescribed finite switch times are rational, every LP just described has rational entries, since the domain transforms are rational linear coefficient maps and the Bernstein changes of basis have rational entries. A nonempty polyhedron defined by finitely many rational linear equalities and weak inequalities has a rational point: for instance eliminate variables by rational Fourier–Motzkin elimination, then restore each variable within rational lower/upper endpoints, choosing a rational number in any nonempty interval (including unbounded intervals). Therefore whenever a real bank realizes the strong physical word at a rational prescribed clock, one finite LP gives a rational bank at **that same clock**. Multiplying by one positive common denominator yields an integer bank if desired. This remains true if there are vanishing leading coefficients, multiple roots at switches, or third-party ties at switches. The theorem does not assert that a free real clock may be replaced by a rational clock, or that rational coefficient banks always have rational switch times.

An additional advantage is certificate simplicity: rational coefficients and finite nonnegative Bernstein coefficient lists can be verified using just integer arithmetic after clearing denominators. They do not involve numerical PSD tolerance. The T8445 conic formulation remains an exact fixed-clock characterization for general inputs and for the weaker isolated-tie convention.

## 3. Unbounded certificate degree for an individual polynomial

A fixed bound on elevation degree cannot certify all strict positive comparisons, even of degree two. Let
\[
       f_M(x)=M(2x-1)^2+1\quad(M=2,3,\ldots).
\]
Its minimum value is one; the relative depth of the near-double-root changes with \(M\). At level \(D\ge2\) its coefficient is
\[
      b_{i,D}=M+1-4M i/D+4M i(i-1)/(D(D-1)).
\]
The minimum over integer \(i\) occurs at the center (two central indices if \(D\) is odd). The exact minimum is \(1-M/(D-1)\) for even \(D\), and \(1-M/D\) for odd \(D\). Thus the first degree with all coefficients nonnegative is exactly \(M\) if \(M\) is odd, or \(M+1\) if \(M\) is even. This is an exact lower example for certification of this *individual comparison*, not a lower bound for finding another feasible bank for the same word/clock. In particular failed finite LP levels cannot be used as nonexistence certificates.

For an exact interior double root \(f=(2x-1)^2\), every elevation level has a negative coefficient: a nonzero polynomial with all Bernstein coefficients nonnegative is strictly positive on \((0,1)\), whereas this one vanishes at \(1/2\). Thus a Bernstein certificate must not be required for the weaker compressed strict-winner convention that ignores isolated ties.

## 4. Independently reproducible exact controls

Run `node check.mjs. For four genuine actual switch words at integer clocks \(s_i=i\), compute integer polynomial banks from the simple equality system by signed maximal cofactors, using exact Bareiss elimination, divide their common gcd, and orient from the first strict winner. The all-interval Bernstein comparisons then provide independent certification of actual strict physical realizability, rather than just trusting the cofactor equalities. Results:
- binary `0101 (4 runs): 4 comparisons, 16 coefficients at common \(D=3\);
- ternary `01020212 (8 runs): 16 comparisons, 64 coefficients at \(D=3\);
- four labels `010202131323 and `012103031323 (12 runs each): 36 comparisons and 144 coefficients each at \(D=3\).

The last two are full real 12-run physical banks at the explicit clock 1 through 11; the cofactor banks are written in results, not generated by a floating solver. Their finite-interval and both compactified-tail Bernstein identities are reconstructed independently in the power basis, with every coefficient's sign and normalized sum checked. The full-line map is tested on \(q(t)=1+t^2\) with cubic bound, yielding a degree-17 positive certificate. Endpoint factors with up to three combined vanishing orders are tested for exact zero coefficient ranges. The near-double-root delay law is checked from \(M=2\) through a specified ten-value bank including \(M=1001\), and exact interior-double-root negative controls at every degree 2 through 130. All arithmetic is BigInt; 602,877 coefficient evaluations and 14,023 assertions pass.

The degree-elevation hierarchy is a positive-certification method. It has no established finite universal search bound here, and it does not replace the exact conic negative-feasibility formulation or address larger free-clock extrema.
