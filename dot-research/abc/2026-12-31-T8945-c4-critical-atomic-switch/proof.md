# Atomic phase switch at the exact stochastic jitter resonances

**Theorem.** Fix an integer \(k\ge2\) and the critical sub-half-spacing amplitude
\[
          \delta=\delta_k=(k-1)/(2k)<1/2 .
\]
Let \(\mu\) be any probability law of jitter offsets on \([-\delta,\delta]\) with **full topological support** there (every relatively open subinterval has positive mass), possibly with atoms and singular parts. Its independent sample offsets \(\xi_i\) give the distinct physical circle stock \((i+\xi_i)/n\) turns, \(n\ge4\); order is strict automatically since \(\delta<1/2\). Define the k special numbers
\[
                          y_j=2(j/k-\delta),
                         \qquad j=0,\ldots,k-1.         \tag{1}
\]
There is an exact dichotomy in its typical physical pair-palette coefficient.

- **Right phase (atomic switch on).** If \((\mu*\mu)(\{y_j\})>0\) for every j, then with probability at least \(1-C_\mu n e^{-c_\mu n}\), the true fractional palette and its integer rounding quantities are exactly
\[
     F(P_n)=\frac{k}{k+1}n,\qquad
     E(P_n)=\left\lceil\frac{k}{k+1}n\right\rceil,\qquad
     \nu(P_n)=\left\lfloor\frac{k}{k+1}n\right\rfloor .
\]
- **Left phase (atomic switch off).** Otherwise, with probability one for each finite n,
\[
       F(P_n)\le\frac{k-1}{k}n,\quad
       E(P_n)\le\left\lceil\frac{k-1}{k}n\right\rceil,\quad
       \nu(P_n)\le\left\lfloor\frac{k-1}{k}n\right\rfloor .
\]
With probability at least \(1-C_\mu n e^{-c_\mu n}\) the packing is at least \((k-1)n/k-O_\mu(1)\). In particular all three normalized quantities converge in probability and mean to the left-hand coefficient \((k-1)/k\).

Thus at the exact geometric resonance, this is an arithmetic on/off switch depending on **which atoms exist**, not on their positive weights. Full support supplies robust lower phases, but to activate the higher coefficient one needs exact atom pair sums at every phase in (1). If both extreme atoms \(\pm\delta\) exist, they suffice by themselves for k=2,3; for larger k some interior phase sums may be absent. There is no claim about atomless full-support densities at \(\delta=1/2\) (outside this finite-k resonance theorem), or distributions with deficient topological support for the matching lower.

## 1. Actual geometry and the comparison lift

In spacing units (period n), the real Voronoi boundary is
\[
       b_i=i-1/2+(\xi_{i-1}+\xi_i)/2,
\]
and cell width \(b_{i+1}-b_i=1+(\xi_{i+1}-\xi_{i-1})/2\ge1-\delta\). Put \(t=1/k\), \(w=1+t=2(1-\delta)\). Every actual nonadjacent-pair window has width at least w. Equality requires both actual cell widths to attain their lower bound; for each designated endpoint i that is exactly the condition
\[
                    \xi_{i-1}=\delta,\quad
                    \xi_{i+1}=-\delta .
\]
The corresponding true Voronoi lower boundary is \(i-1/2+(\delta+\xi_i)/2\). Thus the actual nonadjacent pair of two minimum-width cells has lower endpoint
\[
          s-1+\delta+(\xi_i+\xi_{i'})/2,\qquad s=i+i',
                                                          \tag{2}
\]
in a lifted period. Its fractional phase relative to the integer anchor sum lies in \([0,2\delta]=[0,(k-1)/k]\), with no ambiguity wrapping by one. It starts at the exact phase \(j/k\) if and only if the selected center-offset sum equals \(y_j\) from (1). This criterion is for *actual* minimum-width pair windows, not for just a possible direction or fictitious local tangency.

As previously proved from the actual ordered point displacement inequalities, the physical greedy lift \(f(x)\), defined as the least upper endpoint of an actual allowed interval whose lower endpoint is at least x, satisfies
\[
  f(x)\ge G_t(x),\qquad
  G_t(a+u)=
  \begin{cases}
      a+u+1+t,&u\le1-t,\\
      a+2+t,&u>1-t ,
  \end{cases}
  \quad a\in\mathbb Z,\ 0\le u<1 .                      \tag{3}
\]
The non-strict comparison at \(u=1-t\) is essential. The true windows are open; the greedy direction before x uses lower endpoint \(\ell\ge x\). We use the physical rotation identity \(F=n/v_f\) for scaled mean displacement \(v_f\); E and \(\nu\) are its ceiling and floor. For this exact critical amplitude the deterministic upper coefficient is \(k/(k+1)\), but (3) alone does not force attainment.

## 2. If all phase atom sums occur, the right phase is attained exactly

The convolution of independent real random variables has an atom at y only through a pair of atoms: explicitly
\[
  (\mu*\mu)(\{y\})=\sum_{u:\mu(\{u\})>0}\mu(\{u\})\mu(\{y-u\}).
\]
This follows by integrating \(\mu(\{y-u\})\), whose nonzero points correspond to the countable atom set, so an atomless component contributes zero. In particular the extreme values \(y_0=-2\delta\), \(y_{k-1}=2\delta\) require that both extreme atoms \(\pm\delta\) exist.

Suppose all the atom sums in (1) exist. For each j fix two center-offset atoms \(a_j,b_j\) in \([-\delta,\delta]\) with \(a_j+b_j=y_j\), each having positive μ mass. Require for the original label i the exact three-offset pattern \((\delta,a_j,-\delta)\) at \(i-1,i,i+1\); analogously \((\delta,b_j,-\delta)\) for i'. These are positive probability iid local events, and the actual circle ordering is the original order. Both middle cells have exact min width. For each residue \(s\pmod n\), the unordered distinct pairs with label sum s form an \(n/2-O(1)\) matching; as in the fixed-amplitude jitter theorem, discard close pairs and greedily choose \(c n\) opportunities with mutually disjoint radius-one neighborhoods. Orient each chosen pair arbitrarily in advance to assign its two possibly different center atoms. Independence implies failure probability \(e^{-c_{\mu,j}n}\) for this residue/phase. The finite union over kn residue/phase types gives the stated exponential failure bound.

On success there is an actual nonadjacent center-pair window of width exactly w and lower endpoint at every \(x\in(1/k)\mathbb Z\), including periodic copies, by (2). All real allowed intervals have width at least w. Thus **exactly** \(f(x)=x+w\) on this invariant lattice and its speed is w, yielding the asserted fractional and integer values with no limiting approximation. The possible presence of other atom types or continuous density only adds physical requests of width at least w and cannot invalidate this equality.

## 3. If a phase atom sum is missing, the left-phase upper is universal almost surely

First suppose at least one extreme atom is missing. Then with probability one for the finite sample at least one of its two extreme amplitudes is attained strictly inside the formal amplitude interval. After a common shift of all offsets by the midpoint of their actual min/max (a common rotation of the circle), the effective amplitude is strictly less than \(\delta_k\). The earlier deterministic staircase therefore gives the left-phase upper \((k-1)n/k\), with appropriate rounding.

Now suppose both extreme atoms exist. The endpoint sums in (1) are then present, so any missing phase must be interior: choose \(1\le j_0\le k-2\) with \((\mu*\mu)(\{y_{j_0}\})=0\). This case cannot occur for k=2,3 with just the extremes, but can occur for k≥4. Almost surely none of the finitely many pairs of sample center offsets has sum exactly \(y_{j_0}\), by independence and zero atom mass. Therefore no real minimum-width pair window starts at that phase by (2).

For every real \(x\) of the form integer+\(j_0/k\), we have \(f(x)>x+w\). Indeed equality would require a minimum-width window beginning *exactly* at x (all widths are at least w and all candidate lower endpoints at least x), contradicting the missing phase. There are only n such phase positions modulo the physical period n; choose a common strictly positive \(\varepsilon<1/k\) such that
\[
              f(x)\ge x+w+\varepsilon
                        \quad (x\bmod1=j_0/k) .        \tag{4}
\]
No fixed lower bound on ε as n varies is needed.

Construct a comparison path starting at phase \(1/k\). Follow the normal increment w of (3) until phase \(j_0/k\) is reached. On that step add \(w+\varepsilon\) instead, which is a valid lower bound on the true map by (4). Continue normal increments w (valid by (3)) until the phase \((k-1)/k+\varepsilon\) is reached; all previous phases are still at most \(1-1/k\) since \(\varepsilon<1/k\). The next step uses the reset branch of (3), which jumps two integer positions and returns to phase \(1/k\). The step counts are \(j_0-1\) normal steps, one forced step, \(k-j_0-2\) further normal steps, and one reset, for a total of \(k-1\) steps. There are \(k-2\) integer advances by one and the final advance by two, giving net **k** integer units and exactly the original phase. Repeat this comparison path periodically by shifts of k. Equation (4) holds at every such shifted missing phase because its minimum was over the full period n, while (3) is degree-one and holds everywhere.

At every point of this comparison path the true map f advances at least to the next point. Monotonicity permits induction, so after r blocks its iterates have advanced at least rk in \(r(k-1)\) steps. Hence \(v_f\ge k/(k-1)\) and \(F=n/v_f\le n(k-1)/k\). Rounding gives the desired integer bounds. This is a genuine finite-stock upper from the absence of a single phase; it does not assume a uniform substantial distortion of the cell widths. Arbitrarily small but strictly positive surplus (4) produces the full phase-reset cost.

## 4. Matching lower in the left phase, from full support

No atom condition is needed for the robust packing lower. For k=2 the left coefficient \(1/2\) is the universal rounded lower already. For k≥3 choose any \(\delta'\) strictly between \(\delta_{k-1}\) and \(\delta_k\). For each type \(j/(k-1)\), \(0\le j\le k-2\), use the target local offset triple
\[
                (\delta',\ j/(k-1)-\delta',\ -\delta').
\]
All targets lie strictly inside \([-\delta,\delta]\) because \(j/(k-1)\le2\delta_{k-1}<2\delta'\). Require each coordinate to be within a fixed small tolerance \(\eta>0\) of its target. Full topological support gives strictly positive probability for each local event even for a singular law mixed with atoms. Choose \(4\eta < [1+1/(k-1)]-2(1-\delta')\), a positive slack by the choice of \(\delta'\). As before matching banks for each integer residue and type yield all these approximate pair windows with exponential failure. Their true endpoints differ by at most \(2\eta\) from windows of width \(2(1-\delta')\) starting on the lattice \((1/(k-1))\mathbb Z\). Take successive target starts separated by \(1+1/(k-1)\), wholly inside the physical period n, omitting constant margin at either end. The slack makes their actual perturbed windows mutually disjoint. This produces at least \(n(k-1)/k-O(1)\) true packed windows. Combined with the left upper, it proves normalized convergence in probability and mean (bounded deterministic E/n permits dominated convergence).

This step uses full support to get the left value rather than merely its upper. With a deficient-support atomic law, the missing-phase upper remains valid, but the palette may be even smaller; no universal lower coefficient is asserted for that case.

## 5. Examples and interpretation

For k=2, the required central sums are \(-2\delta,2\delta\), so endpoint atoms alone turn on the right phase. For k=3, sums \(-2\delta,0,2\delta\) are already produced by the two extreme atoms, again sufficient. For k=4, \(\delta=3/8\), the targets are \(-3/4,-1/4,1/4,3/4\). The three atoms \(-3/8,-1/8,3/8\) realize them using respectively the two negative extremes, two middle atoms, a middle plus positive extreme, and two positive extremes. In contrast the two endpoints alone miss the two interior phases. With a full-support component added, the former law yields typical coefficient \(4/5\) exactly with high probability; the latter yields \(3/4\), regardless of the positive weights of its endpoint atoms. A fully continuous law is necessarily in the left phase, agreeing with the earlier uniform-jitter theorem.

Thus the stochastic critical value is controlled by a finite additive **atom** condition even though the continuum support bounds and all its near-extreme local shapes can be identical. This is not a violation of the comparable-density invariance conjecture: adding point masses changes the measure class, while changing only positive weights among an unchanged qualifying atom set does not change this switch. It is an exact existence/equality mechanism at a discontinuous phase reset. The theorem is scoped to finite critical k and \(\delta<1/2\); it does not cover endpoint atoms at \(\delta=1/2\), where coincident actual samples could occur.
