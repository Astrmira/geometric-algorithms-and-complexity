# Sharp prescribed switch lengths in every even degree

**C7, latest main at study start:** 5b37c1bab08764f318f8a4bb2395873afb7415732291c39c70527eaa25adbb15. This closes the parity gap in the [odd-degree result](../odd-universal-envelopes/README.md). We use exactly \(n\ge2\) active labels; their upper envelope is read by strict winners on the whole real axis. A word is *time-universal* if every strictly increasing list of its switch abscissae is realizable. Coefficients may depend on the list.

**Theorem.** For every even \(d\ge4\) the maximum time-universal word length is exactly \((d+1)(n-1)\), the same maximum as for realizability on a nonempty open set of schedules. There is a single word attaining the bound for every schedule, with simple switches, only two maximizers at a switch and no other ties for the maximum. The switch equations have full row rank for every schedule; their solution that induces the word is unique up to an additive common polynomial and positive scaling. For signed rational times of at most \(B\) bits, a normalized solution has rational coefficients of \(O(d(n-1)(d B+\log(dn)))\) bits each, and is recoverable in polynomial bit time.

Together with the odd-degree result this gives the exact maximum for **all** degrees \(d\ge3\). It is \(n\) for \(d=1\), and \(2n-1\) for \(d=2\). The latter is the ordinary order-2 Davenport–Schinzel bound: split at occurrences of the first symbol \(A\); each other symbol appears in at most one block (else \(ABAB\)), and at least one block separates consecutive occurrences of \(A\). Induct on the disjoint block alphabets. \(n-1\) separate quadratic excursions above \(A=0\) attain it at arbitrary times. The linear case uses increasing slopes with adjacent lines intersecting at the prescribed times.

## 1. Upper bound and the overlap-chain word

Normalize by subtracting one common polynomial and scaling one nonzero coefficient to \(+1\) or \(-1\). Each switch is algebraic over the remaining \((d+1)(n-1)-1\) coefficients, being a root of a nonzero polynomial difference. A nonempty open set of times contains an algebraically independent list, hence at most that many switches. This does not assume simplicity.

Write \(k=d/2\). Use a baseline \(A=0\) and labels \(B_1,\ldots,B_{n-1}\). For \(n=2\), assign \(k\) separate bounded positive intervals to \(B_1\), with polynomial minus the product of its prescribed endpoints. For \(n\ge3\) put \(n-2\) pair blocks in order. Block \(i\) keeps five switches \((a_i,x_i,y_i,z_i,b_i)\), in the order
\[
  A,\ B_i,\ B_{i+1},\ B_i,\ B_{i+1},\ A .
\]
In block \(i\), the positive interval of \(B_i\) is \((a_i,r_i)\) and that of \(B_{i+1}\) is \((s_{i+1},b_i)\). Here \(a_i<s_{i+1}<x_i<y_i<z_i<r_i<b_i\); the two hidden roots are not switches. Assign \(k-2\) additional solo intervals for every interior label between its two pair blocks. Assign \(k-1\) solo intervals for \(B_1\) before the first pair block and \(k-1\) for \(B_{n-1}\) after the last. Solo intervals use two switches, \(A,B_j,A\). All blocks and solos are disjoint. Each label receives \(k\) positive intervals, so can use a negative leading coefficient and all \(d\) endpoint roots. Merging the baseline runs between blocks and solos gives \(5(n-2)+2[k(n-1)-2(n-2)]=(d+1)(n-1)-1\) switches.

For a quartic example with \(n=4\), the word is \(A\,B\,A\,B\,C\,B\,C\,A\,C\,D\,C\,D\,A\,D\,A\). The construction must work at the actual supplied times, with no spacing assumption.

## 2. The two-label overlap lemma

Drop the subscript on one pair block. Aside from the hidden right endpoint \(r\) of the exiting polynomial \(P\), its other \(d-1\) roots \(\alpha_j\) lie to the left of the three switches \(x<y<z\), with largest \(\alpha_j=a\). Aside from the hidden left endpoint \(s\) of the entering polynomial \(Q\), its other \(d-1\) roots \(\beta_j\) lie to the right, with smallest \(\beta_j=b\). On \((a,b)\) set
\[
 U(t)=\prod_j(t-\alpha_j),\quad V(t)=\prod_j(\beta_j-t),\quad f=U/V .
\]
If the leading coefficient magnitudes are \(u,v>0\), then \(P(t)=u(r-t)U(t)\) and \(Q(t)=v(t-s)V(t)\) there. We show that the three switch equalities have a continuous solution \(s\in(a,x)\), \(r\in(z,b)\), \(v/u>0\), with no extra crossings on the shared positive interval.

Let \(D_{h,j}\) denote the divided slope of \(f\). The function \(f\) is positive, strictly increasing and strictly convex on \((a,b)\): every positive linear numerator factor and every reciprocal right factor is increasing there and the product has positive second derivative. The same holds for \((b-t)f(t)\), canceling one denominator factor. The unique \(r\) making \((r-t)f(t)\) collinear at \(x,y,z\) satisfies
\[
 \frac{r-z}{r-x}=\frac{D_{x,y}}{D_{y,z}}\in(0,1).
\]
Thus \(r>z\), and \(r<b\) since strict convexity of \((b-t)f(t)\) gives \((b-z)D_{y,z}>(b-x)D_{x,y}\).

The interpolating line \(L\) is positive at \(x,y,z\). The reflected-reciprocal product \(g(w)=1/f(-w)\) is positive, increasing and strictly convex on \((-b,-a)\). In particular \(1/f(t)\) is strictly convex as a function of \(t\). Were \(L'\le0\), the function \((r-t)/L(t)\) on \([x,z]\) would be decreasing (the signs of its derivative are constant and its endpoint values decrease) and concave, since its second derivative equals \(-2(L'/L)\) times its first derivative. This contradicts strict convexity at the three prescribed samples of \(1/f(t)\). Therefore \(L(t)=c(t-s)\) for \(c>0\), \(s<x\). Applying the same bound on the interpolating pole of \(g(w)\), with least right root \(-a\), gives \(-s<-a\). This shows \(s>a\) and the formulas depend continuously on the roots.

To exclude additional crossings (especially in degrees beyond 4), consider
\[
 J(t)=t+2f'(t)/f''(t), \qquad ((r-t)f(t)-L(t))''=f''(t)(r-J(t)).
\]
\(J\) is strictly increasing. To see this, let \(w_j\) run through the positive reciprocals of all distances to the \(\alpha,\beta\) roots, and \(\sigma_j=-1\) on the left and \(+1\) on the right. Set \(T=\sum w_j\), \(Q_2=\sum\sigma_j w_j^2\), \(U_3=\sum w_j^3\). Since \((\log f)'=T\), its next derivatives are \(Q_2,2U_3\), and the Schwarzian
\[
 \frac{f'''}{f'}-\frac{3}{2}\left(\frac{f''}{f'}\right)^2
 =\frac{4TU_3-3Q_2^2-T^4}{2T^2}<0.
\]
Indeed in \(T^4+3Q_2^2-4TU_3\), fourth powers and all cubes-times-first cancel. The coefficients of \(w_i^2w_j^2\) are \(6(1+\sigma_i\sigma_j)\), and all coefficients involving three or four indices are positive, giving strictness. The Schwarzian inequality is exactly \(J'>0\). The second derivative has at most one zero, and any such zero is simple since its derivative there is \(-f'' J'\)<0. Thus Rolle's theorem gives at most three zeros counted with multiplicity on \((a,b)\). As \(x,y,z\) already are zeros, they are simple. The difference \(P-Q\) is positive at \(s\) and negative at \(r\); this proves the desired alternation.

## 3. Simultaneous hidden roots, then amplitudes

The hidden endpoints in different pair blocks are coupled through the polynomials. Take the product box of all closed intervals \([a_i,x_i]\) for \(s_{i+1}\) and \([z_i,b_i]\) for \(r_i\). For any point of this box, in each pair block ignore its own two hidden endpoints and get the remaining roots from the other blocks and the solo intervals. All such roots remain on the required side; each pair block has the same strict separation from every other block even on the boundary of the box. The overlap lemma therefore defines a continuous self-map of the box whose image is in its interior. Brouwer's fixed-point theorem gives simultaneous hidden roots (see [Brouwer's paper](https://doi.org/10.1007/BF01456931), or [the cube formulation via a compact convex domain](https://www-users.cse.umn.edu/~nkrylov/Brouwer.pdf)). Set the amplitude of \(B_1\) positive, and propagate \(v/u=c\) along the path, so there is no cycle consistency condition.

Each polynomial is now the negative multiple of its root product prescribed above. It is positive exactly in its open paired and solo intervals, simple at all endpoints. Inside any pair block no third label is nonnegative; inside a solo block no other nonbaseline label is nonnegative. Outside all blocks every nonbaseline label is strictly negative. The three internal switches have positive height. The two outer switches and solo switches tie with \(A\) at height zero. This gives the stated strict whole-axis envelope.

## 4. Full rank and finite-bit recovery

After fixing \(A=0\), factor out the prescribed switch roots where each \(B_j\) ties \(A\) (there are \(d-1\) for the end labels and \(d-2\) for interior labels). Orient each such factor to be positive at its one or two pair blocks. For interior labels this sign is positive on both blocks because \(d-2\) is even. The remaining factors have degree at most 1 at the ends and at most 2 in the interior.

Start with the two-dimensional space of affine factors for \(B_1\). The three prescribed ties then determine the next quadratic residual uniquely by interpolation, and so on. At the final block the three values must be affine, giving a single linear constraint on the initial factor. This constraint is nontrivial: take initial factor \(1\). On each pair block the ratio of the known factors of the left and right labels is a positive, increasing, strictly convex product of the same type \(U/V\), now with at least two numerator factors and two reciprocal factors. The incoming residual (originally \(1\)) is positive, nondecreasing and convex throughout the block, so the resulting three interpolation values are positive, increasing and strictly convex. Their quadratic interpolant is positive and increasing to the right of the last node, with positive leading coefficient. Induct through all blocks. At the last block the positive divided second difference precludes an affine fit. The kernel is therefore one-dimensional after fixing \(A\), exactly as for the two-label case. Simple-root differentiation rescales the evaluation rows by nonzero factors, yielding the same full row rank for the switch-time Jacobian.

With rational times, normalize, for example, the degree-\(d\) coefficient of \(B_1\) to \(-1\). The full row rank and existence prove that the square rational system is nonsingular. Multiplying each evaluation row by the denominator of its time to power \(d\) makes entries integers of \(O(dB+1)\) bits; Hadamard's bound and Cramer's rule give the asserted coefficient sizes. Exact linear algebra or the three-node recurrence produces them without running a fixed-point solver.

## Scope and check

This is the optimum for a prescribed-time word, not the unconstrained Davenport–Schinzel extremal length (see [Agarwal–Sharir](https://doi.org/10.1016/B978-044482537-7/50002-4) and [Nivasch](https://doi.org/10.1137/1.9781611973068.1)). Arbitrary-word universal realizability and the general whole-axis cubic word characterization on four or more labels are not settled here. No literature priority or machine-verified general proof is claimed.

Run `python -B check.py | diff -u CHECK.txt -` for exact rational regression checks. The implementation uses direct interpolation (not fixed-point iteration), exact rational signs, derivative checks, and exact root counts within all pair blocks by rational Descartes certificates, with Sturm fallback.

