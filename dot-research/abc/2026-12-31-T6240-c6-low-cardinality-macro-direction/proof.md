# Low-cardinality macro coordinate and exponentially compressed direction-local four-contact blockers

## 1. Scope

This is a new alternative macro architecture for the rational ordinary five-dimensional DHJ tangent-Veronese blocker. It keeps the high-transversal designated facets, the exclusion of original-only simplex facets, and the reduction of every remaining simplex to a triangle of original vertices plus an auxiliary edge. It also proves:
* one physical macro coordinate has only \(\binom{H+k-1}{k-1}\) possible values for \(k^H\) labels;
* only \(O(k^4 2^H\binom{H+k-1}{k-1})\) distinct original four-contact planar-null generators are needed, instead of the full \(O(n^4)\) inventory on \(n=k^H\) macros;
* each such nonzero pure-moment generator can be exposed in a support with at least two distinct original contacted macros and positive transverse curvature only if its associated macro-line direction is parallel to the contact line direction.

The center and pair-guard inventories of the previous completion are still used. In particular the generator compression is for the **original-four-contact** portion of the generator list, not a bound on all auxiliary center-difference generators or all actual auxiliary vertices. This reduction does not itself remove the mixed triangle-edge residual and is not the full five-dimensional no-simplex theorem.

## 2. The deliberately nongeneric macro projection

Let \([k]^H\), \(k\ge6,H\ge2\), be the same density-Hales--Jewett word stock. Use generic increasing real letter parameters \(\theta_1,\ldots,\theta_k\), and generic independent \(v_1,\ldots,v_H\). The planar macro label is now
\[
    p_w=(X_w,Y_w),\qquad X_w=\sum_{j=1}^H\theta_{w_j},\qquad
                                 Y_w=\sum_{j=1}^H v_j\theta_{w_j}.
\]
All finite nonidentity conditions below can be simultaneously realized rationally, with genericity in the sense of avoiding nonzero polynomial zero sets. Because the \(\theta_i\)'s can be treated as independent variables, two \(X\) values agree precisely when the words have identical letter-count vectors. The count vectors have nonnegative integer coordinates summing to H, giving exactly \(\binom{H+k-1}{k-1}\) distinct \(X\) values. Distinct words with equal \(X\) have distinct \(Y\) by the generic \(v_j\)'s.

Consider a collinear triple of distinct macro labels \(p_a,p_b,p_c\). If one abscissa difference is zero and another is not, the collinearity determinant as a polynomial in \(v_j\)'s has a nonzero coefficient at any coordinate where the two equal-X words differ, so such accidental collinearity is excluded generically. If all X coordinates agree, the triple is inside a vertical equal-count fiber. Those are the intentional extra lines. Otherwise the collinearity identity in the generic \(v_j\)'s separately gives
\[
 (X_b-X_a)(\theta_{c_j}-\theta_{a_j})
       =(X_c-X_a)(\theta_{b_j}-\theta_{a_j})\quad\text{for every }j.
\]
Thus the triple's actual word-coordinate vectors are collinear. In each varying coordinate all three letters differ, and their difference ratio is the same across varying coordinates. The independent linear-factor identities in generic letters (as in T2315) force the same ordered triple of letters in each varying coordinate; all remaining coordinates are fixed. Hence this is a true standard combinatorial line, and every nonvertical line containing at least three macro labels contains exactly the k labels of that line. No other label can lie on it: choose two of its existing labels and any other, and the same argument forces the same varying coordinate set with fixed positions elsewhere. The nonvertical directions are
\[
                   e_S=(|S|,\sum_{j\in S}v_j),
                    \quad \varnothing\ne S\subseteq[H],
\]
at most \(2^H-1\) directions. Distinct such directions may also be made nonparallel by generic \(v_j\)'s (the normalized indicator vectors of different subsets differ), but the construction below only requires the upper count.

All these statements are finite nonzero polynomial exclusions: include count-sum distinctions for distinct count vectors, distinct macro coordinates, and every nonidentity collinearity/ratio condition used. Genuine vertical lines and standard combinatorial lines hold identically. Rational choices can be made in any permitted nonempty positive/increasing open parameter box. The designated line family is exactly the usual combinatorial lines, independently of the additional vertical fibers, so the DHJ hitting lower bound remains unchanged.

## 3. Generic count-based tangent levels rather than generic per-word levels

Choose positive rational letter parameters \(f_1,\ldots,f_k\), after fixing the above macro geometry, satisfying the following finite algebraic conditions. Set
\[
              u_w=\lambda\sum_{j=1}^H f_{w_j},
\]
where \(\lambda>0\) is a fixed scale small enough that \(0<u_w<1/4\) throughout a chosen open parameter box. Distinct count vectors have distinct u by avoiding the finitely many corresponding nonzero linear equalities. Therefore \(u_i=u_j\) if and only if \(X_i=X_j\). The tangent parameters need not be distinct across different words in the same vertical fiber.

On a genuine combinatorial line with varying set S and fixed-coordinate count vector \(\nu=(\nu_1,\ldots,\nu_k)\), the coordinate \(s\) is the varying letter \(\theta_i\) along \(p_0+s e_S\), and
\[
           u_i=\lambda\big(|S| f_i+\sum_j\nu_j f_j\big)
                          \qquad(1\le i\le k).
\]
The linear map \(f\mapsto (u_1,\ldots,u_k)\) is invertible for every such S and \(\nu\): after removing the nonzero scalar \(\lambda\), its matrix is \(|S|I+\mathbf1\nu^{\mathsf T}\), with determinant \(|S|^{k-1}(|S|+\sum_j\nu_j)=|S|^{k-1}H>0\). Thus *any* nonzero polynomial condition on the k line levels remains a nonzero polynomial in the common k letter parameters. This includes all generic rank and mixed-suffix determinant conditions on each line in T2315. We can avoid simultaneously all finite such bad sets despite the overlap of the lines. This observation is the reason for using generic f rather than an affine function of the macro abscissa, which would lose designated row rank.

More explicitly: for a row to have rank five, its five-column homogeneous features are \((1,s,s^2,u,su)\) and the relevant five-row determinant is nonzero generically by the Vandermonde coefficient argument in T2315. For five distinct macros at noncommon suffixes, the limit five-row determinant \([1,s_i,s_i^2,t_i+u_i,t_i^2+2t_i u_i]\) has a nonzero coefficient \(u_i u_j\) from two unequal suffixes and the other three distinct s's. For four macros with one repeat at distinct suffixes, the two corresponding \(u_{\rm repeated}u_j\) terms have opposite signs with a common nonzero Vandermonde, leaving a nonzero difference proportional to the distinct repeated suffix times. These are exactly the finitely many old polynomial exclusions; invertibility above permits them for this correlated global construction. Their conditions are chosen after M is fixed, before the small geometric scale below.

## 4. Use vertical suffix translation despite the extra macro lines

Choose the common suffix direction \(d=(0,1)\), and actual tangent-Veronese labels
\[
 A_{i,t}=V(p_i+\delta t d)+\delta u_i D_d V(p_i+\delta t d),
       \quad t=1,\ldots,M,\qquad M\ge6 .
\]
Use the full endpoint and pair midpoint/covariance guard centers of T2335, for every macro including vertical pairs. The guard center choice is preserved without a condition that d be nonparallel to all macro differences. Indeed each designated line is a nonvertical true combinatorial line, so its normal has nonzero pairing with d. Every designated score is the shifted-line square. Its exact strictness at originals off that single line and suffix, and at endpoint/midpoint/covariance guards, follows from the same small-\(\delta\) square computation: the covariance guards have strictly positive contribution for nonparallel target line normals by construction, and zero otherwise, with the ordinary square strictly positive. In particular vertical pair covariance guards have positive contributions at all designated nonvertical line normals. If a midpoint lies on the designated line, the nonzero designated integer shift \(t_0\ge1\) makes its ordinary score positive. For finitely many other centers and lines choose sufficiently small \(\delta>0\). The macro line row rank five from Section 3 gives genuine four-dimensional designated facets. All original labels are vertices (each lies at the unique geometric intersection of two incident distinct nonvertical designated line supports at its suffix, or use the parabolic row exposure). The original suffix labels remain distinct, even within vertical macro fibers, by taking \(\delta\) below all fixed nonzero macro separations divided by a suitable fixed M-dependent constant.

For any support with an original contact, the endpoint guards supply both neighboring suffix tests, hence transverse quadratic coefficient \(H(d,d)\ge0\). The zero case exposes an entire original suffix fiber and is nonsimplicial; it is not a remaining simplex. Otherwise normalize \(H(d,d)=1\). The T2335 midpoint/covariance estimate up to
\[
 q(p_i)=O_M(\delta^2),\qquad \partial_d q(p_i)=O_M(\delta),
 \quad e^{\mathsf T}He=O_M(\delta^2),\quad
 e^{\mathsf T}H n'=O_M(\delta^2)                          \tag{1}
\]
uses no independence of e and d. Here \(e=p_j-p_i\ne0\) for any two distinct contacted macros and \(n'\) is its fixed perpendicular guard direction. It follows from the same exact endpoint and midpoint/covariance nonnegativity: the first two bounds from the neighboring tangent suffix quadratic, the upper quadratic bound from the ordinary midpoint, the lower from averaging the covariance guards, and the cross bound from their two individual inequalities.

If the two contacted macros have equal X they form a vertical pair, \(e=c d\) with fixed \(c\ne0\). The normalization would give \(H(e,e)=c^2>0\), contradicting (1) for sufficiently small \(\delta\). Thus **no positive-transverse-curvature support contains two distinct macros of one vertical fiber**. This handles every intentional nongeneric extra line, not just the designated supports. Every distinct contacted macro pair consequently has e nonparallel to d. The rest of the T2335 proof now applies unchanged using this pair as a planar frame: all other distinct contacted macros must lie on that same actual old line, and all original contact suffixes differ by at most one. In particular any three distinct contacted macros belong to a genuine nonvertical combinatorial line. Its scaled score has bounded coefficients for fixed macro, M and levels, transverse coefficient 1 and mixed coefficient \(a=O(\delta)\).

The original five-contact exclusion now follows exactly as in T2315 with endpoint guards covering the old boundary cases. If all five contacts share a suffix they lie at five distinct macros on a genuine line, and their affine independence, guaranteed by the generic row condition, forces the entire k-vertex designated facet. Otherwise (i) five distinct macros and (ii) four macros with one repeated have the nonzero generic determinants ensured by Section 3; (iii) three macros including two repeat pairs is impossible already by comparing their threshold equations, as below. Thus no original-only simplex remains, even with the added vertical fibers and correlated tangent levels.

In fact an original contact set with at least four original labels and positive transverse curvature must have at least three macros. If it had just two, each would repeat at both adjacent suffixes, since each transverse contact polynomial is quadratic. Recenter those suffixes to zero and one. Their two repeated-zero difference equations are \(1+b+a s_i+2u_i=0\) and \(1+b+a s_j+2u_j=0\). Subtraction gives \(2(u_i-u_j)=-a(s_i-s_j)\). At these two distinct-X macros \(u_i-u_j\) is nonzero by Section 3; it is fixed before \(\delta\to0\), whereas \(a=O(\delta)\). Contradiction. This observation also proves precisely the third case of the five-original exclusion (two repeat pairs with the same adjacent suffixes). All finite choices can be handled by one sufficiently small rational \(\delta\).

## 5. Compression of the pure original-four-contact generators

A four-original simplex candidate therefore has at least three distinct macro contacts, all on one nonvertical full combinatorial line. As in T2335, we need only record a nonzero planar-null moment direction for each potentially affinely independent four-label pattern of such a line at relative suffix offsets \(r_i\in\{0,1\}\).

Write the macro points on that line as \(p_i=p_0+s_i e_S\), where \(s_i=\theta_{\ell_i}\), and the corresponding u's depend only on S, \(\nu\), and those letters, from Section 3. A homogeneous planar-null relation \(\lambda\) for the four planar means is a nonzero kernel vector of
\[
                      [\,1,\ s_i,\ r_i+u_i\,]^{\mathsf T}.
\]
It is independent of \(\delta\), of the intercept \(p_0\), and of the common suffix shift. Choose it by any fixed rational rule, even if the kernel has dimension larger than one; any nonzero relation produces a nonzero pure moment direction whenever the actual four lifted points are affinely independent. For a dependent pattern a zero choice of resulting moment vector is harmless because its four vertices could not form part of a simplex.

The exact remaining moment matrix is
\[
 W=Ae_Se_S^{\mathsf T}
    +\delta B(e_Sd^{\mathsf T}+de_S^{\mathsf T})
    +\delta^2 C dd^{\mathsf T},                           \tag{2}
\]
where
\[
 A=\sum_i\lambda_i s_i^2,\qquad
 B=\sum_i\lambda_i s_i(r_i+u_i),\qquad
 C=\sum_i\lambda_i(r_i^2+2r_i u_i).
\]
This follows by expanding the tangent lift; the macro intercept and common suffix shift cancel exactly using zero total and zero homogeneous mean sums. Translating the whole stock along any planar vector likewise leaves a pure moment affine relation unchanged. The coefficients in (2) depend only on S, the fixed-coordinate count vector \(\nu\), the four chosen letters and their suffix bits. For each fixed S there are at most \(\binom{H+k-1}{k-1}\) possible \(\nu\), and at most \((2k)^4\) ordered relative four-site patterns. Hence it suffices to include at most \((2k)^4(2^H-1)\binom{H+k-1}{k-1}\) nonzero original-pattern directions. For fixed k this is \(2^H\operatorname{poly}_k(H)\), which is exponentially smaller than the macro count \(k^H\), as well as much smaller than the prior full \(n^4\) inventory.

Retain all old center-difference generators and coordinate generators in addition to this compressed inventory and form the same auxiliary Minkowski completion \(G=C+\tau Z\), with \(\tau>0\) small enough to preserve all shifted-line strict support signs. The four-original generator used in T2335's barycentric argument is still present by the above classification, and that proof needs nothing more about the inventory. Thus the only possible remaining simplex facets still comprise a triangle of original points and an exposed auxiliary edge. The macro-line DHJ hitting bound and arbitrarily small auxiliary vertex fraction hold exactly as before by fixing the macro block, taking M suitably large, choosing levels/guards/\(\delta,\tau\) in that order; the number of generator directions and centers remains bounded independently of M.

## 6. Pure auxiliary edges are direction-local

This is a separate geometric property of the compressed original-pattern directions. Consider a positive transverse curvature support contacting at least two distinct original macros with line direction \(e'\), which must be nonvertical as above. Normalize \(H(d,d)=1\). In the pair guard estimates (1), \(H(e',e')=O(\delta^2)\) and \(H(e',d)=O(\delta^2)\), since e' may be chosen a fixed difference and d is a fixed linear combination of e' and its perpendicular. Equivalently the quadratic form tends to the rank-one form annihilating \(e'\) and taking value one on d. These bounds are uniform over the actual supports of the fixed finite stock as \(\delta\to0\).

Take any nonzero recorded pure moment generator (2) associated with its own nonvertical direction e. If e is not parallel to e', write \(e=a e'+b d\), \(b\ne0\), with coefficients fixed by the finite macro geometry. Then
\[
     H(e,e)=b^2+O(\delta^2),\qquad H(e,d)=b+O(\delta^2).
\]
Its score difference along the generator is
\[
   H:W=A(b^2+O(\delta^2))
            +2\delta B(b+O(\delta^2))+\delta^2 C .
\]
If A is nonzero, this has nonzero constant limit; if A is zero and B nonzero, division by \(\delta\) gives nonzero limit \(2Bb\); if both vanish, it equals \(\delta^2 C\ne0\) exactly. Choose \(\delta\) sufficiently small for these finitely many patterns and pairs of directions so all the applicable evaluations are nonzero. Thus no recorded pure generator can be an exposed edge direction perpendicular to an actual supporting normal with original contacts on a nonparallel line. A pure \(dd^{\mathsf T}\) generator is never annihilated under this normalization regardless of contact direction.

For parallel lines, in a fixed \(e,d\) frame the same pair guards give normalized scaled mixed coefficient \(a=O(\delta)\). Therefore any generator with zero \(ss\) entry but nonzero \(tt\) coefficient in (2) is also never annihilated for small \(\delta\): its scaled score is \(B a+C\), with fixed nonzero C. The only zero-\(ss\) remaining pure direction is a pure cross direction forcing \(a=0\). The generic count-parameter architecture and the actual contact classification are intended to reduce such directions further, but no additional impossibility is asserted here. In particular (2) with nonzero \(ss\) entry may still be exposed on its own direction, exactly the unresolved residual studied by the older one-line examples.

The scope is recorded **pure moment** directions and actual contact supports. It does not claim to localize arbitrary center-difference or coordinate generators, nor that all same-direction mixed triangles have larger auxiliary faces.

## 7. Replay

The independent exact replay constructs two explicit rational low-abscissa macro stocks and count-based tangent parameters, inventories every actual pair line, checks vertical equal-count fibers and nonvertical combinatorial lines, and checks both the relative four-point generator identities and their equality across translated same-S/same-count macro lines. It also verifies direction-localization on actual shifted-line quadratic supports and on rational families of the near-rank-one pair-guard Hessian controls. The latter are algebraic normal controls rather than a claim that every generated coefficient is an actual support. The general support quantifier follows from the independently established T2335 midpoint/covariance inequalities and the finite limits in Section 6.
