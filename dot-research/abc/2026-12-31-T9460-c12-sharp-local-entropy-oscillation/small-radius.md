# Exact leading entropy coefficient for the small-radius part of the ball family

This scoped theorem gives the coefficient-one bound conjectured in 91 for the physically local-radius queries. It uses the prior sharp ordinary spatial ball upper in main 09-switch, plus ordinary partition translation. The large-radius/nonlocal part remains open at that exact coefficient. The order-linear unrestricted bound is prior main 67 and alternative proof 92.

## Statement

Let μ_R be any probability supported in the fixed root cube of R³, possibly varying with R (in particular the uniform counting law of any finite labeled stock). Let \(\mathcal B_R\) consist only of ordinary open balls of radius at most b_R, where
\[
 b_R\le R^{-1/3+o(1)}\quad(R\to\infty).
\]
Let \(J_R=\lfloor\log_2R/3\rfloor\), write \(H_{J_R}(\mu_R)\) for the occupied-cell Shannon entropy on the standard untranslated grid, and let \(H_{\rm small}(\mu_R,R)\) be the minimum number of actual support points hitting every range in this family of μ_R-mass at least 1/R. Then
\[
 H_{\rm small}(\mu_R,R)
 \le R\left[(\ln R-H_{J_R}(\mu_R))_+ +o(\ln R)\right]
 \tag{1}
\]
uniformly over the laws, with the o-term dependent on the specified radius envelope and dimension. The same assertion holds for finite actual-label k-nets, \(R=N/k\). Thus for a single compact law, with lower entropy dimension \(\underline d_E\), the leading logarithmic coefficient of this small-radius family is at most exactly \(1-\underline d_E/3\). The statement does not constrain the radii of balls in the general entropy lower examples or prove the same coefficient for all ordinary balls.

More generally, whenever the sharp universal ball coefficient of a fixed dimension is b (main thm:profile uses \(b=\lfloor(d+1)/2\rfloor-1\) for d≥3), the same proof gives b times the entropy deficit with radius envelope \(R^{-1/d+o(1)}\). We detail d=3.

## Proof

Choose a spatial cell side h_R≥R^−1/3 with \(h_R/b_R\to\infty\) and \(\ln h_R=-(\ln R)/3+o(\ln R)\). Such a choice is possible by the prescribed envelope, e.g. take the greater of R^−1/3 and b_R and multiply by \(\exp(\sqrt{\ln R})\). All these h_R tend to zero. Randomly translate the axis-aligned grid of side h_R by a vector uniform on a full period cube of that side. For every fixed point x, the probability it is within coordinate distance \(2b_R\) of some grid-wall hyperplane is at most \(12b_R/h_R\), union-bounding the three coordinate directions (for large R the thin widths fit one period). By Fubini, there is a translation for which the entire boundary collar A has μ_R-mass p_R≤\(12b_R/h_R=o(1)\). Use half-open cell ownership; A includes all exact boundaries, so the good complement is safely inside its own cell.

An actual ball B of radius at most b_R that contains any support point x outside A is contained in the **interior** of x's grid cell: for every y in its closure, \(|y-x|\le2b_R\), while x has coordinate distance strictly greater than \(2b_R\) from each wall. If a required heavy ball is not of this kind, all its support hits are in A, so a net for that restricted mass at absolute threshold 1/R suffices. The ordinary bounded-VC bound costs \(O(p_R R\ln(2+p_R R))=o(R\ln R)\) for the latter tail, or no cost if p_R<1/R.

For every grid cell Q of mass p_Q≥1/R, take a net of the whole conditional law in Q for ordinary balls at inverse mass \(R_Q=R p_Q\). Because a required non-tail ball lies wholly in one cell, its absolute threshold is the original 1/R and no division across cells or repeated local-radius scales is necessary. The sharp universal bound \(F(1/L)=(1+o(1))L\ln L\) from main 09-switch, thm:profile b=1, transfers to arbitrary compact support laws as in 88 Section 6 (sample a sufficiently large relative approximation, use the finite sharp upper with slight relative threshold decrease, map selected labels back; strictly perturb coincident labels only within the finite approximation). The same finite argument applies directly to the original finite-label variant.

To sum with its leading constant, fix a large L₀. Cells with \(R_Q<L₀\) cost \(O_{L_0}(R_Q)\) each by the generic bound, and since \(\sum p_Q=1\), their total is \(O_{L_0}(R)=o_{L_0}(R\ln R)\). On the other cells the bound is at most \((1+o_{L_0}(1))R_Q\ln R_Q\), uniformly for \(R_Q\ge L_0\) by the universal leading sharp asymptotic. The sum of the positive log portions is
\[
 \sum_{p_Q\ge1/R}p_Q\ln(Rp_Q)
 =\ln R-H_{\rm shifted,h_R}
     +\sum_{p_Q<1/R}p_Q\ln(1/(Rp_Q)).
\]
The last summand is O(1) because there are \(O(h_R^{-3})=O(R)\) relevant cells and each term is at most \(1/(eR)\), regardless of the law. This also ensures the preceding entropy difference cannot make the positive sum negative beyond a bounded correction.

Finally \(|\ln(h_R2^{J_R})|=o(\ln R)\). Comparing the shifted coarse grid with the standard depth-J_R grid, each coarse cell intersects at most \(C(1+h_R 2^{J_R})^3=\exp(o(\ln R))\) finer cells, and the converse has a bounded multiplicity (since h_R≥R^−1/3 and the fine side is comparable to R^−1/3). The joint-partition conditional entropy bound therefore gives
\(H_{\rm shifted,h_R}\ge H_{J_R}(\mu_R)-o(\ln R)\)
uniformly in both translation and law. Sum the cell nets and the collar repair, let R tend to infinity, then L₀ tend to infinity (or choose it sufficiently slowly). This proves (1). All selected points can be sampled from the actual corresponding restricted measures; finite local threshold is exactly the original integer k, not k divided by an arbitrary number of cells.

## A matching fixed-law example for every entropy deficit in this small-radius regime

This is not required for the upper, but if one permits a fixed law that depends on the radius-envelope choice, the zero-entropy maximal-hard law can be put in arbitrarily small nested actual balls with all witnesses at the relevant sparse scales of diameter much smaller than \(R^{-1/3}\). Here one need not preserve a fixed radius or a fixed cylinder. Start from main's sharp finite ordinary-ball lower F(1/L)∼L ln L for large local inverse mass L. At an infinite nested generation with P previous equally weighted parent components, choose local bank size/base inverse ratio L so large that ln L≫ln P, as in 78. Strictify every designated lower witness and choose a similarity placing the **entire** finite bank and all whole witness balls inside each parent, at diameter at most \\((PL)^{-2}\\) (or any desired smaller positive bound, in particular the prescribed radius envelope at the designated mass scale). This is permitted because queries are free radii. Choose the child containers so that all bank strict signs persist and components are separated, and if necessary place each whole bank in an even smaller common neighborhood of its parent center to enforce zero upper entropy dimension by the sibling-cluster caps of 82. Uniform child masses preserve the local lower exactly, independently in each parent. At inverse mass R_h=PL the total lower is \((1-o(1))R_h\ln R_h\), and all its actual witness radii are at most \(R_h^{-2}\), hence below the required R_h^−1/3 scale. Chernoff/Borel–Cantelli gives the same leading iid lower on chosen sufficiently large deterministic prefixes, as before. If a positive prescribed radius envelope is arbitrarily discontinuous, choose the relevant deterministic N,k from the already fixed slot masses and Chernoff requirement before choosing the similarity, and shrink the witnesses also below the envelope at the actual ratio N/k. All input finite lower bounds and strictifications are standard main results; this construction differs from the common-cylinder bounded-radius version in that local radii are explicitly allowed to shrink.

Mix this zero-entropy hard law with a far-away uniform 3D cube of mass 1−p as in 91. At global inverse mass R=R_h/p, the hard witnesses still have radii \(o(R^{-1/3})\), and their net lower gives coefficient p. For a prescribed positive radius envelope, prepare this p-specific hard law with witnesses already shrunk below that envelope at the designated global R (and the chosen deterministic empirical ratios if desired). Entropy dimension is \(3(1-p)\). Equation (1) gives the equal leading upper for the small-radius family. The same equality examples therefore work for this restricted-radius sharp principle, with all lower actual balls physically contained in their tiny independent parents. This does not give a common law attaining full-log at every intermediate mass scale; the hard scales are sparse.

## Scope

The proof is a sharp-coefficient localization relying on query radius and ordinary physical partition placement; it is a refinement of, not a replacement for, the prior order bound of main 67. It uses the prior sharp finite profile, rather than claiming a new general sharp ε-net theorem. The open exact-coefficient problem for queries of radii substantially larger than the occupied mesh scale remains precisely outside this localization argument.
