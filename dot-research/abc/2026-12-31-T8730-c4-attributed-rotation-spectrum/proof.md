# Attributed two-slope rotation parity rederivation and discrepancy width identity

**Literature scope, checked 31 December 2026.** The two-slope family is a classical Herman family. Glendinning, Ma and Montaldi, [arXiv:2505.13689](https://arxiv.org/abs/2505.13689), §9 and Theorems 2.2/2.5, discuss the break-point periodicity mechanism for rational pinching. More decisively, Karimov and Ibragimova, [arXiv:2612.47837v1](https://arxiv.org/abs/2612.47837), submitted 30 December 2026, prove in Theorem A the full parity/endpoint result for arbitrary reciprocal slopes and in Theorem B the full-measure completeness of the staircase. Their Proposition 3.1 already gives an affine endpoint recursion. The proof recorded here was developed independently before discovering the preprint during literature checking; it is an attributed special-case rederivation and computational control, not a novelty claim about the standalone dynamics. The half-cycle reflection equation and the explicit discrepancy moment product for plateau widths below are supplementary identities justified here; we do not assert bibliographic priority. Their relevance in this repository is the independently established physical C4 reduction and its ordered angular-perturbation law.

**Theorem (special-case rederivation).** Let \(T\) be the degree-one increasing continuous piecewise-linear circle lift with
\[
 T(z)=2z\ (0\le z\le1/3),\qquad
 T(z)=(1+z)/2\ (1/3\le z\le1),\qquad T(z+1)=T(z)+1 .
\]
For \(c\in[0,1]\), put \(f_c(x)=T(x)+c\) and let \(\rho(c)\in[0,1]\) be its rotation speed. This is the fixed auxiliary map induced by the ordered large-perturbation physical palette law, but the following is an independent theorem about this one-dimensional family.

The parameter law is continuous, nondecreasing and surjective. For every reduced interior rational \(0<p/q<1\):
- if q is **even**, the rotation \(p/q\) occurs at exactly one parameter, a rational number uniquely determined by
  \[
       f_c^{q/2}(0)=(p-1)/2+1/3 ;
       \tag{1}
  \]
  at this parameter \(f_c^q(x)=x+p\) for every real x;
- if q is **odd**, the level set \(\rho(c)=p/q\) is a closed interval of strictly positive length. Its endpoints are exactly the two distinct rational solutions, in sorted order, of
  \[
       f_c^q(0)=p,\qquad f_c^q(1/3)=p+1/3 .
       \tag{2}
  \]

Every irrational rotation value occurs at exactly one parameter. Thus all interior rotation plateaus of positive width are precisely the rationals with odd reduced denominator, and no irrational level set is an interval. Moreover all rational level-set endpoints in (1),(2) are exactly computable using a number of rational arithmetic operations polynomial in q, with bit sizes polynomial in q. This determines which rational Arnold tongues are open or closed without a numerical stability threshold. The proof here does not itself derive the metric completeness result, which is supplied by the cited Theorem B.

By \(T+\lambda=f_c+m\) for \(\lambda=m+c\), the same parity law applies to the fractional part of its rotation speed. Via the exact physical coefficient law \(r_\lambda/(r_\lambda-1)\) for the ordered perturbation range \(1/2<\delta<1\), these plateaus and unique rational resonances give a precise parameter structure for that *asymptotic worst physical coefficient*. The dynamical theorem itself does not prove finite-n palette attainment.

## 1. Basic rotation facts and strict monotonicity at irrational values

An increasing continuous degree-one lift f has well-defined rotation speed independent of start. Indeed for a fixed iterate h the displacement \(f^h(x)-x\) has oscillation at most one, by comparing two positions in a unit interval using monotonicity and periodicity. Repeated application of the h-step bounds traps the long-term mean speed between their minimum and maximum divided by h; as h increases the interval shrinks to zero. In particular
\[
       |f^h(x)-x-h\rho|\le1,\quad
       \min_x(f^h(x)-x)\le h\rho\le\max_x(f^h(x)-x).
       \tag{3}
\]
For the family \(f_c\), pointwise order as c increases implies monotone rotation speed. Continuity follows by the fixed-h bound (3), since finitely many iterates are uniformly continuous in c; more explicitly T is 2-Lipschitz, so a perturbation of c by epsilon changes its h-th iterate by at most \((2^h-1)\epsilon\). Use large h then small epsilon. As \(f_0(0)=0\) and \(f_1^h(0)=h\), the endpoints have speeds 0 and 1 and continuity gives surjectivity.

For any continuous degree-one increasing f and positive integer q, \(\rho=p/q\) iff there exists x with \(f^q(x)=x+p\). The forward implication follows from (3) or the simple alternative that a continuous periodic \(f^q(x)-x-p\) without roots would have uniform strict sign and force a different speed by iteration. The reverse is immediate by periodic repetition. Likewise an attained displacement \(\ge p\) gives \(\rho\ge p/q\), and a uniform strict lower displacement \(>p\) gives \(\rho>p/q\). The complementary upper facts follow similarly.

If \(c'<c\), then \(f_c^h(x)\ge f_{c'}^h(x)+(c-c')\) for \(h\ge1\), by strict parameter ordering and monotonicity. Suppose \(\rho(c')=\alpha\) is irrational. Choose q and integer \(p=\lceil q\alpha\rceil\) with \(0<p-q\alpha<c-c'\). Such q exist by the elementary density of irrational multiples near the next integer: the pigeonhole principle first gives a nonzero multiple within any desired distance of an integer; if its fractional part is small positive rather than near one, positive multiples of that small fractional part reach just below one. The error is never exactly zero because alpha is irrational. By (3) there is x with \(f_{c'}^q(x)-x\ge q\alpha\); consequently \(f_c^q(x)-x>p\), and \(\rho(c)\ge p/q>\alpha\). This proves uniqueness of every irrational rotation value (and does not require differentiability of the rotation function or a conjugacy to rotation).

## 2. An exact reversible reflection and even denominators

The two-slope map satisfies the identity
\[
                    T^{-1}(x)=-T(-x).
 \tag{4}
\]
For \(0\le x\le2/3\) both sides are \(x/2\); for \(2/3\le x\le1\) both are \(2x-1\), and it extends by periodicity. Define the decreasing reflection \(S_c(x)=c-x\) as a real lift. Then (4) gives
\[
 S_c f_c S_c(x)=-T(c-x)=f_c^{-1}(x).
\]
Moreover \(S_c(0)=f_c(0)\), while \(S_c(1/3)=f_c(1/3)-1\). These are exact real-lift identities.

Let \(q=2a\), \(p=2k+1\) (p odd because the fraction is reduced). The function \(c\mapsto f_c^a(0)\) is continuous strictly increasing from 0 to a on \([0,1]\). Since \(0\le k\le a-1\), it has a unique parameter \(c_*\) satisfying (1). At this parameter apply the reversible identity to \(f_{c_*}^a(0)=k+1/3\). Writing f and S at this fixed parameter,
\[
 f^{1-a}(0)= f^{-a}S(0)
            =S f^a(0)=c_*-k-1/3
            =f^{a+1}(0)-(2k+1).
\]
The last equality uses \(S(1/3)=f(1/3)-1\) and the degree-one relation. Applying \(f^{a-1}\) on both sides gives \(f^{2a}(0)=2k+1=p\). Thus \(\rho(c_*)=p/q\), and the orbit of normalized 0 has exactly q distinct points, since gcd(p,q)=1. It contains the other breakpoint 1/3 at its half-cycle.

The only breakpoints of f modulo one are 0 and 1/3, with right/left slope jump ratios 4 and 1/4, respectively. Every possible breakpoint of \(f^q\) is a preimage of one of these during the first q iterates. Because both belong to the same length-q orbit, all these preimages belong to that orbit. For an increasing piecewise-linear map the right/left derivative ratio of a composition at a point is the product of such ratios encountered along its orbit: approach from the left or right is preserved by every composing map. Every point on the q-cycle visits each of the two original breakpoints exactly once, so in \(f^q\) the ratios multiply to 1. Away from that orbit there were no possible breaks. Hence every slope jump of \(f^q\) cancels exactly. Its slope is constant, equal to one by the degree-one relation, and \(f^q(0)=p\) implies \(f^q(x)=x+p\) identically.

For any \(c>c_*\), parameter ordering gives \(f_c^q(x)>x+p\) uniformly; for \(c<c_*\) the uniform inequality is reversed. The strict rotation comparisons of section 1 prove that \(c_*\) is the sole parameter with rotation \(p/q\). This excludes a positive-width plateau without requiring numerical derivative tests.

## 3. Odd denominators have positive-width plateaus, and their endpoints

By continuity and surjectivity, any reduced \(0<p/q<1\) occurs for some interior parameter. Its level set is a closed interval by monotonicity. At a parameter in that interval put
\[
                   D_c(x)=f_c^q(x)-x-p .
\]
The rational rotation criterion gives \(\min D_c\le0\le\max D_c\). If q is odd, the derivative of \(f_c^q\) on any open affine branch is a product of q factors 2 or 1/2, hence \(2^{2a-q}\) for some integer a. This can never be 1. There is at least one such branch (only finitely many preimages of breaks), so \(D_c\) cannot be identically zero; in fact it has no flat branch.

Thus at least one of \(\min D_c<0\) or \(\max D_c>0\) holds. If the minimum is strictly negative, increase c slightly. Uniform continuity of the q-th iterate preserves that negative minimum, while strict parameter monotonicity makes the maximum positive. If the maximum is strictly positive, decreasing c slightly analogously makes the minimum negative while preserving the positive maximum. The parameter is interior, so these are nonzero moves. In either case the intermediate value theorem gives a root of \(D_c\) throughout a nonempty one-sided interval of c, hence rotation \(p/q\) on that interval. This proves positive plateau width.

Let the plateau endpoints be \(c_-<c_+\). At the left endpoint \(\max D_{c_-}=0\), since for lower c the rotation is smaller, forcing \(D_c<0\) everywhere; continuous dependence rules out a strictly negative maximum at the endpoint. At the right endpoint \(\min D_{c_+}=0\). Because q is odd and no affine branch of D is flat, a zero extremum occurs at a breakpoint of the q-th iterate. Any such breakpoint is a preimage of 0 or 1/3 under some iterate j with \(0\le j<q\). Applying \(f_c^j\) to the periodic equality at that preimage yields the same periodic equality at the original breakpoint (using the degree-one relation). Thus each plateau endpoint satisfies one of the scalar equations in (2).

Both scalar equations have unique solutions in \([0,1]\): the iterates of either fixed starting point strictly increase continuously with c, and the target lies strictly between its value at 0 and at 1 because \(0<p<q\). The endpoints are two distinct values, so they must be precisely these two solutions, sorted. Conversely either solution lies in the level set by the rational rotation criterion. This proves the full endpoint classification and positivity. Together with section 1 and the even proof it also shows that interiors of the odd-rational plateaus are dense among parameter intervals on which the rotation function varies: choose an odd-denominator rational strictly between two different rotation values.

## 4. Exactly computing all rational level-set endpoints

For a fixed starting point \(z\in\{0,1/3\}\), the function \(c\mapsto f_c^h(z)\) on \([0,1]\) is continuous piecewise affine with rational coefficients. It is strictly increasing for \(h\ge1\). Its range has length exactly h, since \(f_1^h(z)=f_0^h(z)+h\) by periodicity. At the next iterate a new affine breakpoint can occur only when \(f_c^h(z)\) crosses an integer or an integer plus \(1/3\). Each such crossing occurs at most once by monotonicity, and there are \(O(h)\) possible values in its range. Thus over h iterations the cumulative number of affine pieces is \(O(h^2)\), not exponential. This count is independent of how close some crossings may be.

Construct the pieces exactly by induction, starting with \(v_0(c)=z\) on \([0,1]\). On each stored affine segment \(v_h(c)=A c+B\), subdivide at its crossings of the finitely many integer and shifted-integer break values in the segment; each crossing is computed as a rational linear equation. On each resulting subsegment apply the appropriate affine piece of T and add c. Adjacent pieces agree at endpoints because T is continuous. A direct implementation needs only polynomially many rational arithmetic operations (even the naive per-stage scan over all pieces is \(O(h^3)\) such operations). After h steps, locate the segment containing the desired scalar target value and solve its affine equation; if the target is a stored endpoint either adjacent formula gives the same solution.

The bit sizes are polynomial as well. Each slope recurrence is \(A\mapsto a A+1\), \(a\in\{2,1/2\}\), from zero, so \(A>0\) after one step, denominators divide \(2^{h-1}\), and \(A\le2^h-1\). Intercepts are obtained from the rational start and recurrences multiplying by 2 or 1/2 and adding an integer or half-integer (from the periodic affine branches of T). Their denominators divide \(3\cdot 2^h\); their magnitudes have at most \(O(h+\log(h+1))\) bits, since the actual range over the parameter interval is bounded by \(h+1\) and the slopes grow at most exponentially. The rational crossing and root denominators are therefore bounded, for instance, by \(3\cdot4^{h+1}\), so their bit lengths are \(O(h)\). These bounds are on exact arithmetic, not a numerical convergence claim.

Apply this algorithm with \(h=q/2,z=0\) for (1), or \(h=q\) and both starting points for (2). It proves rationality of all level-set endpoints and permits deterministic exact calculation at any requested rational p/q. Because endpoints of odd-denominator plateaus are different rationals, their positive width is also at least an exponentially small denominator-product bound; the theorem's positivity is structural, not an empirical gap from finite sampling.

## 5. Physical interpretation and remaining research question

The auxiliary map in the independently proved physical ordered-perturbation law has \(R_\lambda=T+\lambda\), where \(\lambda=1/(2\delta-1)>1\). Write \(\lambda=m+c\) with integer m and \(0\le c<1\); its rotation speed is \(m+\rho(c)\) by the degree-one relation. The exact worst asymptotic physical palette coefficient there is
\[
                 \frac{m+\rho(c)}{m+\rho(c)-1}.
\]
Consequently odd-denominator rational fractional rotation values give genuine open intervals of the perturbation scale with constant exact asymptotic coefficient, while even denominators and irrational values are attained at one parameter in each such integer strip. The parameter change \(\delta=(1+1/\lambda)/2\) is strictly monotone within that strip and therefore preserves the open-interval versus singleton distinction.

The recent cited Theorem B proves that the rational plateau interiors occupy full Lebesgue measure in each parameter period. Therefore, transferring that external result through the physical coefficient law, Lebesgue-almost every fixed ordered displacement parameter \(1/2<\delta<1\) is inside an open physical worst-coefficient plateau. This is because the fractional-linear parameter changes on the countably many integer \(\lambda\)-strips are smooth with nonzero derivative locally. The remaining Hausdorff dimension and discrepancy-statistical questions are distinct, and are not answered by parity or by finite cutoff sums.

## 6. Closed form for the first positive rotation levels and logarithmic boundary singularity

For every \(a\ge1\), the singleton parameter for rotation \(1/(2a)\), and the two endpoints for rotation \(1/(2a+1)\), simplify to
\[
 \begin{aligned}
 c_{1/(2a)}&=\frac1{3(2^a-1)},\\
 c_{-,1/(2a+1)}&=\frac2{3(3\cdot2^a-2)},\qquad
 c_{+,1/(2a+1)}=\frac1{4\cdot2^a-3}.
 \end{aligned}                                           \tag{5}
\]
Indeed, at the even parameter the first a expanding iterates from zero satisfy \(x_a=(2^a-1)c=1/3\), with every earlier \(x_j<1/3\), so (1) identifies the parameter.

At the proposed \(c_+\), the orbit from 0 first makes \(a+1\) expanding steps, reaching \(x_{a+1}=(2^{a+1}-1)c\). The preceding \(x_a<1/3\), and \(1/3<x_{a+1}<1\) follow directly by substituting (5). The next a steps are contracting while increasing toward the affine fixed point \(1+2c>1\), and the a-th gives \(1+2c+2^{-a}(x_{a+1}-1-2c)=1\) exactly upon substituting (5). Thus all prior iterates in that segment stay below one and above \(1/3\), and this is the unique solution \(f_c^{2a+1}(0)=1\).

At the proposed \(c_-\), starting from \(1/3\) the first \(a+1\) contracting steps yield
\[
 x_{a+1}=1+2c-2^{-(a+1)}(2/3+2c).
\]
The preceding \(x_a<1<x_{a+1}\) follow from \((2^a-1)c<1/3<(2^{a+1}-1)c\). After this wrap put \(y=x_{a+1}-1>0\). The next a expanding steps in phase give \(2^a y+(2^a-1)c=1/3\), by substituting (5). As these phases increase, each previous one is strictly below \(1/3\); hence the specified branches are all the actual branches. The resulting lift is \(f_c^{2a+1}(1/3)=1+1/3\). By (2) this is the other endpoint. The two formulas give \(c_-<c_+\).

Thus the first rational plateau of every odd denominator has the exact width
\[
    c_+-c_-=
      \frac{2^a}{3(4\cdot2^a-3)(3\cdot2^a-2)}
      \sim \frac{2^{-a}}{36}.
\]
In particular the small-positive-parameter response is not a regular finite derivative:
\[
                      \lim_{c\downarrow0}\rho(c)\log_2(1/c)=1/2 .
                      \tag{6}
\]
To prove it without any generic smoothness claim, bracket c between consecutive explicit even singleton parameters \(c_{1/(2(a+1))}\le c\le c_{1/(2a)}\). Monotonicity brackets the rotation between \(1/(2(a+1))\) and \(1/(2a)\), and the logarithm is \(a+O(1)\) by (5). The squeeze yields (6). This exact logarithmic singularity transfers to the boundaries of the integer strips of the physical perturbation rotation parameter via its smooth fractional-linear transformation.

## 7. Exact width of every odd-denominator plateau via half-circle discrepancy

There is an unexpectedly explicit extension beyond the endpoint algorithm. For a reduced \(p/q\) with \(q=2a+1\) odd, set
\[
 \sigma_j=\begin{cases}2,&jp\bmod q\le a,\\1/2,&jp\bmod q>a,\end{cases}
 \qquad P_0=1,\quad P_j=\prod_{h=0}^{j-1}\sigma_h ,
\]
where j ranges over one period of q labels; extend \(P_{j+q}=2P_j\). Put
\[
                U=\sum_{j=1}^q P_j,\qquad
                V=\sum_{j=1}^q P_j^{-1}.
\]
Then the exact plateau width in parameter c is
\[
 \boxed{\displaystyle c_+-c_-=\frac1{3UV}.}              \tag{7}
\]
Thus all tongue widths are determined by the exponential moments of the signed half-circle discrepancy of the rational rotation p/q. If \(D_j=\log_2P_j\), this gives
\[
 \frac{2^{-\operatorname{osc}(D_1,\ldots,D_q)}}{3q^2}
 \ \le\ c_+-c_-\ \le\ \frac1{3q^2},
\]
the upper from Cauchy–Schwarz and the lower from bounding each of the q² products \(P_i/P_j\). Formula (7) is exact, not just comparable to a moment product.

**Step 1: the position of the other breakpoint.** Consider the endpoint parameter whose cycle contains 0 and normalized sorted orbit points \(x_0=0<x_1<\cdots<x_{q-1}<1\). Its lift sends the periodically extended rank t to rank \(t+p\): orientation preservation gives a constant cyclic rank shift, and winding p in q steps fixes the full lifted shift p. Breakpoint \(b=1/3\) cannot belong to this cycle; otherwise the two slope jumps would cancel in \(f^q\) exactly as in the even proof, impossible for odd q. The reflection \(S_c\) maps rank t to rank \(p-t\pmod q\), since it reverses order and maps \(x_0\) to rank p. If b lies in gap between ranks r and r+1, then \(S_c(b)=f_c(b)\pmod1\) implies that the same gap image has ranks \(p-r-1\) and \(p+r\) as its starting rank. Thus \(2r\equiv-1\pmod q\), so \(r=a\). In particular \(x_a<b<x_{a+1}\). The right derivative of \(f^q\) at any periodic orbit point is 2, because its orbit encounters \(a+1\) expanding ranks (including 0 approached from the right) and a contracting ranks. Its left derivative is \(1/2\), since the approach to 0 then uses the contracting rather than expanding side. Consequently \(D=f^q-x-p\) has a strict local minimum zero at the periodic points, not a maximum; this is necessarily the right plateau endpoint \(c_+\) (where the minimum is zero). At the other endpoint \(c_-\) the cycle contains b.

**Step 2: exact central gap length.** The q gaps of the periodic orbit are mapped by the rank shift p. In each gap there is exactly one possible interior breakpoint of \(f^q\): the preimage, under the unique iterate that maps that gap to gap a, of b inside gap a. Preimages of 0 are on the gap boundaries. Thus the two branches of \(f^q\) in each gap have slopes 2 and 1/2 in that order (the breakpoint b contributes a factor 1/4). The endpoints of each gap are fixed by \(f^q-p\). If its length is g, the left part on which slope is 2 must have length \(g/3\), because \(2\ell+(g-\ell)/2=g\). In gap a the interior breakpoint is b itself, so \(b-x_a=g_a/3\).

The single-step map f sends gap rank t to gap \(t+p\), with length multiplier 2 for \(t<a\), 1/2 for \(t>a\), and 1 for \(t=a\). The last is because its expanding third and contracting two-thirds have unchanged total length. Let J be the unique index \(1\le J<q\) with \(Jp\bmod q=a\). Along the rank orbit from gap 0, the multipliers are exactly \(\sigma_j\) except step J is 1 in place of 2. Thus the gap lengths relative to \(g_0\) are \(Q_j=P_j\) for \(0\le j\le J\) and \(Q_j=P_j/2\) for \(J<j<q\). In particular
\[
             g_a=P_J/\sum_{j=0}^{q-1}Q_j.               \tag{8}
\]

There is a short exact modular identity for the moment sums. Write \(S_J=\sum_{j=1}^{J}1/P_j\), \(W_J=\sum_{j=1}^{J}P_j\). For \(1\le j\le q\) one has \(P_{q-j+1}=P_j\): the signs at time h and \(q-h\) are reciprocal for \(h\ne0\), while the initial factor is 2. Also adding rank a reverses every branch label except rank zero (both ranks 0 and a are expanding). Therefore \(\sigma_{J+h}=1/\sigma_h\) modulo q when \(h\ne0\), with ratio 4 to that reciprocal at \(h=0\). It follows that
\[
                       P_{J+j}=4P_J/P_j,\quad1\le j\le q .
\]
Reduce indices greater than q by dividing by two, and use the preceding palindrome to identify the reciprocal tail sum of length J. Summing gives
\[
 U=2P_J(2V-S_J),\qquad W_J=2P_J S_J .
 \tag{9}
\]
Since \(P_0=1,P_q=2\), the Q sum in (8) is \((U+W_J)/2=2P_J V\). Consequently \(g_a=1/(2V)\), and
\[
                            b-x_a=1/(6V).               \tag{10}
\]

**Step 3: the displacement at the other endpoint under the same affine itinerary.** At \(c_-\), take the normalized cycle containing b, and first measure its cyclic ranks starting at b. The reflection maps rank t to \(p-t\) again, because it maps b to its successor modulo one. Breakpoint 0 is not in this orbit (odd denominator prevents the break cancellation). Its gap must be rank a by the same \(2r\equiv-1\) argument, using \(S_c(0)=f_c(0)\). In the real normalization starting at b, lift 1 lies between ranks a and a+1. Thus when reindexing the sorted *physical* orbit from its smallest angle in \([0,1)\), breakpoint b has exactly rank a. At \(c_-\) ranks \(t<a\) are expanding, rank a is b (where the two formulas agree, so choose the expanding expression), and all \(t>a\) are contracting. Therefore both endpoints' sorted physical cycles obey the **same** affine branch recurrence for the orbit starting at the smallest position; we do not need to assume an itinerary between the parameters.

Write \(z_j=x_{jp\bmod q}+\lfloor jp/q\rfloor\) for this lifted orbit at either endpoint (with endpoint-dependent sorted angles). Then \(z_{j+1}=\sigma_j z_j+c+\gamma_j\) with the same affine intercept \(\gamma_j\) at both, since the integer lift and selected branch are identical. Iterating gives
\[
 z_j=P_j z_0+A_j c+B_j,\qquad
 A_j=P_j\sum_{h=1}^j 1/P_h .
\]
At q, \(z_q=z_0+p\) and \(P_q=2\), hence \(z_0=p-B_q-A_q c\), \(A_q=2V\). Substituting in the formula for j=J shows that the rank-a position decreases by \(P_J(2V-S_J)\) per unit increase of c along this common affine formula. By (9) this magnitude is \(U/2\). At the right endpoint the rank-a position is \(x_a\) from (10); at the left it is exactly b. Their difference is consequently both \(1/(6V)\) and \((U/2)(c_+-c_-)\). This proves (7).

The exact modular formula uses only q steps and integers/powers of two of polynomial bit size; it is independently checkable against the two parameter endpoints. It connects the plateau distribution to the discrepancy of the half-interval under rational rotation without needing a conjecture about its metric distribution.

## 8. Attributed full-measure consequence and an arithmetic identity

Apply Theorem B of Karimov and Ibragimova, arXiv:2612.47837v1, to slopes 2 and 1/2. In one parameter period the integer plateau has length \(1/3\). Using the independently deduced moment-product expression (7) for all other odd-denominator plateaus yields the exact convergent arithmetic identity
\[
 \sum_{\substack{q\ge3\ {\rm odd}}}
 \sum_{\substack{1\le p<q\\(p,q)=1}}
 \frac1{\left(\sum_{j=1}^{q}2^{D_j(p,q)}\right)
          \left(\sum_{j=1}^{q}2^{-D_j(p,q)}\right)}
 = 2,                                                   \tag{8}
\]
where \(D_j(p,q)\) is the signed half-circle discrepancy defined above. This is a consequence of the cited measure theorem together with the explicit width identity, not an independent proof of completeness. The exact finite-denominator controls below agree with the preprint's cumulative measure values at overlapping cutoffs (our runs were completed independently). In particular slow convergence of the cutoff sums is not evidence of positive irrational parameter measure.

For the physical ordered near-uniform palette coefficient, equation (8) accounts for the total measure of its plateaus in translation parameter c within each integer \(\lambda\)-strip (the corresponding widths in angular amplitude \(\delta\) are obtained by the known fractional-linear change of variables). No novelty claim is made for the underlying two-slope family's classical or recently established standalone dynamics.
