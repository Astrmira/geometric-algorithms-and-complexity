# Signed NAE exact and near autarkic retraction by kernel/sign rounding, and large opposite-pair components with certified boundary Gram bounds

C3. 2026-12-29. This addendum applies to ordinary signed not-all-equal **three**-literal clauses (the basic autarky observations extend to other arities, while the explicit pair-component carrier below is cubic). It credits the known linear/autarky idea and the earlier Graph LP autarky work. The new combination is the measured Gaussian near-autarky loss, its soft-partition comparison, and a large-component Gram guarantee that needs no full local Gram enumeration. No uniform kernel deficiency, favorable vector factor, or component decomposition of an arbitrary NP reduction is claimed.

## 1. Exact real-kernel retraction

Use a signed row-variable incidence matrix \(A\) with entries the literal signs, on variables whose truth values we write as signs in \(\{-1,1\}\). A NAE clause is satisfied if its three literal signs include both signs. An unassigned variable contributes no chosen sign. A partial assignment is an autarky if it satisfies every clause it touches, independently of the remaining variables.

Given any real vector \(h\ne0\) with \(Ah=0\), let \(U=\{v:h_v\ne0\}\) and assign the sign of \(h_v\) on \(U\). A touched row has at least one nonzero signed contribution to its real sum zero. The nonzero contributions cannot have all the same sign; otherwise their sum is nonzero. Hence the row contains both assigned literal signs and is NAE-satisfied regardless of unassigned variables. This is an exact autarky. It uses the signs of the actual original literals, not merely homogeneous normal aliases.

Remove the variables in \(U\) and **all** rows touched by them. Every satisfying assignment of the original formula restricts to a satisfying assignment on the remaining untouched rows. Conversely any satisfying assignment of that residual extends by the autarky signs, because every removed row was already satisfied independently. Thus exact existence is preserved.

The maximum support available within the measured full rational kernel can be acquired in polynomial time: choose a rational basis \(h^{(1)},\ldots,h^{(d)}\) by Gaussian elimination. Let
\[
 h(t)=\sum_{j=1}^d t^{j-1}h^{(j)} .
\]
For each variable that has a nonzero coordinate on the kernel, its coordinate here is a nonzero polynomial of degree at most \(d-1\). There are at most \(n(d-1)\) excluded integers by the union of these roots. Testing that many plus one distinct integers gives a vector nonzero on every such variable, with exact polynomial bit arithmetic. Coordinates identically zero on the kernel remain unassigned. After retraction, recompute the kernel of the actual residual formula; this may expose further autarkies. Each nontrivial step removes a variable, so the procedure terminates in polynomially many steps, possibly with a large full-column-rank core. No universal rank drop is promised.

## 2. Measured Gaussian vector-to-near-autarky bound

More generally suppose actual variables are represented by supplied real vectors \(a_v\in\mathbb R^d\), with \(U=\{v:a_v\ne0\}\). For a touched row \(r\), let its signed vector sum and largest vector norm be
\[
 S_r=\sum_{v\text{ in }r}\sigma_{rv}a_v,\qquad
 M_r=\max_{v\text{ in }r}\|a_v\|>0.
\]
Repeated literal slots, if allowed by a source convention, are counted with their actual signs. Write \(\rho_r=\|S_r\|/M_r\).

Draw a standard Gaussian \(g\in\mathbb R^d\) and assign \(v\in U\) the sign of \(g\cdot a_v\). True zero vectors remain unassigned. For the finite bank of nonzero vectors, ties have probability zero; one may choose any sign at a numerical tie and treat it through the finite-precision approximation below. Count a touched row as paid if the currently assigned literal signs do not already include both signs. Unassigned variables cannot undo a row with both signs, so this is a genuine independent-autarky failure count, not simply a residual on some arbitrary fill.

Let \(a_*=\sigma_{rv_*}a_{v_*}\) have norm \(M_r\). On a paid row, all its assigned literal projections have the same sign. Since unassigned vectors are exactly zero, their scalar sum satisfies
\[
 |g\cdot a_*|\le |g\cdot S_r|.
\]
For \(\rho_r<1\) the two vectors \(a_*+S_r,a_*-S_r\) are nonzero. The last event is equivalent, outside Gaussian-zero tie events, to their scalar projections on \(g\) having opposite signs. Rotational symmetry gives that probability as the angle between those two vectors divided by \(\pi\). Each vector lies in the ball of radius \(\rho_r\|a_*\|\) about \(a_*\); for \(\rho_r<1\) its direction is within \(\arcsin\rho_r\) of \(a_*\) (the tangent-line bound from the origin). Hence
\[
 \Pr(r\text{ paid})\le \frac{2\arcsin\rho_r}{\pi}\le\rho_r .
\]
The final inequality follows from convexity of \(\arcsin\) on \([0,1]\) and its endpoint chord. At \(\rho_r=0\) the paid probability is zero. At \(\rho_r\ge1\) use the trivial upper bound one, including the case \(a_*=\pm S_r\) where one projection vector is identically zero. One may sharpen the angle bound for \(0<\rho_r<1\) to \(2\arctan\rho_r\): the cosine of the angle is
\[
 \frac{\|a_*\|^2-\|S_r\|^2}
 {\sqrt{(\|a_*\|^2+\|S_r\|^2)^2-4(a_*\cdot S_r)^2}}
 \ge\frac{1-\rho_r^2}{1+\rho_r^2}.
\]
The simpler bound suffices.

By linearity of expectation, writing \(P\) for the literal paid touched-row count,
\[
 \boxed{\mathbb E P\le B_*:=\sum_{r:\ M_r>0}\min(1,\rho_r).}
 \tag{1}
\]
Thus there is a single actual sign assignment on the entire supplied support attaining this paid bound. This is not a coordinatewise independent rounding; the **same** Gaussian hyperplane gives the actual common signs, and all touched rows are checked against those signs.

A measured small \(B_*\) yields a randomized polynomial acquisition with arbitrarily small extra additive error for rational vectors and polynomially specified precision. One may couple an approximately sampled Gaussian to a true Gaussian by truncating each coordinate at a tail threshold \(O(\sqrt{\log(d/\epsilon)})\), sampling its rounded value on a mesh \(O(\epsilon/(n\sqrt d))\), and approximating those one-dimensional bin probabilities to total variation \(O(\epsilon/d)\) per coordinate (standard finite-precision Gaussian integration and rational sampling). Outside an \(O(\epsilon)\) total coupling failure event, the Euclidean perturbation is \(O(\epsilon/n)\). For any nonzero \(a_v\), its normalized true Gaussian projection has a bounded one-dimensional density, so the probability that such a perturbation changes its sign is \(O(\epsilon/n)\). Union over the at most \(n\) nonzero coordinates. By choosing the constants small this gives \(O(\epsilon)\) total variation on the sign vector, hence at most \(O(\epsilon)\) times the number of rows extra expectation in (1). All sample output signs and actual paid rows are verified exactly against the source. Markov's inequality at \(B_*+\epsilon N\) (with enough slack for finite precision) gives success probability of order \(\epsilon\) unless the target bound is already trivial; independent repeated trials and choosing the best literal paid count give a polynomial high-probability acquisition for inverse-polynomial \(\epsilon\). No need to approximate the true Gaussian angle per draw. An unverified factor or failed search does not justify a near bound.

The ratios in (1) depend on the supplied vector geometry. For example they can be computed from a verified PSD Gram of the \(a_v\)'s, including a measured near-kernel factor, using row sums and diagonal norms. Existence of such a factor with small ratios and large support is not proved. Setting \(d=1\) and \(Ah=0\) recovers the exact kernel autarky above.

## 3. Exact soft-partition comparison and retraction with a paid row set

Let \(Z_\tau\) be the ordinary positive NAE partition over all variable assignments, with weight \(\tau^{\#\text{violated clauses}}\), \(0<\tau\le1\). Given any actual partial assignment on \(U\) as above, remove all variables in \(U\) and all touched clauses, obtaining the actual residual formula and partition \(Z_{\rm res,\tau}\). If all but \(P\) of the touched rows are independently NAE-satisfied by the partial signs, then for **every** assignment to the surviving variables the fixed partial signs give an extension with at most \(P\) further violations. Conversely, every extension's extra touched-clause factor is at most one. Hence
\[
 \boxed{\tau^P Z_{\rm res,\tau}
          \ \le\ Z_\tau\ \le\ 2^{|U|} Z_{\rm res,\tau}.}
 \tag{2}
\]
The lower uses just one actual extension of each surviving assignment, and the upper sums all \(2^{|U|}\) extensions. No claims about uniform distribution of completions or their independence are needed.

At \(P=0\) the exact satisfiability retraction holds also at zero temperature. At positive temperature the log-width of (2) is \(|U|\log2+P\log(1/\tau)\). These errors add cleanly under successive retractions on actual residual formulas, because the removed variable sets are disjoint and each paid count is computed on the rows actually being removed. Thus at \(\tau=(\log N)^{-A}\), a total paid \(O(N/\log\log N)\) would give the desired coarse \(O(N)\) log loss. If the measured vector support is all variables and the paid count is small, its literal sign assignment itself is a near solution. The hypothesis is measured, not a universal acquisition theorem for the hard promise. A small relaxed or incompatible chart alone is not enough.

## 4. Large opposite-pair components with an analytic Gram certificate

The preceding PSD product-cover norm theorem normally acquires a local component's Gram table or a spectral comparison. Here is a distinct mechanically verifiable way to obtain the latter **without** enumerating a large local table, even when a component has many hidden cycles and many boundary ports.

Consider a component of an ordinary complement-symmetric NAE tensor source with amplitude one on satisfying clauses and \(\tau\) otherwise. All its cut edges are on variable-copy vertices; each boundary variable has exactly one cut occurrence, and all the remaining occurrences of every component variable are internal. Every component variable also has its original readout bit. Call variables with no cut port internal. In the original computational basis a fixed boundary label word \(z\) literally fixes the boundary variable bits. Two different boundary words therefore have disjoint supported original readout columns. Its local Gram is diagonal with entries
\[
 h(z)=\sum_{\text{internal assignments}}\prod_{\text{internal clauses }r}
                      f_{r,\tau}(x)^2.
 \tag{3}
\]
This argument uses the injective assignment of cut ports to boundary variables. Multiple cut copies of the same variable would instead impose equality support on the boundary, and we do not silently replace it by full scalar support.

Suppose there is a **single actual assignment of all internal variables** such that every internal NAE row contains two internal literal occurrences of opposite signs. This is a local autarky of all its rows. Then every boundary assignment extends to a fully satisfying component assignment. In fact the global complement of the internal assignment also gives such an extension, when there is at least one internal variable. For \(s\) internal variables,
\[
 1\le h(z)\le 2^s
 \quad\text{for every }z\text{ and every }0\le\tau\le1,
 \tag{4}
\]
with the lower improvable to two under the just-noted complement. This follows from literal existence and every other summand at most one. Thus after any normalized Hadamards on the boundary and original readout legs, the Gram satisfies the genuine scalar comparison \(I\preceq G\preceq 2^s I\). If supplied original boundary unary weights are also present, replace \(I\) by their tensor product of corresponding local diagonal Gram factors conjugated by the boundary Hadamards, as in the product comparator theorem. This includes singular pins. Equations (3)–(4) provide the PSD certificate analytically, with no need to list \(2^b\) diagonal entries or acquire a small hidden Pfaffian sign rank.

A useful mechanical subclass permits exactly two internal variables in every component row. Form the graph of these internal pairs, with one edge per actual row. Require the two literal signs to be opposite. This is a binary difference equation on that edge, incorporating the original literal polarities. A graph traversal/Gaussian elimination checks the signed consistency and finds an assignment if one exists; for the positive case it is exactly bipartiteness of the pair graph. Pair graphs may be arbitrarily large and cyclic. If a row has three internal variables, a supplied opposite pair or a verified internal autarky also suffices, but we make no generic acquisition claim in that case.

When such components cover every intercomponent cut edge on one endpoint (e.g. all other components are individual external NAE rows), the global PSD identity/product comparison yields a coarse log error at most the total number of their internal variables times \(\log2\), independent of the sizes, hidden cycle ranks, or quotient widths of those components. For individual external NAE rows their Gram trace is known exactly. The important condition is the **verified universal extension over all boundary assignments**, not high girth or a typical local belief approximation.

## 5. Growing actual opposite-pair carrier and fixed controls

A large explicit positive subclass follows. Start with any connected simple cubic bipartite graph \(K\) with an even number \(s_0\) of vertices in each part. Use its \(2s_0\) vertices as internal variables and its \(3s_0\) edges as the pairs of internal literal ports of component rows. Group these rows into pairs of distinct rows, introducing one boundary variable for each such pair and placing it as the third material in both rows. It has precisely one remaining cut occurrence. There are \(3s_0/2\) boundary variables (a multiple of three). Every internal variable has degree three. The bipartition of \(K\) is an opposite-pair assignment to all internal rows, independent of the boundary choices; \(K\) may have many cycles and arbitrarily large width.

Connect any collection of these components by ordinary external NAE rows on triples of their distinct boundary variables' final incidences, using a connected grouping. For identical components one may, for example, group boundary indices in triples and cyclically use their three different positions from three neighboring components, so each port is used once and the quotient is connected. All rows are proper indexed triples and all variables have exactly three occurrences. Counts agree: each component has \(2s_0+3s_0/2=7s_0/2\) variables, \(3s_0\) internal rows, and contributes \(s_0/2\) external-row slots of total count. The original graph is connected if the quotient is. This ordinary cubic NAE source is easy in its constructed structure, not a general NAE reduction. Its local opposite-pair proof and Gram condition are independent of the potentially large internal sizes and hidden cycle ranks. No girth transfer is assumed after introducing the boundary pair groupings.

The internal bipartition also gives one global exact real-kernel vector: assign \(+1,-1\) to the opposite internal classes and zero to all boundary variables. Every internal row has a cancelling pair and every external row is zero on this vector. It therefore provides the exact autarky removing all internal pair-graph variables and their rows. This is the sign-kernel mechanism of Section 1 on actual data, with a simple residual NAE system.

A fixed finite control takes \(K\) to be the cube graph on eight vertices, using its twelve edges as internal rows and grouping them into six pairs, with six boundary variables. For each of all 64 boundary assignments it enumerates all 256 internal assignments (16,384 controls), verifying the independent extension, exact kernel signs, and the positive soft Gram diagonal bounds. At hard temperature the actual number of extending internal assignments ranges from two to 35, so the local comparison is nontrivial rather than an automatically scalar Gram. At \(\tau=1/2\), the exact soft diagonal numerators range from 192,557,056 to 807,744,001 over denominator 16,777,216 and satisfy the analytic bounds. Three such components joined by six proper external rows give a connected actual cubic NAE source with 42 variables and rows, and the literal kernel autarky removes 24 variables and all 36 internal rows, leaving six external rows. The fixed replay also includes the separate product-Gram pinned and connector controls in the companion proof. These are ordinary constructed data, not raw high-girth stock.

The global goal remains the unresolved acquisition of sufficiently effective autarkies or well-conditioned component comparisons on arbitrary gap-certified sources. These results supply exact and quantitative positive retractions when those measured mechanisms are present, without requiring a universal low global cycle-sign rank.
