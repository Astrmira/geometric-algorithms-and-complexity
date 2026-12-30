# C1: actual regular smooth cylinder curves support full-log hard stocks and hard mass-scale subsequences

## Results

For free open Euclidean balls in \(\mathbb R^3\), there is a **single fixed regular injective \(C^\infty\) curve on the unit circular cylinder**
\[
                     F(x)=(x,\cos\theta(x),\sin\theta(x)),
                          \qquad 0\le x\le1,                    \tag{1}
\]
with the following properties.

* For every finite size \(N\) and integer threshold \(1\le r\le N\), a finite \(N\)-site subset of this curve attains
\[
              \tau_r\ge c \min\{N,(N/r)(1+\ln(N/r))\}.
\]
The finite subset is allowed to change with \(N,r\). The constant \(c>0\) is fixed.
* There is a compactly supported atomless singular probability law \(\mu\) on the same curve whose support has upper box dimension zero and for which
\[
                T_{\epsilon_j}(\mu)\ge c'\epsilon_j^{-1}\ln(1/\epsilon_j)
\]
along an unbounded inverse-threshold sequence \(\epsilon_j\downarrow0\). For any fixed \(0<a<1\) one may also choose deterministic sizes \(N_j\to\infty\) such that almost surely eventually on those iid prefixes,
\[
                \tau_{k_j}(P_{N_j})\ge c_a R_j\ln R_j,
                    \qquad k_j=\lceil N_j^a\rceil,\quad R_j=N_j/k_j .
\]

The map (1) is genuinely regular: its first derivative has first coordinate 1 everywhere. On the Cantor set carrying the measure all positive derivatives of the **angle function** \(\theta\) vanish, but the spatial curve derivative does not vanish. This differs from the previous conditional flat nonregular image of an arbitrary three-dimensional hard law.

The results are unconditional, using the known dense digital interval-switch table of [main note 108](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/108_interval_switches.md), equations (2) and (3) and section 5. They apply only to free radii; our adjusted witness spheres need not have radius one, need not have a common core, and their radii may be arbitrarily large. All witnesses remain genuine balls. No precision bound is claimed.

These are pointwise-in-\((N,r)\) and subsequential-in-mass/observations statements. They do **not** provide a shared finite sample expensive throughout a full power window. A fixed regular \(C^\infty\) support can already encode the full pointwise complexity and the full log on sparse mass scales. The unknown common-scale arrangement, not merely the smoothness of a support embedding, remains central. The monograph's \`02-motions.tex\` treats regular fixed *query-center* paths and different site stocks; the present mechanism instead controls a fixed regular *site-support* curve, with all descendants on it.

## 1. An arbitrarily strong angular contraction, with exact real cylinder balls

Write the rational circle parametrization as
\[
                        V(t)=\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right).
\]
In the b=1 cylindrical encoding of main note 108, a point is \((w,V(t))\) with \(w>0,\ |t|<1\). A designated query has parameters \(A>0,\rho>0,|s|<1\) and membership given by strict positivity of its physical power
\[
                 G(w,t)=2Aw-w^2-2\rho(1-V(t)\cdot V(s)).        \tag{2}
\]
For the original unit-ball witnesses \(A^2+\rho^2=2\rho\). The formula for the power follows directly from expansion of squared distances; it is also the membership formula in that note.

Here the special digital encoding has a robust quantitative margin: for every hit, the axial term \(2Aw-w^2\) is more than **four times** its angular penalty \(2\rho(1-V(t)\cdot V(s))\) whenever the penalty is positive. To check this directly from the main formulas, write \(u=w_a/16\), \(q=w/A\) and \(U=(1+u^2)(1-V(t)\cdot V(s))\), so \(G/A^2=2q-q^2-U\). A hit has input \(h>a\), with integer \( \Delta=H_h-H_a>0\), and
\[
                 8 C^{-4\Delta}\le q\le16 C^{-4\Delta}<1.
\]
If outputs differ, the integer \(E\) of note 108 satisfies \(3E>2\Delta\) for a hit, and \(|t-s|\le2C^{-3E}\), \(U\le4|t-s|^2\). Thus
\[
                 U/q\le 2C^{4\Delta-6E}\le 2C^{-2}<1/4
\]
since the integer exponent gap is at least two and the encoding base \(C\ge128\). Hence \(2q-q^2\ge q>4U\). If outputs coincide, the angular penalty is zero and the positive axial term alone suffices. All original misses have strictly negative power, by the main encoding.

For arbitrary \(0<\sigma\le1\), replace \(t,s\) by \(\sigma t,\sigma s\), and multiply the angular coefficient by \(\sigma^{-2}\). The exact identity
\[
 1-V(t)\cdot V(s)=\frac{2(t-s)^2}{(1+t^2)(1+s^2)}
\]
shows that the *new* angular penalty divided by the old one (when nonzero) is
\[
 K_\sigma(t,s)=\frac{(1+t^2)(1+s^2)}
                       {(1+\sigma^2t^2)(1+\sigma^2s^2)}
                    \in[1,4].                                  \tag{3}
\]
The zero penalty stays zero. Thus misses remain strict misses, and by the just-proved fourfold domination every hit stays a strict hit. Moreover the normalized miss power is at most its old negative value; the normalized hit power is bounded uniformly below by the old axial term minus four times the old penalty. This latter margin is strictly positive, uniformly over the entire finite table and over all \(0<\sigma\le1\).

For any axial scale \(\gamma>0\), offset \(x_0\), and transverse orthogonal rotation \(O\) (in the circle plane), use points
\[
          P_i=(x_0+\gamma w_i,\ O V(\sigma t_i)).
\]
For a row define its actual new sphere by
\[
 \begin{split}
 A'&=\gamma A,\qquad \rho'=\gamma^2\rho/\sigma^2,\\
 c'&=(x_0+A',\ \rho' O V(\sigma s)),\\
 (\mathcal R')^2&=(A')^2+(\rho'-1)^2>0.                          \tag{4}
 \end{split}
\]
A direct expansion gives power
\[
 2A'(x-x_0)-(x-x_0)^2-2\rho'\big(1-v\cdot O V(\sigma s)\big)
\]
on **every** point \((x,v)\) of the actual unit cylinder. At the designated sites this is exactly \(\gamma^2\) times (2) with its angular penalty multiplied by \(K_\sigma\). Thus (4) realizes the whole strict finite table for every contraction \(\sigma>0\), independent of the axial scale.

There is another critical feature. For any cylinder point with \(x\notin(x_0,x_0+2A')\), the axial quadratic is nonpositive, and the angular deficit is always nonnegative, so the point is a miss. If its axial coordinate is strictly outside that closed interval, it is a strict miss. Therefore one may put a finite stock and **all its cylinder hit slabs** inside any prescribed open axial interval by choosing \(x_0,\gamma\), without any requirement that the large free-radius witness balls themselves be physically contained in the local three-dimensional region. This gives exact isolation from every other disjoint axial interval on the same cylinder. It is what lets \(\sigma\) become arbitrarily small **after** all axial placements and separations have been fixed.

## 2. The dense base hard tables and cloning

Fix the sufficiently large constant integer \(K\), constant alphabet \(m=K\lceil(\ln K)^2\rceil\), and \(\beta=\ln K/K>0\) as in main note 108. Its dense interval-switch table, for every sufficiently large depth \(d\), has \(n=m^d\) labels, distinct axial coordinates \(w_h=C^{-4H_h}\), and the score estimate (2) of that note for every allowed unselected set. Set \(\ell_d=dK\). If a proposed net chooses at most \(\beta n/2\) labels, its complement \(S\) makes the right-hand side of that estimate exceed \(n\,dK\) (use the fixed error \(\xi<1/2\)). Hence some designated trace avoiding the net has at least \(\ell_d\) labels. Thus, with a fixed \(c_0>0\),
\[
                  \tau_{\ell_d}\big(P^{(d)}\big)\ge c_0 n,
                  \qquad \ell_d=\Theta(\ln n).                 \tag{5}
\]
Here and below one can retain all the actual designated witnesses of that table. This exact finite combinatorial theorem is already proved in main; (3)–(4) of this note change only its realization.

We may make finitely many distinct axial clones of each original label, sharing its angular coordinate. Choose all the distinct cloned axial positions sufficiently close to the original \(w_h\), once and for all before choosing \(\sigma\). This is safe simultaneously for every \(0<\sigma\le1\): the strictly positive uniform normalized hit margin and strictly negative uniform miss bound from section 1 control the finite list of changes in the simple axial quadratic \(2Aw-w^2\). Clones can be made inside pairwise disjoint sufficiently small neighborhoods of the original axial values. For each designated witness, all its clone fibers are still wholly in or wholly out. Extra filler labels with axial coordinates strictly above all designated slab right endpoints are strict misses for every such witness. Thus uniform cloning, completion to a desired site count, and arbitrarily small angular contraction commute for our purposes.

### 2.1 All pointwise threshold pairs on one curve

Here we construct individual hard finite stocks via (5), not a common stock for multiple thresholds. For sufficiently large \(N\), let \(d_N\) be the largest depth with \(m^{d_N}\le N/2\), so \(m^{d_N}\ge N/(2m)\).

* If \(r\le\ell_{d_N}\), this base table already forces \(\Omega(N)\) labels, with surplus labels filled above its slab endpoints.
* If \(r>\ell_{d_N}\) and \(R=N/r\) is sufficiently large, take the largest \(d\) with \(m^d/\ell_d\le R/4\) among sufficiently large depths. The ratio of consecutive \(m^d/\ell_d\) is bounded above by \(m\) and these quotients increase. Thus \(m^d/\ell_d=\Theta(R)\) and \(\ell_d=\Theta(\ln R)\) with dimensional/table constants. Also \(d\le d_N\): the next depth \(d_N+1\) has \(m^{d_N+1}>N/2\) and \(\ell_{d_N+1}=\ell_{d_N}+K\le2\ell_{d_N}<2r\), so its quotient exceeds \(R/4\). In particular \(r>\ell_d\). Make \(s=\lceil r/\ell_d\rceil\) distinct clones of every base label. Since \(s\le2r/\ell_d\), at most \(m^ds\le N/2\) labels are required. Each witness of depth at least \(\ell_d\) has at least \(r\) clones. Projecting a proposed net to base labels forces at least \(c_0 m^d=\Omega(R\ln R)\) actual selected sites. Fill the remaining labels outside its slabs.
* For the bounded exceptional \(R\) or bounded \(N\), the target benchmark is bounded by a fixed number, and a free ball containing all sites forces one label. Adjust the constant.

Enumerate the countably many finite stocks thus obtained, one for each required pair \((N,r)\) in these cases. Assign them disjoint open axial intervals contained in \((1/2,1)\) tending only to \(1\). Choose all their distinct original/clone/filler axial sites strictly inside after an affine change, with every query slab inside its respective interval. This can be done before setting its \(\sigma\). For interval number \(j\), let \(g_j>0\) be its least separation between successive designated axial positions and interval endpoints. Choose \(\sigma_j>0\) small enough so that the angular value \(2\arctan(\sigma_j t)\) of every non-filler site has absolute value at most \(2^{-j-2}g_j^j\); give fillers angular value zero. The finite sites and endpoints can now be interpolated in their axial interval by a fixed smooth step on every gap, with angular value zero and all derivatives zero at its two endpoints. For fixed derivative order \(k\), its norm is bounded by a constant times \(2^{-j}g_j^{j-k}\), tending to zero as \(j\to\infty\). Hence putting angle zero off these intervals gives a \(C^\infty\) angular function on this part of the axis, including the accumulation endpoint \(1\). Every designated site lies on the regular curve (1); the exact witness power proofs and the padding/cloning projection argument still apply. This gives the first claimed property.

The other half of the curve will be used for the law below. The finite pointwise witness stock intervals are not themselves its mass-supporting set.

## 3. A recursive law on the same regular curve: flat **angles**, not flat spatial velocity

Choose the initial parent axial interval inside \((0,1/3)\), with an accompanying small interval of allowed real angle values; choose an initial angular reference. At generation \(j\) there are \(M_j\) parents of equal mass, with disjoint closed axial intervals and allowed angle bands at each. Inside every parent place the same dense table of depth \(d_j\) from (5), using the new balls (4). Before any placement, the branching law \(M_0=1,\ n_j=m^{d_j},\ M_{j+1}=M_j n_j\) is fixed. Choose \(d_j\) sufficiently large, in particular
\[
                        \ln M_j\le \ln n_j,\qquad d_j\to\infty.
\]
It can grow as quickly as needed later.

The inductive geometric invariants are:
* For every parent, all cylinder points in its axial interval with angular value in its allowed angle band preserve the entire designated incidence of the preceding generations for that label.
* Every chosen witness at its own generation has its cylinder hit slab strictly within its parent's axial interval.
* Distinct child axial intervals are disjoint, positive length, with positive gaps; every child angle band is centered at its particular encoded angular point, contained within the parent's band, and all its points are on the correct strict side of every relevant earlier witness.

To implement these invariants, within a parent first choose its axial offset and contraction \(\gamma\) so all finitely many site coordinates and slab endpoints fit strictly inside its given interval. Choose preliminary pairwise-disjoint positive-length closed child axial intervals around these sites, inside the parent. The intervals at this entire generation have a positive minimum mutual gap \(s_j\) (over finitely many parents and children); select this before angular contraction. Now use an angular rotation \(O\) corresponding to the parent's reference angle, and choose each parent's \(\sigma\) arbitrarily small. Its children's center angles have increments \(2\arctan(\sigma t)\), whose absolute values are at most \(2\sigma\). Make each increment so small that every new angle remains in the interior of its allowed parent band and that the union of all child-center and later permitted child-band angles in this parent has diameter at most \(2^{-j}s_j^j\), numbering splits from \(j=1\).

This is possible independently of the axial positions by section 1. The inherited witness table stays fixed by the parent invariant. The new witness signs are strict by (3)–(4). Since all designated witness families through that level are finite, shrink each preliminary axial interval and choose a sufficiently small positive-width angle band around its new angle, preserving all these strict signs. They can be chosen to meet the angle diameter budget and previous parent conditions. Shrinking does not reduce the minimum gap \(s_j\). Other parents' labels already miss by the disjoint axial slabs, and descendants always stay in their own parent coordinate rectangle. This proves the invariants inductively.

The axial intervals' widths and the angular bands can be made arbitrarily small. In particular choose the actual axial interval maximum length \(\Delta_j\) tending to zero such that \(\ln(1/\Delta_j)\ge j^2\ln M_{j+1}\), as the next level count is known. Let \(T\) be the compact Cantor set of nested axial intervals. Distinct addresses give distinct axial points. The compatible nested angle bands have diameters tending to zero, so define a unique real \(\theta(x)\) at every \(x\in T\). If two addresses first split at level \(j\), then \(|x-x'|\ge s_j\) and \(|\theta(x)-\theta(x')|\le2^{-j}s_j^j\). Thus for every fixed integer \(k\ge1\),
\[
                  \frac{|\theta(x)-\theta(x')|}{|x-x'|^k}\to0
\]
uniformly as distinct \(x,x'\in T\) approach one another, exactly as in the earlier flat Cantor construction. This also proves continuity.

Extend this real angle function across each complementary bounded gap \((u,v)\) by the fixed \(C^\infty\) step interpolation from \(\theta(u)\) to \(\theta(v)\), and constantly beyond the two extrema of \(T\) within this region. All positive derivatives on each gap are bounded by a constant times \(|\theta(v)-\theta(u)|/(v-u)^k\), tending to zero on shrinking gaps. Extend the derivative candidates by zero on \(T\). Their continuity and genuine differentiation there follow successively by the mean-value argument: for an approaching point in a gap use the endpoint between it and the limiting point of \(T\), apply the continuous next-derivative supremum bound along the intervening segment, and use the flat estimate (or the zero-on-\(T\) previous derivative) on the remaining endpoint difference. Thus this is a \(C^\infty\) angular function, with all positive derivatives zero on \(T\). On the interval between this region and the pointwise stock intervals of section 2.1 use a smooth step to join the constant rightmost angle to zero with all endpoint derivatives zero. The resulting single \(\theta\) on \([0,1]\) is \(C^\infty\).

The resulting \(F\) of (1) is injective and has derivative
\[
                    F'(x)=(1,-\sin\theta(x)\,\theta'(x),
                               \cos\theta(x)\,\theta'(x)),
\]
which is never zero, and is exactly \((1,0,0)\) on \(T\). Its parameter graph is therefore a genuine regular embedded smooth arc. All descendants lie on this actual cylinder graph. The measure \(\mu\) gives equal branch weights on the parameter Cantor addresses; its spatial support is \(F(T)\). Positive cylinder masses and shrinking intervals make it compactly supported and atomless. The same next-level covering estimate used in the zero-box-dimensional addendum gives upper box dimension zero for \(T\), hence also for \(F(T)\) because the fixed \(C^\infty\) map on a compact interval is Lipschitz. In particular \(\mu\) is singular. Every witness row retains its exact intended incidence on this measure's support.

### 3.1 Full logarithm on infinitely many mass scales of this same law

Let \(\ell_j=K d_j\) and \(Q_j=M_jn_j/\ell_j\). Every parent witness with at least \(\ell_j\) base hits has measure at least \(1/Q_j\). It excludes every other parent on the real cylinder by its axial slab, and preserves the hits of all finer descendants of its child labels. A support-restricted strong \(1/Q_j\)-net therefore projects in each parent to an \(\ell_j\)-net of its base stock. By (5),
\[
                T_{1/Q_j}(\mu)\ge c_0 M_jn_j
                     =c_0 Q_j\ell_j
                     \ge c_1 Q_j\ln Q_j.                      \tag{6}
\]
The last comparison uses \(\ell_j=(K/\ln m)\ln n_j\) and \(\ln M_j\le\ln n_j\). The sequence \(Q_j\) goes to infinity, since \(d_j\to\infty\) can be chosen arbitrarily large. The law itself is not changed with \(\epsilon_j=1/Q_j\).

### 3.2 Actual iid observations at a desired polynomial threshold along a subsequence

Fix \(0<a<1\). Choose deterministic \(N_j=\lceil(8Q_j)^{1/(1-a)}\rceil\), increasing to infinity (enlarge \(d_j\) in advance if needed), and \(k_j=\lceil N_j^a\rceil\). Then for large \(j\), \(4Q_j\le R_j=N_j/k_j\le16Q_j\). Every heavy witness just used has mass at least \(1/Q_j\ge4 k_j/N_j\). Its iid count in the first \(N_j\) observations is at least \(k_j\) except with probability \(\exp(-\Omega(k_j))\). There are at most \(M_j n_j^2\) designated witnesses at this stage, since the digital table is indexed by two words. This is polynomial in \(N_j\), as \(M_j n_j=Q_j\ell_j=O(Q_j\ln Q_j)\) and \(Q_j\le C N_j\). The lower tail union bound is summable along a sufficiently increasing deterministic sequence, and all observations are distinct and belong to the mass support almost surely. Borel–Cantelli therefore makes every designated witness empirically heavy eventually. Project actual selected sample labels to their parent child labels just as in (6); no assumption of ideal-to-empirical upper transfer is involved. The lower bound \(\tau_{k_j}(P_{N_j})\ge c_a R_j\ln R_j\) follows.

## 4. Independent exact rational controls

The replay constructs actual small allowed interval-switch tables (four distinct banks), evaluates the real circle powers exactly using integer denominators, and checks the stipulated signs against the digit-side definition. It then contracts angular tangent-half-angle parameters by factors down to \(2^{-2048}\), rescaling the radius/center as in (4), and verifies 6,344 strict contracted sphere signs and positive squared radii, with 151 explicit fourfold hit-margin checks. No image or abstract trace array substitutes for the sphere power.

A separate real two-level cylinder hierarchy uses four actual base labels and sixteen actual leaf labels, with rational circle rotations, distinct axial shifts, and contractions by very small exact rational factors (including \(2^{-40000}\)). It evaluates the actual rational sphere powers on every relevant leaf and query, verifying 256 inherited ancestor signs, 256 local child signs, 768 physical exclusions from other parents (with the exact axial slab condition independently checked), and 144 flat chord-to-axial-difference inequalities. This specifically tests that an enormous allowed radius after angular contraction does not leak to other actual cylinder intervals, and that further angular refinements do not undo earlier witnesses. The controls instantiate small genuine tables, not the asymptotically hard combinatorial table.

## Open boundary

The regular \(C^\infty\) curve may contain pointwise hard samples of arbitrary sizes independently, and the constructed fixed measure has sparse full-log scales; it need not have full-log lower bounds at all mass scales or a finite stock reusing all thresholds. The latter remains open even for the cylinder model relevant here. An additional full-window witness in the robust cylinder family could be combined with staggered clocks and this same angular-only contraction, but it is not assumed or claimed by the present unconditional results. The argument relies on unbounded virtual radius compensation (4), so cannot simply be transferred to prescribed unit-ball tests.
