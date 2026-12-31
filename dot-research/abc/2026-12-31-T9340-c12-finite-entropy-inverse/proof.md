# A finite occupied-volume entropy bound for ordinary balls, and an information-dimension inverse

This is an independent extension of the guard/conditional entropy argument in 88–89. It gives a deterministic finite-stock bound, and a stronger fixed-law criterion based on information dimension rather than lower local dimension at individual points. The proof works for genuine Euclidean balls in any fixed ambient dimension d. Constants depend only on d after normalizing the support to the root cube (ordinary similarities preserve all ball and halfspace incidences).

## 1. Statement

Let μ be any probability supported in [-1,1]^d, including the uniform law on any finite real stock (repeated labels allowed). Use untranslated half-open dyadic cubes of side \(2^{-j}\) and write \(H_j(\mu)=-\sum_Q\mu(Q)\ln\mu(Q)\) for their Shannon entropy. All sums are finite. Let
\[
 L=\ln(2R),\quad J=\lfloor\log_2 R/d\rfloor,\quad J'=J+c_d
\]
where \(R\ge2\) and \(c_d\) is a fixed integer sufficiently large for the guard descendants below. Define
\[
 E_R=1+\big(dJ'\ln2-H_{J'}(\mu)\big)_+ .
\]
Then the minimum actual support-point strong net for all ordinary open balls of μ-mass at least \(1/R\) satisfies
\[
 H_{\rm ball}(\mu,R)\le C_d R
 \min\{L,\ E_R[1+\ln_+(L/E_R)]\}.
 \tag{1}
\]
In the finite case μ is the normalized label counting law and \(R=N/k\), so the actual k-net size also has the all-label bound N. For affine open halfspaces in the same ambient space,
\[
 H_{\rm halfspace}(\mu,R)\le C_d R\min\{L,E_R\}.
 \tag{2}
\]
Here \(\ln_+ t=\max(0,\ln t)\). The ordinary bounded-VC estimates handle \(R<2\).

Thus every finite free-spatial stock with a fixed-factor \(R\ln R\) lower must have an \(\Omega(\ln R)\) entropy deficit at the occupied spatial scale \(R^{-1/d}\), even when its points have arbitrary real coordinates. Near maximal coarse entropy (\(E_R=O(1)\)) implies \(O(R\ln\ln R)\) for balls and \(O(R)\) for halfspaces. This is a necessary inverse, not a closure of critical short-bit C2; there may be severe entropy deficits in short-bit stocks.

Write \(\underline d_E(\mu)=\liminf_{j\to\infty}H_j(\mu)/(j\ln2)\) for lower information/entropy dimension of a compact probability, and set \(\Delta=1-\underline d_E/d\in[0,1]\) after normalization. Then
\[
 h_{\rm ball}(\mu),\ h_{{\rm ball},\rm iid}(\mu)
 \le C_d\Delta(1+\ln(1/\Delta))
 \tag{3}
\]
with continuous interpretation zero at Δ=0. The halfspace versions are at most \(C_d\Delta\). The iid statement is simultaneous for every prefix and integer threshold as in 89, including arbitrarily slowly divergent R. Thus full **entropy dimension** d, even without full lower local dimension at individual points, forces zero leading logarithmic coefficient. This strengthens the qualitative full-dimensional criterion, though the quantitative esssup codimension bound of 88/89 can be sharper near full dimension.

## 2. One finite entropy budget for all weak ancestors

Use the \(3^d\) translated nested dyadic systems with fixed translations in \(\{0,1/3,2/3\}^d\), as in 88. For any two such same-depth grids, each cell of one intersects at most \(2^d\) cells of the other (half-open boundaries cause no extra labels). The two entropies differ by at most \(d\ln2\) by the conditional entropy bound for their common refinement. In any one grid u, define its deficit \(D^u_j=dj\ln2-H^u_j\). It is nondecreasing as j increases, because refining a cell into \(2^d\) children adds conditional entropy at most \(d\ln2\). Also \(D^u_j\ge-C_d\) for all j≥0: at depth zero the fixed root box intersects only a bounded number of cells. Hence throughout j≤J',
\[
 D^u_j\le E_R+C_d .
 \tag{4}
\]

Fix the geometric number q of descendant levels as in 88, now with the neighboring cube radius \(C_0=10\sqrt d\) and a fixed parent-depth gap \(d_0\) such that \(2C_0<2^{d_0}/3\), and take \(q=d_0+2\). Put B=\(2^{dq}\). A positive-mass parent cube Q is weak if some q-depth descendant has conditional mass less than \(1/(2B)\). Its conditional entropy deficit from \(\ln B\) is at least the fixed \(a_q=1/(8B^2)\) by Pinsker, as in 88. Sum the μ-masses of weak parent cubes at depths in any fixed residue class modulo q, up to J. The conditional entropy identity gives
\[
 a_q\sum_{m\text{ in that residue}}\mu(\text{weak at depth }m)
 \le \sum_m [dq\ln2-(H^u_{m+q}-H^u_m)]
 \le E_R+C_d .
\]
The sum on the right telescopes to the deficit difference between its first and last depth. Choose \(c_d\ge q+2\) so the final descendant depth is at most J'. The initial deficit is bounded below by \(-C_d\), and (4) bounds the final one. Sum over all q residues and all \(3^d\) grids. Unlike the martingale argument in 88, this is a deterministic finite mass budget, not an almost-everywhere limiting assertion.

At a fixed depth m the total μ-mass in cells of mass less than \(2^{-(d+1)m}\) is at most \(C_d2^{-m}\), by counting all root-intersecting cells. Summed over all depths and the finite set of grids this costs only \(O_d(1)\).

At an untranslated scale \(r=2^{-j}\), call x good if every untranslated cell S whose closure is contained in \(x+[-C_0r,C_0r]^d\) has \(\mu(S)\ge (2B)^{-1}r^{d+1}\). Exactly as in 88 Section 3, for j≥d₀ one of the \(3^d\) grids has a parent cube of side \(2^{d_0}r\) containing this whole neighborhood in its interior. Each such untranslated cell contains the closure of one q-depth descendant in its interior (descendant side r/4). Thus failure of goodness implies a weak parent at depth j−d₀ in at least one grid, or membership in a parent of mass below its \(2^{-(d+1)(j-d_0)}\) mass cutoff. Mark the first d₀ scales bad if necessary. The preceding two budgets yield the crucial finite estimate
\[
 \sum_{j=0}^J\mu\{x:\ x\text{ is bad at depth }j\}\le C_d E_R.
 \tag{5}
\]
There is no assumption of general position, regularity of the support, or power margin.

For integer \(1\le t\le J+1\), let \(A_t\) be the set of x with no good scale among the last t depths \(J-t+1,\ldots,J\). From (5),
\[
 p_t=\mu(A_t)\le \min(1,C_d E_R/t).
 \tag{6}
\]
All these sets are deterministic measurable sets, defined by finitely many cell-mass and neighborhood tests.

## 3. Physical guards and a local entropy-cost inequality

Take one actual support guard in every untranslated cube of positive mass at every depth \(0\le j\le J\). Their total number is \(O_d(2^{dJ})=O_d(R)\) because the count is a geometric sum. In a finite label stock, choose an actual original label as the guard. Let \(r_*=2^{-J}\). At a good depth j, the same inward-cell argument of 88 works in R^d: a ball of radius at least \(K2^{-j}\), \(K=6\sqrt d\), containing x contains the closure of an entire untranslated cell inside \(x+[-C_0 2^{-j},C_0 2^{-j}]^d\). Move toward the center by \(3\sqrt d\,2^{-j}\) when the center is far enough, or take the cell of x otherwise. Goodness gives positive μ-mass in that cell, hence its guard hits the original ball. Likewise for an affine open halfspace, move \(3\sqrt d\,2^{-j}\) in its inward unit normal direction and use the containing cell; no radius restriction is needed. All containment statements are strict for open balls/halfspaces.

In particular any ball avoiding all guards with radius at least \(K2^t r_*\) can hit only points of \(A_t\) when \(1\le t\le J+1\): every one of the last t scales is at most \(2^{t-1}r_*\), so a good scale for a hit would already catch the ball. A halfspace avoiding all guards can hit only \(A_{J+1}\).

Here is a local-cost estimate for restricted mass on a coarse grid of depth j≥0. Take any Borel subset A of the support and put \(w_Q=\mu(A\cap Q)\), \(p=\sum w_Q\), and \(u_Q=\mu(Q)\) for untranslated cubes Q at depth j. A real ball of radius less than \(K2^{-j}\) intersects at most an absolute \(J_0(d,K)\) such cubes. If it has mass at least 1/R from A, some cell contributes at least \(1/(J_0 R)\). Take in each cell with sufficient restricted mass a VC strong net of its conditional restricted measure at this relative threshold, using actual labels from A. The total cost is at most
\[
 C_d R\sum_Q w_Q\ln(2+R w_Q).
 \tag{7}
\]
The same statement for a finite stock uses the actual local integer threshold \(\lceil k/J_0\rceil\); it gives (7) with the same constants.

For any j≤J, since \(R2^{-dj}\ge1\) and \(w_Q\le u_Q\), the sum in (7) is at most
\[
 \begin{aligned}
 &p\,[C_d+\ln(R2^{-dj})]+\sum_Q u_Q\ln^+(u_Q2^{dj})\\
 &\qquad\le C_d p(1+J-j)+C_dE_R .
 \tag{8}
 \end{aligned}
\]
The first inequality splits the log using \(R w_Q\le (R2^{-dj})(u_Q2^{dj})\) and bounds the constant 2. To see the second, the signed sum of the log density ratios \(u_Q\ln(u_Q 2^{dj})\) equals \(d j\ln2-H_j\le E_R\). The absolute mass of its negative part is at most \(C_d\): each term with \(u_Q2^{dj}<1\) is bounded above in absolute value by \(1/(e2^{dj})\), and there are \(O_d(2^{dj})\) possible cells intersecting the fixed root box. The positive part is therefore at most \(E_R+C_d\). Also \(R2^{-dJ}\) lies in [1,2^d), giving \(\ln(R2^{-dj})=O_d(1+J-j)\). This is the spatial entropy that pays the small-ball cost, rather than a bound by the mere number of all possible labels.

## 4. Radius bands and the deterministic bound

If \(E_R\) is at least a sufficiently small fixed constant times \(J+1\), the generic VC upper \(O_d(RL)\) already gives (1), with a larger absolute constant. Otherwise let \(t_0=\lceil E_R\rceil\ge1\); we can assume \(t_0\le J/4\), handling finitely small J by the generic upper.

For balls of radius below \(K2^{t_0}r_*\), take A to be the entire support, with p=1 in (8) at coarse depth \(j=J-t_0\). Since \(t_0=O(E_R)\), this one local family uses \(O_d(R E_R)\) labels.

Starting at t=t₀ and doubling t as long as \(2t\le J\), handle one intermediate radius band
\[
 K2^t r_*\le\rho<K2^{2t}r_*.
\]
Any heavy ball in the band that missed the original guards has all its hits in \(A_t\). Use the local nets for this restricted mass at coarse depth \(j=J-2t\), with p=p_t. The upper radius ensures only O_d(1) coarse cells are crossed, and (6),(8) give the total band cost
\[
 C_d R[p_t(1+2t)+E_R]=O_d(R E_R).
\]
These nets are chosen for all balls in the indicated band of restricted mass, not just those that happened to be missed by a previous repair.

At the first doubled index with \(2t>J\), we have \(J/2<t\le J\) (the previous doubled value was still at most J). All still larger radii are handled by the ordinary global VC net on \(A_t\), at absolute mass threshold 1/R; its cost is at most \(C_d R p_t\ln(2+R p_t)=O_d(R E_R)\), by (6) and \(t\asymp J\). If its restricted mass is less than the threshold, no repair is needed.

The number of intermediate bands is \(O(1+\ln(J/t_0))\), and \(J\asymp_d L\) in the relevant large R regime. The guards cost O_d(R), and \(E_R\ge1\). This proves the entropy-sensitive term of (1); taking the generic VC alternative gives the stated minimum. For halfspaces the guards leave only \(A_{J+1}\); a single global tail net, using (6), costs \(O_d(R E_R)\). This proves (2). No restriction on the real ball radii, coordinate bits, or finite stock threshold (other than positive k) was used.

## 5. Information dimension and the actual iid prefixes

For a compact μ, normalize into the root box by a common similarity. Changing a fixed scale of the dyadic grids under a similarity changes their entropies by at most a bounded constant after matching comparable levels (each cell of one grid then meets only O_d(1) cells of the other); hence lower information dimension is unchanged by this normalization. Because \(dJ'\ln2=\ln R+O_d(1)\),
\[
 \limsup_{R\to\infty} E_R/\ln R
 =1-\liminf_{j\to\infty}H_j/(j\ln2)=\Delta .
\]
All integer j sufficiently large appear in J' as R varies over real values. The function \(x\mapsto x(1+\ln_+(1/x))\) is continuous at zero and nondecreasing on [0,1]. Divide (1)/(2) by \(R\ln R\) and take limsup to prove their measure part of (3).

For the iid extension, let \(\hat p\) be the empirical cell weights of the first N iid labels for one fixed dyadic depth, and p their true weights. Ignore zero-probability cells. If at most M cells are positive, empirical entropy has bias
\[
 H(p)-\mathbb EH(\hat p)
   =\mathbb E D(\hat p\Vert p)
   \le\mathbb E\ln\sum_i\hat p_i^2/p_i
   \le\ln(1+(M-1)/N).
 \tag{9}
\]
The first inequality is Jensen's inequality for the log with weights \(\hat p_i\) and the second is Jensen followed by the exact multinomial second-moment identity \(\mathbb E\hat p_i^2=p_i^2+p_i(1-p_i)/N\). Changing one of N labels changes at most two counts by one, so entropy changes by at most \(2(1+\ln N)/N\) (use \(z\mapsto-z\ln z\), including its value zero at zero). McDiarmid's bounded-difference inequality with additive deviation 1 has probability at most \(2\exp(-cN/(1+\ln N)^2)\).

For every \(R\le N\), its required depth \(J'\) in (1) is at most \(\lfloor \log_2 N/d\rfloor+c_d\). At all such depths the number of positive cells is ≤\(C_d N\), so (9)'s bias is O_d(1). There are only O_d(1+ln N) relevant depths. Union bound on the concentration inequality over these depths and then Borel–Cantelli over N therefore gives, on a single probability-one sample event,
\[
 H_j(\mu_{P_N})\ge H_j(\mu)-C_d
 \quad\hbox{at every required depth, for every sufficiently large prefix N}.
\]
Here \(\mu_{P_N}\) is the empirical counting measure on actual labels. This implies \(E_R(\mu_{P_N})\le E_R(\mu)+C_d\), uniformly in every relevant R=N/k. Apply the finite deterministic bound to the realized empirical stock. Its guard and local nets can all use original sample labels; if points coincide, one label at that position suffices for hitting all the ranges that contain it, and the weights count all labels as required. Comparing normalized bounds proves (3) almost surely along every N,R→∞, even arbitrarily slow divergent R, with the double-limit all-prefix meaning of 89.

One may also express the bound using mean lower local dimension: for a.e. x the containing depth-j cube is in a radius \(2\sqrt d\,2^{-j}\) ball, so \(\liminf_j[-\ln\mu(Q_j(x))/(j\ln2)]\ge\underline d_\mu(x)\). Fatou gives \(\underline d_E\ge\int\underline d_\mu\,d\mu\). Hence (3) is in particular an average codimension-times-log bound, and can be sharper than the full-dimensional mass budget from 88 when entropy dimension is large even though some paths have low lower local dimension. For uniform a.e. near-full lower local dimension, the earlier linear codimension estimate 88–89 removes this additional logarithm. No claim of an exact optimal codimension coefficient in either setting is made.

## 6. Scope

This is a single deterministic finite-stock inverse and its information-dimension corollary. It does not imply that polynomial-coordinate bits alone force an entropy deficit to be small, nor resolve free C2. The theorem does not rely on absolute continuity or genericity, and does not treat an abstract incidence family as real balls. It is compatible with the full-dimensional singular laws of 86–87: their sqrt-log lower at sparse scales forces increasing but sublinear-in-ln R occupied-volume entropy deficits if their information dimension is maximal. It also extends the vanishing leading-log upper to distributions whose information dimension is full even when lower local dimension can be smaller almost everywhere.
