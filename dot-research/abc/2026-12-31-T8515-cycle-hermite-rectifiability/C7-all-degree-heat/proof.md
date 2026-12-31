# C7 heat homotopy, all degrees: Hermite bands and variation diminution

This extends the cubic heat-flow packet to arbitrary fixed degree \(d\ge1\). Let the score bank be real polynomials \(p_i\) of degree at most \(d\). Write
\[
             T_h=e^{h\partial_t^2}=\sum_{k\ge0}\frac{h^k}{k!}\partial_t^{2k}
\]
on polynomials, a finite sum that preserves their degree and satisfies \(T_hT_s=T_{h+s}\) by the binomial identity. We study the full strict upper-envelope word of \(T_hp_i\), ignoring isolated ties when compressing winner cells.

## 1. Monic Hermite polynomials and the two heat signs

Define
\[
  H_j(x)=\sum_{k=0}^{\lfloor j/2\rfloor}
      \frac{(-1)^k j!}{k!(j-2k)!}x^{j-2k},
  \qquad K_j(x)=i^{-j}H_j(ix).
\]
Here \(i=\sqrt{-1}\), and \(K_j\) is a real polynomial whose displayed coefficients all have the positive sign. The identities by direct expansion are
\[
 H'_j=jH_{j-1},\quad H_j=xH_{j-1}-2(j-1)H_{j-2},\quad
 T_{\mp M}t^j=M^{j/2}\{H_j,K_j\}(t/\sqrt M)
 \quad(M>0).
\]
In the last expression the minus sign uses \(H_j\), the plus sign \(K_j\). These are classical monic Hermite polynomials with variance convention 2.

All \(j\) roots of \(H_j\) are real and simple, and they interlace the \(j-1\) roots of \(H_{j-1}\). A short induction starts from \(H_0=1,H_1=x\). At each of the previous polynomial's roots, the recurrence gives \(-2(j-1)H_{j-2}\). By the induction interlacing property these values are nonzero and alternate in sign. At the rightmost previous root the \(H_{j-2}\) value is positive, so \(H_j\) is negative there and positive at large positive \(x\); at the leftmost root the signs similarly oppose the far negative sign of the monic degree-\(j\) polynomial. There is therefore one root in each of the \(j\) intervening/exterior intervals, and degree \(j\) implies they are all simple and exhaust the polynomial. The parity of \(H_j\) follows from its formula, so zero is a root exactly when \(j\) is odd. The \(K_j\) roots are therefore simple and purely imaginary, with exactly one real root (zero) for odd \(j\), and none for even \(j\).

## 2. Exact local root death law for forward heat

For any nonzero real polynomial \(q\) of degree \(d_q\), its sufficiently large negative-heat transform has \(d_q\) simple real roots, by scaling: if leading coefficient is \(A\),
\[
    M^{-d_q/2}T_{-M}q(\sqrt M\,x)\longrightarrow A H_{d_q}(x)
\]
coefficientwise and hence uniformly on compact \(x\)-sets. Each simple real Hermite root gives a real root in a small disjoint sign-changing interval; this exhausts all \(d_q\) roots. In particular the discriminant of \(T_hq\), a polynomial in \(h\), cannot vanish identically (linear and constant cases are trivial). There are only finitely many multiple-root heat times.

Suppose \(T_{h_0}q\) has a real root at \(t_0\) of multiplicity \(m\ge2\). Its Taylor expansion there is \(A_m(t-t_0)^m+\sum_{j>m} A_j(t-t_0)^j\) with \(A_m\ne0\). By the heat semigroup and translation invariance of differentiation, set \(h=h_0\pm\epsilon\), \(t=t_0+\sqrt\epsilon\,y\). Then
\[
 \epsilon^{-m/2}T_{h_0\pm\epsilon}q(t_0+\sqrt\epsilon\,y)
   = A_m\{K_m,H_m\}(y)+O(\sqrt\epsilon),
\]
where plus uses \(K_m\) and minus \(H_m\); convergence is uniform on compact complex \(y\)-sets. The elementary continuity of polynomial roots (or Rouché's theorem on disjoint small circles around the simple limiting roots) gives exactly one nearby root of each scaled limiting root, counting multiplicity. They are the full inventory of the original \(m\)-fold root, because on a small fixed complex disk about \(t_0\), the unscaled polynomial retains exactly its original \(m\) roots by the same continuity theorem. For the negative side all limiting roots are real simple and the nearby real-polynomial roots are real (alternatively opposite signs bracket them); for the positive side each nonzero imaginary limiting root is nonreal for sufficiently small \(\epsilon\). If \(m\) is odd, the unique root near zero must be real by conjugation. Thus across that critical parameter forward heat removes exactly \(m-(m\bmod2)\) real roots near \(t_0\), with every surviving root simple for sufficiently close regular parameters.

All real simple roots persist locally away from critical parameters; nonreal roots can become real only through a multiple real root by conjugation. The leading coefficient is unchanged by \(T_h\), so no root escapes to infinity on a bounded heat interval (uniform Cauchy bound). The number of real roots counted at regular parameters is therefore nonincreasing under forward heat, for all degrees. This is a polynomial heat-equation variation-diminishing law, here proved directly by Hermite scaling, not asserted as a new general theorem about PDE. The exact local multiplicity change is valid even with other roots elsewhere.

Consequently for a finite bank of pairwise distinct polynomials, at all but finitely many heat parameters every pair has only simple roots. Arbitrarily small heat motion preserves any finitely many strict winner samples. An original extreme-length physical word (or a word maximal by strict-word supersequence in its realization class) can thus be realized with all pair roots simple and no isolated interior ties: the perturbed word contains the original via the retained samples, and maximality forbids any additional runs. This is a free-clock regularization statement; exact switch times may move and third-party ties at switches can remain. Duplicate polynomials may be removed if discussing strictly winning labels, since duplicate labels cannot be uniquely maximal.

## 3. Complete two-sided asymptotic word theorem

Suppose \(n\ge2\), the leading coefficients \(a_i=[t^d]p_i\) are distinct, and the coefficient points \((a_i,b_i)\), \(b_i=[t^{d-1}]p_i\), have no three collinear. Let \(U\) be the upper convex-hull chain of these points in increasing \(a_i\), and \(L\) the lower chain in decreasing \(a_i\). The values of the remaining coefficients are arbitrary. The \(n=1\) case is a single run.

**Positive asymptote.** If \(d\) is even, for sufficiently large positive \(M\) the whole-axis word of \(T_M p_i\) is just the unique largest leading-coefficient label. If \(d\) is odd the exact eventual word is \(U\).

Proof: every relative polynomial has degree \(d\) and nonzero leading coefficient. Scale by \(M^{d/2}\) and write \(t=\sqrt M\,x\); the transformed difference converges to a nonzero multiple of \(K_d(x)\). All \(d\) limiting roots are simple, so for large \(M\) every pair difference has zero real roots for even \(d\), and exactly one real root for odd \(d\). In the even case the sign is then its leading coefficient's sign everywhere, making the maximum-leading label the winner. In odd degree \(d=2k+1\), divide the transformed bank at fixed \(t\) by \(M^k(d-1)!/k!>0\). Its scores converge uniformly on bounded intervals to \(d a_i t+b_i\), because only the highest two monomials can contribute at order \(M^k\), and their transformed terms of that order are \(d a_i t\) and \(b_i\). The unique pair root must converge to the corresponding affine root by opposite-sign bracketing, so all pair roots lie eventually in a bounded interval. The line upper envelope has word \(U\). At each top line crossing only two lines tie (no collinear triple in the coefficient plane) and the others have a strict gap, stable on a small neighborhood. Uniform convergence preserves these strict gaps; the two designated labels have a unique relative root nearby and switch exactly once. Away from small crossing neighborhoods the line winner has a uniform strict gap on the bounded root region, and outside it no further pair root exists. Hence the entire physical winner word eventually equals exactly \(U\), not merely a sampled subsequence.

**Negative asymptote.** Let \(r_1<\cdots<r_d\) be the roots of \(H_d\). For sufficiently large \(M>0\), the exact entire-axis word of \(T_{-M}p_i\) is the concatenation of \(d\) chains, one chain for each band about \(r_j\sqrt M\). The band is \(U\) when \(d-j\) is even, \(L\) when \(d-j\) is odd. Compress the duplicate label at each shared boundary of two successive chains (upper ends at max-leading, lower begins there, and conversely). Thus
\[
     \mathcal L_d=\lceil d/2\rceil |U|+\lfloor d/2\rfloor |L|-(d-1).
\]
It follows that the largest possible eventual negative-heat length under these hypotheses is exactly
\[
     \lceil d/2\rceil n+\mathbf1_{d\text{ even}}.
\]

Proof: for a relative pair with leading and next leading coefficients \(A\ne0,B\), set \(t=r_j\sqrt M+y\). Expand using the scaled Hermite identities and \(H'_d=dH_{d-1}\). Uniformly for bounded \(y\),
\[
  M^{-(d-1)/2}T_{-M}q(r_j\sqrt M+y)
       \longrightarrow H_{d-1}(r_j)(dAy+B).
\]
The derivative identity comes from the highest monomial's first Taylor term at \(r_j\); the next monomial contributes \(B H_{d-1}(r_j)\); every lower term tends to zero at this scale. Because \(r_j\) is a simple Hermite root, \(H_{d-1}(r_j)\ne0\). Each band therefore contains a real root of the difference tending to \(r_j\sqrt M-B/(dA)\), by sign bracketing about the affine root. The \(d\) bands become mutually disjoint, so these are precisely all \(d\) pair roots. In particular all are simple and no additional root can occur in the gaps or tails.

In each band the scaled bank has affine limiting scores \(H_{d-1}(r_j)(d a_i y+b_i)\). The positive sign gives the upper line envelope \(U\), the negative sign the lower line envelope \(L\). Since \(H'_d(r_j)\) is the product of \(r_j-r_\ell\) for \(\ell\ne j\), its sign is \((-1)^{d-j}\). All limiting top crossings are binary. As in the positive proof, choose a bounded interval encompassing all limiting affine crossings, disjoint small neighborhoods of the actual top crossing times, and use strict line-score gaps and the exhausted pair-root inventory to deduce exactly the line-envelope word in that band. The root-free gaps between bands join the shared endpoint winners of successive opposite-sign chains. There are no other runs, including at infinity. This proves the word formula.

The upper and lower convex-hull chains share only their extreme endpoints, so \(|U|+|L|\le n+2\). Since \(|U|\le n\),
\[
 \mathcal L_d \le
 \lfloor d/2\rfloor(n+2)
 +(\lceil d/2\rceil-\lfloor d/2\rfloor)n-(d-1)
 =\lceil d/2\rceil n+\mathbf1_{d\text{ even}}.
\]
Choose distinct \(a_i\) and \(b_i=-a_i^2\); all coefficient points then belong to the upper hull, and the lower chain contains just endpoints, realizing equality. This is an exact all-degree heat-asymptote extremum, *not* the general extremal bound for arbitrary degree-\(d\) polynomial envelopes.

## 4. Exact controls

Run `node check.mjs. The polynomial heat transform is computed with exact integer factorial factors and a common denominator power for rational heat. The checker builds primitive rational Sturm sequences, isolates all pair roots into disjoint narrow rational intervals for the bank cases, then evaluates every open root cell including both tails by exact homogeneous Horner evaluation. Convex-hull labels are computed independently by exact cross products on the leading and second-leading coefficients.

There are 48 integer banks (degree 1–8, \(n=2,4,6\), sharp and random coefficients for each), with distinct pair secant slopes to avoid accidental coincident isolated-root intervals in the controls. Both \(h=10^{10}\) and \(h=-10^{10}\) are replayed for each: 96 exact whole-axis words agree with the theorem, 24 sharp negative-heat banks attain the stated length, and 1,760 pair roots are isolated across those bank replays. There are also 24 multiplicity controls, \(m=1,\ldots,8\), using \(t^m\), \(t^m(1+t+2t^2)\), and \(t^m(t-5)\); exact Sturm at \(h=\pm10^{-6}\) verifies local root counts \(m\to m\bmod2\) in \((-1/2,1/2)\), and independently checks that the only extra real root in these controls is the persistent one from \(t-5\). Total reported exact assertions 230,111, isolation splits 219,807. The finite controls do not substitute for the asymptotic proof.

Scope: genuine polynomial bank heat-flow words, large-parameter limits, and root-count variation. These results neither close general C7 nor imply that extremal words occur near the heat limits; indeed the earlier cubic 31/161 bank is much longer than its positive limit.
