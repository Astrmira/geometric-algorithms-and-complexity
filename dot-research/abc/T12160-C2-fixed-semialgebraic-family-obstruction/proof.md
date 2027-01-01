# C2: no fixed-complexity semialgebraic family can carry the accumulating hard line-strip geometry into R³

This removes the bounded rational-degree and analytic-parameter-trajectory hypotheses of 214–215 in favor of one fixed semialgebraic family of maps, with arbitrary parameters at every sample size. The new mechanism is that dense finite hit-and-neighbor traces give a first-order semialgebraic **approximate incidence** property. Quantifier elimination and curve selection then produce a single degeneration trajectory satisfying this property at all arbitrarily small scales. A generic local algebraic-root argument (complex covering/finite monodromy and pole removal) turns the coordinate functions on that trajectory into a jointly meromorphic analytic map after finite ramification, on an actual open patch of the source incidence slab. The analytic moving-frame and double-hyperplane dimension obstruction now apply. This excludes any constant semialgebraic descriptive complexity even with arbitrary real coefficients or discontinuous piecewise algebraic maps; it still does not rule out increasingly complex finite assignments, and free C2 remains open.

## 1. Statement

Consider the planar source line grids and the hard exact retained half-grids of main Chapter10 as strengthened in 214 §4 (blob d94d71f6f0089299f1083c983991a5fa4ecf7450f41cf633ed0c5f3a625dc197). At each size k rows, M=2^{4k} columns, normalized source points (x,y)=(i/(k−1),j/M), and integer line queries \(j=bi+c\), source parameters \((B,C)=(b(k-1)/M,c/M)\). The retained grids may be chosen to satisfy simultaneously the source logarithmically hard line property and the uniform dense-good-row triplet property proved in 214: for every target (B,C) in a fixed interior compact query box, a single approximating actual line query has a set of rows becoming dense in the source interval, with its selected retained lattice label and both excluded immediate neighbors also retained.

Let \(\mathcal P\) be any fixed semialgebraic parameter set of finite dimension, and
\[
                         P:\mathcal P\times G\dashrightarrow\mathbb R^3
\]
any fixed **semialgebraic family** of possibly partially defined maps of a source neighborhood \(G⊂\mathbb R^2\). This means its graph is a fixed semialgebraic set, with at most one output for each parameter and source point in its domain. No continuity, differentiability, analytic form, uniform coordinate coefficient bound or uniform bound on the parameters is assumed. Any family described by a uniformly bounded number and degrees of polynomial equalities/inequalities (allowing bounded quantified auxiliary variables) fits this model after choosing a subsequence of Boolean patterns and treating polynomial coefficients as real parameters; uniqueness of outputs is itself a semialgebraic restriction on parameters. The complexity must be fixed independently of grid size.

Then along no unbounded sequence of these hard retained grids can there be parameters \(a_N∈\mathcal P\) such that each grid label is mapped to a defined physical site and every underlying line query trace is represented exactly by an actual ordinary ball in R³ on the mapped retained labels. True closed or open ball conventions are both allowed; all physical centers/radii and parameters may vary arbitrarily, unboundedly and nonanalytically with N. If the full prefix-child bank were realized, restriction to one identical child representative and empty-prefix queries would yield the same obstruction.

More generally the proof applies in any source dimension m to the narrow hyperplane-strip approximation condition in 214. For a fixed semialgebraic mapping family into R^d it requires
\[
                              d+2\ge \binom{m+2}{2}.
\]
The dimension is sharp for this source approximation model by 214's genuine exact affine-row construction. No general lower bound on arbitrary finite spatial representations of a line incidence bank is inferred.

## 2. Turn the finite sign realizations into a semialgebraic approximate incidence condition

We keep the source coordinates explicit. Let \(X_0\subset(0,1)\) be a closed interval with interior and \(U_0\) a compact rectangular line-parameter box with interior, strictly within the source normalized query domain, such that all \((x,Bx+C)\) for x∈X₀, (B,C)∈U₀ are strictly interior to G and the unit source square. For the general m-dimensional version use an (m−1)-dimensional compact x-box and m-dimensional query box. Shrink source boxes if needed to leave room for nearby triplets.

For \(a∈\mathcal P\) and \(0<\delta<1\), define \(\Phi(a,\delta)\) by the following exact predicate:
for **every** target query \((b,c)∈U_0\) there exists one actual ball with center z∈R^d and radius r>0 such that for **every** \(x∈X_0\) there exist
\[
    x', y_-<y_0<y_+,\quad \|x'-x\|<\delta,\quad
                         |y_j-(b\cdot x'+c)|<\delta\quad(j=-,0,+),
\]
all in the source domain, with the three physical images defined at parameter a, and their actual ball powers satisfying
\[
 \begin{cases}
   |P(a,x',y_0)-z|²-r²<0,\\
   |P(a,x',y_-)-z|²-r²≥0,\quad
   |P(a,x',y_+)-z|²-r²≥0
 \end{cases}                                                     \tag{1}
\]
for open traces, or the middle sign ≤0 and the two neighbors >0 for closed traces. The same ball must work for every x of that target query. If the original embedding convention allows varying ball boundary rules, one may take for each query the union of the two sign conventions in this predicate; after a sequence extraction one convention repeats, and the interior-minimum argument works for both. The norm/closeness inequalities and the graph membership of the defined physical outputs can be expressed with polynomial equalities/inequalities and auxiliary variables.

By Tarski–Seidenberg quantifier elimination over the real closed field, this is a **semialgebraic predicate** in the finite-dimensional parameter a and scalar δ; it involves only a fixed finite formula independent of grid size. We use the exact classical continuous semialgebraic curve-selection lemma below (e.g. Bochnak–Coste–Roy, Real Algebraic Geometry, §2.5; a statement and quantitative refinement appear in Basu and Mohammad-Nezhad, *Improved effective Łojasiewicz inequality and applications*, Section 4, https://doi.org/10.1017/fms.2024.66 and its effective quantifier elimination discussion). The argument here does not require any quantitative complexity bounds from those theorems.

If a finite retained grid from 214 is realized by this map at parameter \(a_N\), then \(\Phi(a_N,\delta_N)\) holds for a deterministic error \(\delta_N\to0\). Indeed for each real target query in U₀ choose an approximating available lattice slope and intercept. By 214's same-query dense good-row property, one common shifted intercept gives a real lattice line whose retained good-row mesh has maximal gap \(O(\ln k/k)\), with all its required neighbor labels. Uniformly over target queries, the normalized slope and intercept errors are \(O(k/M+\ln M/M)\), and the immediate neighbor y-spacing is 1/M. They remain in the original open source square for sufficiently large k. For each x∈X₀ take a nearby good row of that **same** physical witness ball; its selected label and the two excluded retained neighbors witness (1). Taking a sufficiently large constant times these errors and mesh width gives a single \(\delta_N\to0\) for the universal predicate, regardless of map parameter, ball margins, or physical site placement. This transfer uses the exact retained finite labels, not a presumed continuous extension of their traces.

Let \(S=\{(a,\delta):a\in\mathcal P,\ \delta>0,\ \Phi(a,\delta)\}\) be the semialgebraic feasible set. If the claimed finite realizations exist along an unbounded size sequence, S contains a sequence with δ→0. Compactify parameter coordinates semialgebraically, e.g. \(a_j\mapsto a_j/(1+|a_j|)\), a bijection to (-1,1) with semialgebraic inverse. Its transformed S has a closure point \((u_*,0)\) in the compact parameter cube times the δ-axis. Since δ>0 on S, curve selection supplies a continuous semialgebraic arc in S tending to this point. Inverting the parameter compactification gives a trajectory
\[
                 t\mapsto(a(t),\delta(t)),\qquad
         t>0,\quad \Phi(a(t),\delta(t)),\quad \delta(t)\to0         \tag{2}
\]
of actual finite parameters, possibly unbounded as \(t\to0\). We have not asserted that the original discrete parameter choices followed this arc; semialgebraic selection produces a new trajectory preserving the **approximate incidence predicate**, which is all needed for the contradiction. The original parameters can have followed an arbitrary path.

## 3. A genuine product patch in the swept source region

The coordinate functions \(f_j(t,p)=P_j(a(t),p)\) of the partial physical map are semialgebraic on their common domain in \((t,p)\): graph composition with the semialgebraic arc and projection preserve semialgebraicity, with uniqueness at defined inputs. The domain itself is semialgebraic.

We need a source open patch on which these functions are actually defined for all sufficiently small t, not merely at the chosen finite labels. Work in the nonempty open **incidence slab**
\[
      \Omega=\{(x,y):x\in\operatorname{int}X_0,\ 
                    y=b\cdot x+c\text{ for some }(b,c)\in
                                      \operatorname{int}U_0\}.
\]
It is open because the intercept c can vary in an open interval, and is inside G by choice. By (2), for every point \(p=(x,y)\in\Omega\), using any such target query through p, at every sufficiently small t there are defined source points arbitrarily close to p: (1) supplies the selected triplet point at distance \(O(\delta(t))\) (with a constant from bounded target slopes). Hence no open subpatch of Ω can be permanently outside the map domain as t→0.

We use this tiny sign-stabilization fact twice. If E⊂(0,t₀)×Ω is semialgebraic, express it by a finite Boolean combination of polynomial sign tests \(Q(t,p)\). Discard identically zero polynomials (their signs are fixed). Each nonzero polynomial factors as
\[
                   Q(t,p)=t^e(Q_0(p)+t Q_1(t,p))
\]
where Q₀ is a nonzero polynomial. The finitely many corresponding Q₀ zero sets cannot cover any open subset of Ω. At a point outside all those zero sets, choose a small open p-ball with compact closure where their leading signs stay constant and strictly away from zero. For sufficiently small positive t the signs of all Q equal the fixed leading signs throughout that ball (by uniform convergence on its closure). Thus membership in E is constant on a product \((0,t_1)\times\Omega'\) with \(\Omega'\) a nonempty small p-patch in any chosen open part of Ω. The argument holds jointly for finitely many semialgebraic sets.

Apply this to the domain of f. Constant absence on a product patch contradicts the preceding density consequence of Φ; choose a fixed point in the interior of the absent patch and sufficiently small δ so its required nearby defined point must lie inside. Therefore there is a product \((0,t_1)\times\Omega'\) wholly in the domain, with \(\Omega'\) nonempty open and contained in the actual incidence slab. We may subsequently shrink this patch arbitrarily to smaller nonempty open balls; it remains inside Ω and defined.

## 4. Generic semialgebraic coordinate branches become jointly meromorphic analytic after ramification

Here is a local algebraic-analytic lemma sufficient for the proof, included explicitly to avoid assuming regularity of a semialgebraic map at a singular degeneration: let f(t,p) be a real semialgebraic scalar function defined for \(0<t<t_1\), \(p∈\Omega'\), an open real patch of any fixed dimension. Then there exist a smaller nonempty real p-patch, positive integers q and \(L\) (L may be zero), and a jointly real-analytic function H(s,p) defined across s=0 there, such that
\[
                             f(s^q,p)=s^{-L} H(s,p)               \tag{3}
\]
for sufficiently small positive s and every p in that patch.

### 4a. Polynomial equation and generic discriminant chart

The graph of this function is a finite Boolean combination of sign tests on polynomials in \((t,p,z)\). It has empty interior since z is single-valued. At any of its points, at least one of the nonzero defining polynomials must vanish; otherwise all nontrivial polynomial signs stay fixed on a neighborhood, giving an open neighborhood in the graph. Thus the product Q of the nonzero defining polynomials vanishes on the whole graph. Identically zero polynomials are not included; all nonzero constants are harmless factors.

Factor Q into irreducibles over the real polynomial ring. Remove factors independent of z and repeated factors among the remaining ones. Some z-dependent factor must exist because the original graph projects onto a real open product, and a nonzero polynomial only in t,p cannot vanish on that product. The resulting polynomial \(P(t,p,z)\) of positive z-degree is squarefree over \(\mathbb R(t,p)\) (equivalently take the squarefree part there and clear denominators). Its z-leading coefficient and its z-discriminant are nonzero polynomials in t,p, with degree-one case discriminant nonzero as usual. Any denominators cleared, and all removed independent factors, may be included as finitely many additional nonzero polynomials in t,p. On their nonzero locus f satisfies P(t,p,f)=0.

For each of these finitely many nonzero polynomials write its lowest t-order coefficient as a nonzero polynomial of p. Choose a real point p_* in the present open source patch where none of these coefficient polynomials vanishes. Such a point exists because a finite union of zero sets of nonzero real polynomials has empty interior. Complexify p in a small polydisc \(\mathcal B\subset\mathbb C^m\) around this real point, with a slightly smaller closed polydisc where these leading coefficient functions are bounded away from zero. After taking |t| sufficiently small, each relevant polynomial factors as its fixed power of t times a holomorphic nonvanishing factor, uniformly over p in \(\mathcal B\) (shrink the polydisc if needed). Thus for every complex t with \(0<|t|<\eta\) and p∈\(\mathcal B\), P has its same positive degree d_z and d_z distinct complex roots, and all removed factors are nonzero. This addresses possible identically vanishing leading coefficients at nongeneric p by choosing an actual smaller open patch, not a formal assumption of uniform invertibility.

### 4b. Finite monodromy and removable poles

Over the product of the punctured complex t-disc and the simply connected p-polydisc, the set of roots of P is a finite **unramified covering** of degree \(d_z\). Indeed distinct roots and the holomorphic implicit function theorem give local holomorphic root branches, and the constant degree and nonvanishing leading coefficient ensure exactly this finite number everywhere. The product base has fundamental group \(\mathbb Z\) (only the loop around t=0). Its monodromy on the finite set of roots is one permutation. Choose q a positive multiple of its finite order; pulling back by \(t=s^q\) makes this monodromy trivial. The pullback covering splits into single-valued holomorphic branches \(\zeta_1(s,p),\ldots,\zeta_{d_z}(s,p)\) on the punctured s-disc times \(\mathcal B\).

We check explicitly that at \(s=0\) these have at most poles, not arbitrary essential singularities. The leading coefficient factors \(t^e U(t,p)\), with U bounded away from zero on a smaller complex product; all other polynomial coefficients are bounded there. After normalizing to a monic polynomial, Cauchy's elementary bound for its roots is therefore \(|\zeta_j(s,p)|≤K(1+|s|^{-qe})\), uniformly in p on a smaller closed polydisc. Multiply every branch by \(s^L\) for L large enough, e.g. qe when e≥0. The resulting functions are bounded holomorphic on the punctured product. They extend holomorphically across s=0 jointly in p: their Laurent coefficients in s, given by the Cauchy contour integrals, are holomorphic in p; uniform boundedness forces every negative-order coefficient to vanish on sending the circle radius to zero, and the nonnegative series converges normally on smaller discs and p-polydiscs. This is the elementary removable-singularity argument with parameters. Thus all algebraic roots have the form \(s^{-L}H_j(s,p)\) with H_j jointly holomorphic through s=0 on the smaller complex chart.

### 4c. The actual semialgebraic branch is one of the analytic branches on a product

For positive real s and real p in that small patch, P has real coefficients and distinct roots. The number of real roots is constant on the connected real product (a nonreal conjugate pair cannot enter/leave the real set without colliding); each real branch is locally analytic and its order among the real roots cannot change. We may label them by their increasing real values. Every ordered real root has a semialgebraic graph, since being a root with precisely a specified number of distinct smaller real roots is a first-order polynomial condition. The sets where \(f(s^q,p)\) equals each such ordered root are therefore finitely many semialgebraic sets partitioning the actual defined product. The earlier lowest-order sign-stabilization argument applied to those sets supplies a smaller nonempty real p-patch and small positive s-interval on whose product **one fixed ordered root** is selected throughout. On that product the ordered root is one of the already constructed holomorphic branches (the order and real status are locally constant and there are no collisions). Its extension \(s^L\zeta_j\) is real analytic on the real chart through zero: nonreal conjugation agrees on the real product and hence on the analytic germ. This proves (3).

Apply the lemma successively to each of the finitely many physical coordinate functions f_j(t,p), shrinking the real p-patch and reparametrizing further by finite positive integer powers if necessary. An earlier meromorphic-analytic extension remains such after a further power substitution and restriction. At the end, multiplying by a common power \(s^L\) (increase to the largest pole order) gives a **jointly real-analytic numerator vector** \(A(s,p)\) with
\[
                  P(a(t(s)),p)=\frac{A(s,p)}{s^L}
                 \quad\text{for }0<s<s_1,\ p\in\Omega'' ,
\]
where \(\Omega''\) is still a nonempty open subset of the actual incidence slab Ω. The map is defined there and the denominator is nonzero for every positive s. No assertion about globally selecting the same algebraic branch outside this small patch was needed.

## 5. Apply the analytic moving-frame obstruction inside the actual incidence slab

Let \(p_0=(x_0,y_0)\in\Omega''\). By the definition of Ω, there is a target query \((b_0,c_0)\in\operatorname{int} U_0\) such that \(y_0=b_0\cdot x_0+c_0\), with \(x_0∈\operatorname{int} X_0\). Choose smaller nonempty open boxes of x and of (b,c), centered there, whose entire line incidence patch has compact closure in \(\Omega''\) (by continuity of \(b\cdot x+c\)). These boxes can be taken with room inside X₀,U₀. Since \(\delta(t(s))\to0\), for all sufficiently small positive s, all triplets supplied by Φ for these targets lie inside this very patch. Thus no generic chart outside the incidence region has been used. The quantifier from Φ remains exactly the one needed: one actual ball per query, with all its hit/excluded neighboring triplets dense in these rows as s→0.

On this patch all the physical query powers, after multiplication by \(s^{2L}>0\), are functions in the span of the d+2 **jointly analytic** label functions
\[
                 s^{2L},\quad s^L A_1(s,p),\ldots,s^L A_d(s,p),
                              \quad \sum_j A_j(s,p)^2 .
\]
The coefficients of ordinary sphere power remain arbitrary real query values, possibly divergent with s. This is the exact homogeneous power identity of 214–215. The analytic moving-frame lemma 215 now gives an independent limiting analytic basis of dimension ≤d+2 for those true sign powers, again with no uniform coefficient control or actual center/radius bound. Normalize query coefficients in that basis as in 215; the true sign-sandwich of Φ along the same approximating query yields a nonzero limiting analytic function with value and y derivative both zero along every hyperplane of the smaller still-open query family. By the double-hyperplane dimension lemma 214, its analytic function space must have dimension at least \(\binom{m+2}{2}\). For m=2,d=3 the required dimension is six but available at most five, contradiction.

Equivalently, for each fixed semialgebraic family in dimension below the bound and each fixed interior source/query box, the feasible predicate has a strictly positive infimum of its accuracy parameter δ (or is empty): otherwise curve selection would give the contradicted trajectory. This gap is uniform over all its real parameters, but no effective lower value is claimed. This excludes the sequence of feasible parameters whose existence would have followed from the finite hard grid realizations. The proof permits any arbitrary size-dependent parameters, root branch switching away from the generic patch, poles and degeneracies. In particular the obstruction is not confined to the arbitrary analytic path originally provided by a model: curve selection itself generated a new path preserving the **approximate line-triplet predicate**, with its quantifier order unchanged. At no point did we assume a continuum exact line tracing map, and at no point did we replace a physical ball incidence by a mathematical shape that changes the sign on the actual finite labels.

## 6. Scope and controls

This result covers a fixed semialgebraic graph family, which may include arbitrary many real parameters **of a fixed finite count** and fixed Boolean/quantifier structure, uniform bounded-degree algebraic relations, piecewise algebraic functions with a fixed number of pieces, root-valued functions with arbitrary branches chosen semialgebraically, and arbitrary coefficient blowups. It does not cover descriptions whose number/degrees of defining polynomials or parameter dimension grows with N, nor arbitrary non-semialgebraic analytic families varying along nonanalytic parameter paths. It does not cover arbitrary unrelated high-bit or low-bit finite coordinate assignments. The original free C2 logarithmic-bit hard net remains open, though this rules out a broad and natural exact line-prefix downgrade architecture even with unlimited real precision.

The proof uses only usual quantifier elimination and curve selection in semialgebraic geometry, elementary complex analytic covering and removable singularities, and the separately proved 214/215 function-space obstructions. Native controls check algebraic ramification and pole removal on explicit fixed semialgebraic coordinate branches, leading-t sign stabilization on generic patches, and simple compact parameter-to-trajectory consistency, rather than suggesting numerical evidence for the general analytic covering or the RCF theorem.
