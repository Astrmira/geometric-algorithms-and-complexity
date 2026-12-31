# Ordered perturbations past half a spacing: an exact continuous circle-map law and the quadratic transition

**Theorem.** For \(n\ge4\), consider distinct points on a circle, in cyclic order, with angular lifts \((i+\xi_i)/n\) turns after a common rotation, where \(|\xi_i|\le\delta\). This theorem for \(\delta>1/2\) explicitly assumes that this indexing is the physical cyclic order, so \(1+\xi_{i+1}-\xi_i>0\) including the wrap. Write \(F,E,\nu\) for the physical fractional strict SPD pair palette, integer palette, and disjoint-pair-window packing. For fixed \(1/2<\delta<1\), define
\[
 w=2-2\delta\in(0,1),\quad \beta=1-w,\quad
 H_w(a+u)=a+
 \begin{cases}
   2u+w,&0\le u\le\beta/3,\\
   (u+1+w)/2,&\beta/3\le u\le\beta,\\
   u+w,&\beta\le u<1,
 \end{cases}
 \quad a\in\mathbb Z.
 \tag{1}
\]
Let \(v_w\) be its degree-one lift rotation speed (turns per application, with its own unit period). Then every such stock satisfies \(F\le n/v_w\), \(E\le\lceil n/v_w\rceil\), \(\nu\le\lfloor n/v_w\rfloor\). Moreover the exact worst asymptotic coefficients over all sufficiently large n are
\[
 \lim_{n\to\infty}\sup_P\frac{F(P)}n
 =\lim_{n\to\infty}\sup_P\frac{E(P)}n
 =\lim_{n\to\infty}\sup_P\frac{\nu(P)}n
 =\frac1{v_w} .
 \tag{2}
\]
Thus the continuous piecewise-linear homeomorphism in (1) defines the exact coefficient, not merely a necessary relaxation. Unlike the staircase theorem for \(\delta\le1/2\), the attainment proof here permits arbitrary approximation with increasingly refined fixed templates; no bounded additive error uniform in n, nor exact realization at every resonance, is claimed.

There is also a reduction to one fixed two-slope degree-one circle map. Define
\[
 T(z)=
 \begin{cases}2z,&0\le z\le1/3,\\(1+z)/2,&1/3\le z\le1,\end{cases}
 \qquad T(z+1)=T(z)+1,\qquad \lambda=1/\beta .
\]
If \(r_\lambda\) is the rotation speed of \(T+\lambda\), then
\[
            v_w=1-1/r_\lambda,\qquad
            \frac1{v_w}=\frac{r_\lambda}{r_\lambda-1}.
 \tag{3}
\]
Both quantities are positive with \(r_\lambda>1\). This law includes exact nontrivial plateau intervals and a single-parameter resonance described below. It does not declare all rational plateaus classified.

At the next threshold \(\delta=1\), there are ordered real stocks meeting the same perturbation bound for which \(F,E,\nu=\Theta(n^2)\); thus that bound can already permit quadratic palettes. Every fixed \(\delta<1\) has only linear worst-case growth by (1)–(2) or the preceding small-perturbation theorem. The quadratic threshold needs no coincident positions.

## 1. Ordered local triples and the continuous relaxation

Scale angular coordinates to period n, so the points are \(x_i=i+\xi_i\) and true Voronoi boundaries \(b_i=i-1/2+(\xi_{i-1}+\xi_i)/2\). A real allowed (nonadjacent) pair has lower and upper endpoints
\[
 \ell=s-1+(X+Y)/2,\quad r=s+1+(Y+Z)/2,\quad s=i+j\in\mathbb Z,
\]
with \(X=\xi_{i-1}+\xi_{j-1}\), \(Y=\xi_i+\xi_j\), \(Z=\xi_{i+1}+\xi_{j+1}\). In addition to \(|X|,|Y|,|Z|\le2\delta\), the physical order gives \(Y-X>-2,\ Z-Y>-2\). Relax these inequalities to non-strict. Equivalently write \(a=X/2,b=Y/2,c=Z/2\) with
\[
 (a,b,c)\in D_\delta=[-\delta,\delta]^3\cap
                    \{b-a\ge-1,\ c-b\ge-1\}.
\]
Then \(\ell=s-1+a+b,\ r=s+1+b+c\). A same-type pair of actual short cells with local displacements \((a,b,c)\) realizes exactly these endpoints if the local order inequalities are strict. This observation is crucial for the attainment construction later; the relaxation did not arbitrarily enlarge the two pair endpoint variables independently.

Let \(f(x)\) be the true greedy lift, the minimum upper endpoint over all physical allowed intervals with lower endpoint at least x (period n). The relaxed minimum, allowing any triple in \(D_\delta\) and any integer s, is a lower bound on f.

For fixed middle b and s, the largest feasible a is \(\min(\delta,b+1)\) and the smallest c is \(\max(-\delta,b-1)\). Thus the constraint on the lower endpoint can be decided using this largest a and the upper minimized using this smallest c. Both lower maximum and upper minimum are nondecreasing in b, so the optimal b is the smallest feasible middle value. Write \(u=x-s\). The lower maximum relative to s is \(2b\) if \(b\le-w/2\), and \(b-w/2\) otherwise. The upper minimum relative to s is \(b+w/2\) if \(b\le w/2\), and \(2b\) otherwise. It follows that the fixed-s minimized upper equals
\[
 \begin{cases}
 s+w-1,&u\le-2\delta=w-2,\\
 (x+s+w)/2,&w-2\le u\le-w,\\
 x+w,&-w\le u\le0,\\
 2x-s+w,&0\le u\le\beta,\\
 +\infty,&u>\beta .
 \end{cases}                                           \tag{4}
\]
All boundary values agree at the shared breakpoints. This formula explicitly retains the ordering constraints; dropping them would produce only the earlier minimum-width bound and would generally miss the correct coefficient.

Now write \(x=m+u_0,\ 0\le u_0<1\). Integer labels \(s<m\) have \(x-s>\beta\) and are infeasible. For \(s\ge m+1\), the finite pieces of (4) are nondecreasing as functions of s, so the best such label is \(s=m+1\). The remaining competitor \(s=m\) is feasible exactly when \(u_0\le\beta\). For that range the two possibilities are \(m+2u_0+w\) and \(m+(u_0+1+w)/2\), whose crossing is at \(u_0=\beta/3\). For \(u_0\ge\beta\), the minimum is \(x+w\). This gives (1), including its equality cases. In particular
\[
                              f(x)\ge H_w(x).
 \tag{5}
\]
The relaxed minimum is attained by a triple in the compact \(D_\delta\), with an integer label \(s\in\{\lfloor x\rfloor,\lfloor x\rfloor+1\}\).

The map \(H_w\) is continuous and strictly increasing, with slopes 2, 1/2, 1 and degree-one relation \(H_w(x+1)=H_w(x)+1\), including continuity at integer joins. Its increment lies strictly between zero and one and is at least w; it is globally Lipschitz with constant 2.

## 2. Rotation speeds and the universal palette upper

For clarity, the usual degree-one monotone lift speed facts need no external dependence. For such a lift J, the functions \(J^h(x)-x\) have oscillation at most 1, by comparing x,y in one unit interval via monotonicity and integer periodicity. Let \(a_h,b_h\) be their infimum and supremum. Iteration of the h-step inequalities gives
\[
 a_h/h\le \liminf_m(J^m(x)-x)/m
 \le \limsup_m(J^m(x)-x)/m\le b_h/h .
\]
The leftover number of steps modulo h changes the numerator only by a bounded amount (for fixed h). Since \(b_h-a_h\le1\), the limit \(r(J)\) exists, independent of x, and
\[
               |J^h(x)-x-h r(J)|\le1.                  \tag{6}
\]
These facts apply to \(H_w\), \(H_w+\eta\), and \(T+\lambda\).

The physical greedy lift f has period n and its speed \(v_f\) exists by the finite-cycle argument in the exact rotation-map theorem; in the scaled units used here \(F=n/v_f\), \(E=\lceil F\rceil\), \(\nu=\lfloor F\rfloor\). From (5) and monotonicity \(f^h(x)\ge H_w^h(x)\), so \(v_f\ge v_w=r(H_w)\), proving the upper bounds.

We will need continuity only from above by a uniform additive perturbation of \(H_w\). For \(\eta\ge0\), set \(J=H_w+\eta\). Because \(H_w\) is 2-Lipschitz, a fixed finite number h of iterates of J converges uniformly to those of \(H_w\) as \(\eta\downarrow0\), with error at most \((2^h-1)\eta\). Equation (6) for both maps gives
\[
    |r(J)-v_w|\le 2/h+(2^h-1)\eta/h .
\]
First choose h large and then \(\eta\) small. Thus \(r(H_w+\eta)\to v_w\).

## 3. The relaxation can be approached by genuine physical stocks

Fix any small tolerance \(\epsilon>0\) (less than both 1/4 and \(1-\delta\), for convenience). The compact pattern domain \(D_\delta\) admits a finite set of *strictly ordered* triples \(\mathcal T=\{(a_j,b_j,c_j)\}_{j=0}^{K-1}\) such that each point of \(D_\delta\) lies within sup norm \(\epsilon/4\) of one of them. Indeed first multiply every coordinate by \(1-\kappa\) for sufficiently small positive \(\kappa\). This preserves the amplitude bound, gives each of the two adjacent gaps at least \(\kappa\), and changes the coordinates by at most \(\kappa\delta\). A finite net of this scaled compact set has the claimed property. In particular, relaxed minimizing triples at which adjacent gaps would collapse are only approximated, never used as coincident physical points. The triples depend on δ and ε but not on n.

Use the explicit separated distinct two-sum basis \(S\subset\mathbb Z_{N_0}\) from the staircase/large-winding theorem, recalled briefly: for integer \(d\ge2\), block length \(L=8d+1\), high digit count \(M=6d+1\), \(m=17M\), \(N_0=Lm\); choose one point in each block \(17u+r\) with offset \(d+u\) for residues \(r\) outside \(\{0,1,3,8,9,11\}\), offset d in the first listed triple and 7d in the second. Each reflected listed triple cannot lie inside their union; thus each listed triple sums with the remaining residue types to all of \(\mathbb Z_{17}\). For any target low digit modulo L, lifting it into \([4d,12d]\) chooses the appropriate constant type and A-offset; the high digit modulo M is then determined, accounting for both carries. This yields a distinct two-sum representation for every residue of \(N_0\), with circular gap at least \(2d+1\) between picked indices. These facts were proved in full for the basis in the preceding two theorems.

Choose d sufficiently large (e.g. \(d\ge 2K+2\)). Define \(S_j=S+4j\pmod{N_0}\), for \(0\le j<K\). The union of these K translates has minimum cyclic index gap at least four: the offsets in each group differ by four, and the gap to the next group is at least \(2d+1-4(K-1)>4\). Thus their three-point index neighborhoods are disjoint and separated by at least one unused index. On a physical stock of size \(n=N_0\), assign for each \(i\in S_j\) the predecessor, center, and successor displacements
\[
                       (\xi_{i-1},\xi_i,\xi_{i+1})=(a_j,b_j,c_j).
\]
All other displacements are zero. Strict local gap positivity follows from the chosen types, and the unused zero indices between neighborhoods ensure positive gaps even across different types: the largest possible decrease from/to zero is δ<1. Cyclic wrap obeys the same property. Thus these are distinct physically ordered circle points satisfying the exact prescribed modulus and amplitude.

From each type j and integer residue s modulo n, choose two distinct short cells \(i,i'\in S_j\) with \(i+i'\equiv s\pmod n\). They are actual nonadjacent pairs. Their pair window's periodic lifts include
\[
       (\ell,r)=(s-1+a_j+b_j,\quad s+1+b_j+c_j)
\]
for every chosen integer lift of s. This argument includes types whose widths are not minimal; the exact correlation between the two endpoints is essential.

Given real x, consider the relaxed minimizer for \(H_w(x+\epsilon)\), with some integer s and triple \((a,b,c)\in D_\delta\). Its lower endpoint is at least \(x+\epsilon\); its upper endpoint equals \(H_w(x+\epsilon)\). Approximate it by a type \(j\) within sup norm \(\epsilon/4\). Both the lower and upper endpoint errors are at most \(\epsilon/2\), so the actual physical same-type pair has lower endpoint at least \(x+\epsilon/2>x\), and upper endpoint at most
\[
 H_w(x+\epsilon)+\epsilon/2\ \le H_w(x)+(5/2)\epsilon
 \ \le H_w(x)+3\epsilon .
\]
It is therefore an available candidate for the true greedy minimum at x. We have proved the global sandwich for this complete template stock:
\[
                H_w(x)\le f(x)\le H_w(x)+3\epsilon
                      \quad(x\in\mathbb R).             \tag{7}
\]
The use of x+ε is necessary: uniform approximation of the endpoints without a forward slack would not guarantee the actual non-strict lower bound in the successor definition.

By iteration and monotonicity, \(v_w\le v_f\le r(H_w+3\epsilon)\), and thus \(F/n\ge1/r(H_w+3\epsilon)\). Integer rounding introduces at most one direction. Letting epsilon go to zero and using continuity above gives coefficients approaching the claimed one on explicit template sizes. Exact equality for individual finite n is not assumed.

## 4. Every sufficiently large n, not only complete templates

For a fixed tolerance epsilon, hold the template length \(N_0\) and all its assigned cells fixed. Repeat its displacements in the first \(B=\lfloor n/N_0\rfloor\) complete blocks of the desired n-index stock, and fill leftover indices with zero displacements. All gaps remain positive. Designated cells in the interior complete blocks with labels \(1,\ldots,B-2\) keep their predecessor and successor types. All type-index sets in the original template had complete distinct sums modulo \(N_0\).

For any integer \(s=s_0+N_0s_1\), \(0\le s_0<N_0\), \(3\le s_1\le B-2\), and any selected type j, choose distinct template residues \(a,b\in S_j\) with \(a+b=s_0+\kappa N_0\), \(\kappa\in\{0,1\}\). Interior block labels \(u,v\in[1,B-2]\) can be picked with \(u+v=s_1-\kappa\in[2,2B-4]\). Their actual type-j centers have ordinary index sum exactly s. The needed pair window therefore physically exists for every such s and every type, not just modulo a different template modulus.

The relaxed minimizer at \(x+\epsilon\) uses one of the integer labels \(\lfloor x+\epsilon\rfloor,\lfloor x+\epsilon\rfloor+1\) by section 1. For \(x\in I=[3N_0,(B-1)N_0-2]\) these labels are in the available integer range because \(\epsilon<1/4\). Consequently the same sandwich (7) holds throughout I for the actual repeated stock. Define \(J=H_w+3\epsilon\), and start \(x_0=3N_0\); by (6), \(J^h(x_0)\le x_0+h r(J)+1\). Choose
\[
             h=\left\lfloor \frac{(B-4)N_0-3}{r(J)}\right\rfloor.
\]
For sufficiently large B this is positive, and all the first h greedy endpoints stay in I: inductively \(x_j=f^j(x_0)\le J^j(x_0)\le (B-1)N_0-2\), with \(x_j\ge x_0\) because f advances positively. At each step take a genuine allowed interval whose upper endpoint is \(f(x_j)\), lower at least \(x_j\). These h real open windows are disjoint in the scaled line, and remain disjoint modulo n as they are all contained in I, strictly inside the physical period. Thus
\[
              \nu(P)\ge h\ge n/r(J)-O_{\delta,\epsilon}(1).
\]
The fractional and integer palettes lower-bound this packing. First letting n tend to infinity with its template fixed, then epsilon to zero, proves the all-n limits in (2). This argument is an actual packing construction; no fractional directions across the missing boundary blocks are presumed.

## 5. Induced two-slope map and some explicit resonances

Consider the phase \(u=x\bmod1\) of \(H_w\). For \(u\ge\beta\), the phase map is \(u\mapsto u-\beta\) and the lifted map makes one turn. For \(0\le u<\beta\), write \(z=u/\beta\), and the two other pieces of (1) give
\[
                  H_w(u)=1-\beta+\beta T(z)<1.
\]
Thus this single step makes no integer turn. Subtract β from the subsequent phase as long as it is at least β. This returns to the half-open interval \([0,\beta)\) in exactly
\[
              r(z)=1+\left\lfloor H_w(u)/\beta\right\rfloor
                  =\lfloor \lambda+T(z)\rfloor
\]
steps, and on that return has made \(r(z)-1\) integer turns. The next normalized z is the fractional part of \(\lambda+T(z)\). This includes the equality case when a division by β lands exactly on a grid point: the last subtraction gives zero, which belongs to the return interval. The phase map never has an infinite waiting time (β>0); it is a genuine first-return description.

The induced lift \(R=T+\lambda\) has degree one, is increasing continuous, and \(R(z)-z\ge\lambda>1\). Over N consecutive returns, the summed return times are precisely the integer advances of R under iteration, with a bounded difference from \(R^N(z)-z\). Their mean tends to \(r_\lambda=r(R)\). The original lift's turns over those returns are the summed times minus N, again up to a bounded phase displacement. Therefore the original speed is \(v_w=1-1/r_\lambda\), proving (3).

This supplies a number-theoretic rotation description in a one-parameter family. For integer \(m\ge2\) and \(\lambda=m\), \(T(0)=0\) gives \(r_\lambda=m\). More generally \(0\le T(z)-z\le1/3\), attaining the endpoints. If \(\lambda\in[m+2/3,m+1]\) for any integer \(m\ge1\), choose z with \(T(z)-z=m+1-\lambda\); then \(R(z)=z+m+1\), so \(r_\lambda=m+1\) and the exact worst coefficient is \((m+1)/m\) throughout that full interval. At \(\lambda=m+1/3\), \(T+1/3\) has square equal to the integer translation by one, because it exchanges the expanding interval \([0,1/3]\) and the contracting interval \([1/3,1]\), with reciprocal slopes. Hence \(r_\lambda=m+1/2\) and the coefficient is \((2m+1)/(2m-1)\). The plateau intervals near integer λ and this separate resonance are exact examples; no assertion about a complete classification of all parameter intervals is needed for the exact coefficient law (2).

## 6. Quadratic palettes at one full spacing

For \(\delta=1\), let n=3m, and use regularly spaced anchors \(a_i=3i\) in the scaled period n. Assign to the consecutive physical labels \(3i-1,3i,3i+1\) the following points:
\[
 L_i=a_i+(\alpha-2)h_i,\quad
 C_i=a_i+\alpha h_i,\quad
 R_i=a_i+(\alpha+2)h_i ,
\]
where \(1<\alpha<2\), \(h_i=h_0 D^{-i}\), \(h_0>0\) is sufficiently small independent of m (e.g. \(h_0<1/100\)), and \(D>2(\alpha+1)/(\alpha-1)\). The guards lie on opposite sides of their anchor and all groups are separated. The deviations from the corresponding regular labels lie in \([-1,1]\): the left deviation is \(1+(\alpha-2)h_i\le1\), the right is \(-1+(\alpha+2)h_i\ge-1\), and the central displacement is small positive. The other sides of these inequalities follow from the chosen small \(h_0\). This works at the cyclic wrap after reducing modulo n; the actual intervals and neighbors are those of the ordered triples.

The true center Voronoi interval is \((a_i+(\alpha-1)h_i,\ a_i+(\alpha+1)h_i)\). For any distinct pair \(i<j\), its actual nonadjacent center-pair sum window lies strictly to the right of the anchor sum, within the positive annulus
\[
      ((\alpha-1)h_i,\ 2(\alpha+1)h_i)
\]
relative to \(a_i+a_j\pmod n\). The regular anchor-sum residues have spacing 3. Within a fixed residue, different unordered pairs have different smaller indices i; their annuli are pairwise disjoint by the choice of D. Across different residues the windows are disjoint as all annuli remain very short compared with 3. This includes the wrap. Hence all \(\binom m2\) true center-pair windows are mutually disjoint. The integer packing, fractional palette and integer palette are thus all \(\Omega(n^2)\) and the trivial pair-count upper makes them \(\Theta(n^2)\). No coincident points were used, in contrast to an invalid zero-width limit.

For any fixed \(\delta<1\), every true Voronoi cell is at least \(1-\delta>0\) wide in scaled units, so the uniform angular mesh of spacing at most \(2(1-\delta)\), phased to avoid endpoints when equal, already gives \(E=O_\delta(n)\). The one-spacing threshold is consequently sharp in order, with the finer coefficients for its subcritical side described by the two rotation laws.

These are worst-case ordered pure-circle theorems. They do not imply a corresponding coefficient for permuted/nonordered matching, iid displacement distributions, off-circle perturbations, or larger δ; nor do they claim that every rational plateau of the auxiliary map has been classified.
