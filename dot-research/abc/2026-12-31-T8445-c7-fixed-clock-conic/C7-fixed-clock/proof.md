# C7: exact whole-axis cubic winner feasibility at prescribed switch times

## Scope and principal result

Fix a nonempty word \(W=w_0\cdots w_{L-1}\) with no equal neighboring labels, a finite label set of size \(n\) containing its letters, and strictly ordered switch times \(s_1<\cdots<s_{L-1}\). A realization consists of real polynomials \(p_a(t)\) of degree at most \(d\), where \(d\ge1\). The open runs are \((-\infty,s_1)\), \((s_i,s_{i+1})\), and \((s_{L-1},\infty)\), with the whole line as the only run when \(L=1\).

**Compressed strict-word convention:** the desired winner is uniquely maximal apart from finitely many isolated ties inside its run. Such exceptional times are ignored when compressing the strict-winner cells. The actual switches between different winners must be precisely the prescribed \(s_i\). This is not the same as requiring uniqueness at every interior instant. Both conventions are treated separately below.

For a prescribed cubic switch clock, deciding compressed-word realizability is *exactly* one finite second-order-cone feasibility system of size \(O(nL)\); no sampling discretization or enumeration of root orders is involved. For the stronger no-interior-tie convention the exact system is a semidefinite feasibility problem with matrices of size at most four. All-degree extensions follow by replacing the elementary \(2\times2\) cones by larger Gram matrices. These are new formulations of the physical word problem using classical positivity representations, not new theorems about univariate nonnegative polynomials. They neither supply a free-clock algorithm (the coefficients of the conic system depend on the clock) nor assert polynomial-time exact conic feasibility in arbitrary degenerate instances.

## 1. Classical univariate positivity representation (self-contained proof)

For real \(l<r\), write \(z=(t-l)/(r-l)\). A real polynomial \(q\) of degree at most \(d\) is nonnegative on \([l,r]\) if and only if it has the following representation, with each \(S_i\) a sum of squares:

- \(d=2m\): \(q=S_0+(t-l)(r-t)S_1\), with degrees at most \(2m,2m-2\), respectively (omit the second term if \(m=0\)).
- \(d=2m+1\): \(q=(t-l)S_0+(r-t)S_1\), both of degree at most \(2m\).

Similarly, \(q(s+x)\ge0\) for all \(x\ge0\) if and only if \(q(s+x)=S_0(x)+xS_1(x)\) with square degrees bounded by \(2\lfloor d/2\rfloor,2\lfloor(d-1)/2\rfloor\). The left tail uses \(x=s-t\). Entire-line nonnegativity is equivalent to a sum of squares of maximum degree \(2\lfloor d/2\rfloor\).

These are classical Markov–Lukács representations; see Konrad Schmüdgen, *The Moment Problem*, Springer GTM 277, Corollary 3.24 (https://www.imath.kiev.ua/~golub/ref2/The-Moment-Problem.pdf#page=84), and related interval-positivity work by V. Powers and B. Reznick, *Polynomials that are positive on an interval* (https://experts.illinois.edu/en/publications/polynomials-that-are-positive-on-an-interval/).

For completeness: a real polynomial nonnegative on the real line is a sum of two squares of real polynomials. For a nonzero nonnegative polynomial, every real root has even multiplicity, and nonreal roots occur in conjugate pairs; taking half the real root multiplicities and one from each conjugate pair gives a complex polynomial \(f\) for which the original equals \(f\bar f=(\Re f)^2+(\Im f)^2\), with positive leading scale absorbed. The zero polynomial is immediate.

On the interval in normalized \(z\) coordinates, form \(P(x)=(1+x^2)^d q(l+(r-l)x^2/(1+x^2))\). This is an even nonnegative polynomial of degree at most \(2d\). Express as a sum of squares of degrees at most \(d\). Averaging the identity at \(x,-x\) eliminates the cross terms of the even and odd parts of each square, yielding \(P(x)=\sum A_i(x^2)^2+x^2\sum B_i(x^2)^2\), with \(\deg A_i\le\lfloor d/2\rfloor,\deg B_i\le\lfloor(d-1)/2\rfloor\). Substitute \(x^2=z/(1-z)\) and multiply by \((1-z)^d\). For even \(d=2m\), the result is a sum of squared polynomials of degree at most \(m\) plus \(z(1-z)\) times squares of degree at most \(m-1\). For odd \(d=2m+1\), it is \((1-z)\) times squares of degree at most \(m\) plus \(z\) times squares of degree at most \(m\). The identities extend by polynomial equality to endpoints. Translating to \(t\) only multiplies weights by positive constants, absorbed into squares. For the halfline substitute \(x^2\) directly and repeat even/odd square averaging. The converses are immediate because all displayed weights are nonnegative on the designated domain.

A sum of squares of polynomials of degree at most \(k\) is equivalent to \(v_k(x)^T Gv_k(x)\) with \(v_k=(1,x,\ldots,x^k)^T\) and a real positive semidefinite \((k+1)\times(k+1)\) Gram matrix \(G\). In one direction use sums of outer products of coefficient vectors; in the other factor the PSD matrix as \(U^TU\). Polynomial coefficient matching is linear in \(G\).

## 2. Exact compressed-word system

On each run \(I_i\) and for every \(b\ne w_i\), let \(q_{ib}=p_{w_i}-p_b\). Impose the above nonnegativity representation on the *closure* of that run (one closed interval, closed halfline, or the whole line). Impose also the linear probe inequality
\[
       \sum_{j=0}^d q_{ib}(x_{ij})\ge 1,
\]
where \(x_{i0},\dots,x_{id}\) are any distinct fixed interior probes of \(I_i\). The probes serve only to exclude zero comparison polynomials, not to infer nonnegativity from finite samples. For rational clock choose rational probes, e.g. equally spaced between endpoints or unit offsets on a ray.

**Necessity:** in a realization the differences are nonnegative by continuity and nonzero because the winner is unique at some point. A nonzero polynomial of degree at most \(d\) has no more than \(d\) distinct roots, so the sum of the \(d+1\) nonnegative probe values is strictly positive. Collect all finitely many run/rival pairs. Multiply *every* \(p_a\) by a common positive constant, large enough that each sum is at least one. This preserves the physical clock and all winners. When no rivals exist the constraints are vacuous.

**Sufficiency:** nonnegativity and the probe bound imply each comparison is nonzero, hence has finitely many roots. Outside the union of these roots in a run, \(w_i\) is the unique largest polynomial; at the prescribed endpoints, the adjacent run winners are tied by the two closed-run inequalities. Thus no additional strict winner occurs, and every designated open run has strict winner points arbitrarily close to both its endpoints (or arbitrarily far on a tail). Compressing across isolated ties gives exactly \(W\), with precisely the prescribed switch times. Unused labels are allowed, but a duplicate of any used label is excluded automatically. Adjacent nonidentical letters are essential.

For \(d=3\) each finite run needs \(q=(t-l)v_1^TG_0v_1+(r-t)v_1^TG_1v_1\). On the right tail it is \(q(s+x)=v_1^TG_0v_1+xv_1^TG_1v_1\), and on the left tail replace \(s+x\) by \(s-x\). On the whole line use just one \(2\times2\) Gram. The local coordinate translation/reflection maps all polynomial coefficients linearly. For a symmetric \(2\times2\) Gram \(\begin{pmatrix}a&b\\b&c\end{pmatrix}\), PSD is equivalent to \(\|(2b,a-c)\|_2\le a+c\). This gives a SOCP with \(4n\) polynomial coefficients, at most two three-parameter Grams per comparison, four coefficient equalities per comparison and one probe inequality. A common polynomial may be set to zero without changing the word. The formulation is precisely finite and polynomial-size; it is not an assertion of efficient exact SOCP feasibility under arbitrary degeneracy.

## 3. Stronger: uniqueness on every open run, no isolated ties

A direct positive-margin inequality \(q\ge1\) is impossible at a switch. Instead use an endpoint-order-insensitive barrier. For a finite closed interval \([l,r]\) let
\[
   B(t)=((t-l)(r-t))^d.
\]
If \(q\) has degree at most \(d\), then \(q>0\) on \((l,r)\) if and only if there exists \(\epsilon>0\) with \(q-\epsilon B\ge0\) on \([l,r]\). One direction is direct since \(B>0\) inside. In the other, continuity gives \(q\ge0\) at the endpoints. A zero endpoint has multiplicity at most \(d\); its first nonzero Taylor coefficient from the interior must be positive. Therefore \(q/B\) has a strictly positive or infinite limit at each endpoint. It is continuous and strictly positive inside, hence has a positive infimum. The same argument allows endpoints where \(q\) is nonzero.

For a ray put \(x=t-s\) or \(x=s-t\). The barrier is \(x^d/(1+x^d)\), which is positive for \(x>0\), vanishes to order \(d\) at zero and tends to one at infinity. Exactly the same equivalence is
\[
    (1+x^d)q(s\pm x)-\epsilon x^d\ge0\qquad(x\ge0).
\]
Indeed if \(q>0\) on the open ray, \(q(x)(1+x^d)/x^d\) has positive or infinite limits at zero and infinity (at infinity a positive-on-ray polynomial either has positive leading coefficient and grows, or is a positive constant). The positive infimum follows. For the whole line positivity is equivalent to \(q\ge\epsilon\), because any nonconstant everywhere-positive real polynomial is even degree and tends to infinity at both ends.

For every run/rival pair choose such an \(\epsilon\). Uniformly scale the original polynomials by the reciprocal of the minimum of these finitely many positive margins. Thus one can set every barrier margin to one. The modified comparison polynomials in the displays have degree at most \(2d\) and coefficients *affine* in the unknown original coefficients. Apply Section 1 with degree bound \(2d\); the finite-interval or ray Gram sizes are at most \(d+1,d\) (or one whole-line size at most \(d+1\)). For cubics this is a single small-block SDP with at most \(4\times4\) and \(3\times3\) blocks. It handles switch multiplicity up to three and arbitrarily small original strict margins without branching on endpoint multiplicity. It imposes actual nonnegativity also at both sides of all switches; not merely strict positivity at sampled points. No isolated-tie exception remains.

## 4. Exact controls and limitations

Run `node check.mjs`. It uses only integer arithmetic and deterministically generates 441 finite-interval, ray, reflected-ray and line controls (degrees 1–7). Each SOS is reconstructed from factor coefficients and from its separately formed Gram matrix, with all nonempty principal minors checked exactly. Additional controls include:
- actual cubic ABAB at clocks \(-1,0,1\), difference \(t-t^3\), explicit SOS on both finite runs and tails, exact root factorization, reflected and translated coefficients, four positive interior probes per run;
- six-degree strong-barrier certificates for \(x^3,(1-x)^3,1\) on \([0,1]\), and \(x^3,x^2,1\) on the halfline; integer identities or a common factor of 4 to clear denominators;
- the weak whole-line comparison \(t^2\), tied only at zero, versus the strict comparison \(1+t^2\);
- the nonnegative interval cubic-bound comparison \((2x-1)^2\), with an isolated interior tie, valid weak Gram and provably invalid strict barrier; the cubic Bernstein representation has negative middle coefficients \(-1/3,-1/3\). Thus requiring all Bernsteins positive would incorrectly reject a feasible nonnegative comparison.

The controls verify the identities and Gram conditions, not a numerical optimizer or all possible clocks. The equivalences are rigorous by Sections 1–3. General free switch clock realizability, arbitrary-time observation universality, the extremal C7 functions at larger alphabet counts, and strong conic dual infeasibility certificates in degenerate cases are not settled by this theorem.
