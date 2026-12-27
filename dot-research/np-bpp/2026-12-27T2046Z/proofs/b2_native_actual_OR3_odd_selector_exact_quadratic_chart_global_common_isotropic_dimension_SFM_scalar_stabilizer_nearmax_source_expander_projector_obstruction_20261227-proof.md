# Exact actual OR3 selector quadratic chart: global isotropic dimension and scalar/near-scalar stabilizer obstructions
2026-12-27 | B4 | Pure mathematics | Method boundary for the nonlinear chart acquisition route

Every proper OR3 source admits a natural exact quadratic Boolean chart by adding an odd clause-selector triple. This is not a hidden semantic recognition assumption. We determine its maximum common-isotropic dimension by a genuine submodular optimization on the original source, prove that the two obvious isotropic Jacobian images have scalar right-stabilizer on a connected source, and strengthen this to near-maximal isotropic spaces on actual source expanders. These identify a concrete limitation of automatically selecting a large isotropic space and then looking for independent small column blocks. They do not rule out other isotropic spaces, exact consistency methods in rank-deficient fibers, other source compilers, or arbitrary source algorithms.

## 1. Exact quadratic chart for every proper OR3 source

Let the actual proper source have n original Boolean truth variables x_v and m actual ternary clause rows r, each on three distinct original variables \(v_{r,1},v_{r,2},v_{r,3}\) with arbitrary signs. Use \(\ell_{r,j}(x)\in\mathbb F_2\) for its actual literal truth, an affine function of its own x_v with nonzero linear coefficient one. No assumption on signs, pairs shared between different clauses, or high girth is needed here. For connected-incidence claims assume every original variable has an incidence.

For each physical clause add independent selector bits \(s_{r,1},s_{r,2},s_{r,3}\) with the exact odd constraint
\[
 s_{r,1}+s_{r,2}+s_{r,3}=1,
 \qquad s_{r,j}(1+\ell_{r,j}(x))=0\quad(j=1,2,3).
\]
These equations are over GF2. If the actual original clause is satisfied, choose a single actual true literal as selector, giving the required equations. Conversely an odd selector is nonempty, and a selected literal must be actually true by its product equation, so the original clause is satisfied. Choices in different clauses are independent conditional on x. Allowing all three selectors one is harmless, since in that case all three literals must be true. Thus the original exact SAT predicate is precisely the projection of this quadratic chart; no true target is removed and any chart solution gives a real original satisfying word.

Eliminate \(s_{r,3}=1+s_{r,1}+s_{r,2}\) and let \(t_{r,1},t_{r,2}\) be the two free selector coordinates for that clause. The total free chart dimension is \(d=n+2m\). Define selector TANGENT covectors \(\phi_{r,1}=t_{r,1}\), \(\phi_{r,2}=t_{r,2}\), \(\phi_{r,3}=t_{r,1}+t_{r,2}\) on the selector tangent (the constant in s3 must be omitted from tangent notation, while kept in the actual polynomial). All three product equations per actual row are independent in their polynomial function span: row j=1 has its own bilinear monomial \(t_{r,1}x_{v_{r,1}}\), row j=2 its \(t_{r,2}x_{v_{r,2}}\), row j=3 its \(t_{r,1}x_{v_{r,3}}\). These are nonzero coefficient monomials unique to the respective equation because the three variables in a proper clause are distinct and every clause has its own local selector coordinates. Thus the actual nonlinear obstruction span has dimension 3m; one cannot discard those rows by ordinary polynomial-span Gaussian elimination.

The polar form of each actual product equation at occurrence (r,j), using the truth tangent coordinate \(\xi_v\) and selector tangent form \(\phi_{r,j}\), is exactly the alternating bilinear form
\[
 B_{r,j}(u,v)=
     \xi_{v_{r,j}}(u)\phi_{r,j}(v)
     +\phi_{r,j}(u)\xi_{v_{r,j}}(v).
\]
This holds independently of the original literal sign and odd-selector affine constant, because polar forms eliminate affine terms.

## 2. EXACT global maximum common-isotropic dimension by actual submodular minimization

Let S be ANY common isotropic space for all these actual polar forms, in the full n+2m-dimensional tangent. Define an actual truth-variable subset
\[
 X=\{v:\xi_v|_S\ne0\}
\]
of variables with a nonzero truth readout on S. Vanishing of the displayed wedge of two linear forms on S says the two restricted covectors are linearly dependent. In particular if v∈X then \(\phi_{r,j}|_S\) is either zero or the same nonzero \(\xi_v|_S\) for EVERY occurrence r,j of that variable (the only two scalars over GF2).

Project S onto its truth-coordinate part. Its projected dimension is at most |X|. The kernel of that projection is a pure selector tangent subspace. On it every selector covector \(\phi_{r,j}\) at an occurrence of a variable in X is zero: this follows from the restricted-covector conclusion above and the vanishing truth coordinates in that kernel. For an actual proper clause with \(k=|\{v_{r,1},v_{r,2},v_{r,3}\}\cap X|\), its two selector tangent bits are constrained to vanish on k of its three distinct nonzero selector covectors. Any two of those three covectors are independent, and the third is their sum, so their rank is \(\min(2,k)\). The possible kernel contribution from this clause has dimension at most \(2-\min(2,k)=\max(0,2-k)\). Selector constraints for distinct clauses live on distinct original local tangent coordinates. Summing gives the exact upper bound
\[
 \dim S\le f(X):=|X|+\sum_{r=1}^m(2-|r\cap X|)_+ .
\]

Conversely EVERY actual subset X attains this bound by a genuine common-isotropic tangent space: take the direct sum of the independent truth-coordinate axes for X and the pure selector subspace with \(\phi_{r,j}=0\) at every occurrence of a variable in X. Its truth projection has dimension |X|, and its selector part gives exactly the stated sum by independent clauses. Each actual polar form vanishes there, because at every occurrence either the corresponding truth coordinate is zero on the space (v outside X), or the corresponding selector covector is zero (v in X). So the maximum common-isotropic dimension over all possible S is PRECISELY
\[
 \max_{X\subseteq[n]} f(X)
 =2m-\min_{X\subseteq[n]}
       \left(\sum_r\min(2,|r\cap X|)-|X|\right).
\]
The minimization is an actual submodular set-function minimization: for each original clause the truncated cardinality \(\min(2,|r\cap X|)\) has nonincreasing marginal contribution under inclusion, and subtracting the modular |X| preserves submodularity. It has a polynomial-time exact evaluation oracle and standard polynomial-time submodular minimization yields its exact minimum and minimizing set X. The preceding explicit direct-sum construction then reconstructs a genuine max-dimensional common isotropic space. This is not merely a weak general isotropic greedy guarantee.

### Exact-five consequence

For a proper exact-five source, \(\sum_r |r\cap X|=5|X|\) by actual physical incidence degree (no sign balance needed). For k∈{0,1,2,3}, \(\min(2,k)\ge(2/3)k\). Thus
\[
 \dim S\le2m+|X|-(2/3)5|X|=2m-\frac73|X|.
\]
The pure selector tangent (X empty) has dimension 2m and is common isotropic. Every maximum-dimensional common isotropic space must have X empty, so is that ENTIRE pure-selector subspace: it is the UNIQUE maximum-dimensional space. More generally if \(\dim S\ge2m-\Delta\), at most \(3\Delta/7\) actual truth variables have nonzero readouts on it. This is a sharp real structural restriction on near-maximum isotropic choices, not a probability statement. In this exact SAT chart, maximizing the isotropic dimension deterministically leaves all original truth variables on the control side. We next show why its obvious resulting pencil is structurally unfriendly to the preceding independent-column/block acquisition.

## 3. Natural selector space and natural truth space: scalar stabilizer

For any common isotropic S, the actual Jacobian image variation is the image of the polar map
\[
 \mathcal M(u)_{r,j}(s)=B_{r,j}(u,s),\qquad s\in S.
\]
One may take u over the whole original tangent, rather than a chosen complement, since it vanishes when both arguments are in S. Its actual right-stabilizer is the unital algebra
\[
 \mathcal A=\{T\in\operatorname{End}(S):\mathcal M(u)T\in V
      \text{ for all }u\},\quad V=\operatorname{im}\mathcal M.
\]
Here rows act as covectors on S; matrix multiplication means actual right action on the fiber column coordinates.

### 3.1. Pure selector isotropic space

Take the natural S of dimension 2m containing only selector directions (the unique maximum for exact5). All \(\xi_v|_S=0\), and the occurrence row of a Jacobian variation is simply the control truth value times \(\phi_{r,j}\). For each actual original truth variable v, a unit truth-control variation gives a matrix M_v having nonzero rows exactly at that variable's actual occurrences, with the corresponding \(\phi_{r,j}\) as row vector. The matrices M_v have disjoint actual row supports, with each nonzero for an occurring variable. They are independent and span V, hence \(\dim V=n\).

For any T∈\(\mathcal A\), multiplying M_v on the right cannot create nonzero rows at another variable's physical occurrences. Since V is the span of the disjoint-support M_v, there is a scalar \(\lambda_v\in\mathbb F_2\) with
\[
 M_vT=\lambda_v M_v.
\]
Thus at every actual occurrence, \(\phi_{r,j}T=\lambda_{v_{r,j}}\phi_{r,j}\). Within each clause the first two selector covectors are independent and the third is their sum. Applying T to that relation forces the three occurrence eigenvalues equal in that clause. If the actual source variable-clause incidence graph is connected, these equalities propagate to one common scalar \(\lambda\) for all original variables. The first two selector covectors of every clause form the selector coordinate dual basis, so T acts everywhere as \(\lambda I\). Thus
\[
 \mathcal A=\mathbb F_2 I
\]
exactly. It has no nontrivial idempotent for dimension>1, so no genuine independent projector block decomposition of V into multiple column spaces via this stability criterion. The previous right-stabilizer rank-one acquisition gives no separated one-dimensional columns, hence its exceptional width b=2m.

On exact5, every M_v has rank exactly 5: its five nonzero occurrence row vectors are supported in five different clause selector blocks (proper clauses contain v only once), are nonzero, and are independent. Even if different clauses share variables, these literal selector coordinates are distinct. Every nonzero variation from the span contains all the rows of at least one M_v (there is no cross-variable row cancellation), hence rank>=5. In particular V contains NO nonzero rank-one matrix. Any variation supported on a single column, under ANY basis of the same S, has rank<=1; all independent-column variation spaces of the earlier image decomposition are therefore zero, with unavoidable coupled residual h=n in every basis.

### 3.2. Pure truth isotropic space

Take instead S consisting only of truth-coordinate directions, dim n. Then all \(\phi_{r,j}|_S=0\). Variations come from selector controls; at each clause the three occurrence rows have the form
\[
 z_1\,e_{v_{r,1}},\quad z_2\,e_{v_{r,2}},\quad
 (z_1+z_2)\,e_{v_{r,3}},
\]
where \(e_v\) is the actual truth coordinate covector and z_1,z_2 are that clause's selector tangent controls. These variation spaces have dimension two per actual clause on disjoint row IDs, so \(\dim V=2m\). Every nonzero variation contains a nonzero even pattern in some clause, with exactly two nonzero rows supported on distinct actual truth coordinates by properness; hence rank>=2. Again no nonzero rank-one variation, h=2m in every basis of this S.

For any T preserving V on the right, each occurrence's row in every variation must remain in the line of the SAME truth coordinate covector. There is an actual clause variation nonzero on that occurrence, so \(e_vT=\lambda_v e_v\) for each occurring actual variable v. The even parity of the three possible row coefficients in each clause must survive multiplication by these eigenvalues. Applying to each of its two-position even patterns forces their respective two eigenvalues equal, hence all three equal. Connectivity of the actual incidence graph makes them common across the source. Thus T again is scalar and \(\mathcal A=\mathbb F_2 I\), giving no independent nontrivial projector decomposition, b=n.

The full obstruction output rank of this exact SAT chart is 3m, as shown in Section 1. In particular on exact5, both natural S dimensions 2m and n=3m/5 are strictly below this output dimension, so no surjective affine fiber full-row-rank certificate can arise on them. A rank-deficient affine fiber can certainly be consistent (and must be on an actual YES); the scalar/parameter bounds only obstruct the earlier particular independent-column/block rank-acquisition approaches and do not assert a solver lower bound.

## 4. Near-maximum isotropic space on a verified ACTUAL source expander

The previous exact maximum selector-space result can be made robust to arbitrary near-max-dimensional common isotropic S on an actual source graph with a measured expansion guarantee. This section assumes proper exact5 and a quantitative expansion condition on the TRUE source co-row graph (not the eventual native exact-one/B2 incidence graph, whose logarithmic girth by itself does not imply this source condition).

Let \(\dim S\ge2m-\Delta\) with \(\Delta\ge0\), and let X again be its actual nonzero truth-readout set. From Section 2, \(|X|\le3\Delta/7\). The projection \(\pi_{\rm sel}S\) onto all original selector tangent coordinates has codimension at most \(\Delta+|X|\) in the full 2m-coordinate selector space, since the kernel of this projection is a pure truth subspace of S of dimension at most |X|. A clause whose two independent original selector covectors become linearly dependent on S must supply a nonzero annihilating covector in the corresponding original two-coordinate block. Take ONE such nonzero vector per such clause. These vectors are independent because the original selector coordinate blocks are disjoint, and all lie in the annihilator of \(\pi_{\rm sel}S\), dimension at most \(\Delta+|X|\). Thus at most \(\Delta+|X|\) actual clauses have their first two selector covectors linearly dependent after restriction to S.

Call a source clause retained if it touches no variable in X and its two restricted selector covectors are independent. The number B of nonretained clauses obeys
\[
 B\le5|X|+\Delta+|X|=\Delta+6|X|\le25\Delta/7 .
\]
The first term counts actual incidence at truth-support variables X, not a guessed low-weight chart basis. On every retained clause all three restricted phi covectors are nonzero, with their original sum relation.

Form the ACTUAL variable co-row multigraph G by inserting the three triangle edges of each proper clause among its three original variables, with physical multiplicity retained if different clauses share a pair. Assume a measured edge expansion \(\gamma>0\): every nonempty actual vertex set U of size <=n/2 has at least \(\gamma |U|\) actual multigraph crossing edges. This may be separately established by ground structure or a valid spectral certificate; no generic lower bound is asserted. Delete just the B nonretained clause triangles, at most 3B actual edges, leaving all n original vertices (those in X become isolated). Denote this retained graph G'.

For any connected component C of G' with size <=n/2, all its original G crossing edges must have been deleted, so at least \(\gamma|C|\) deleted edges cross it originally. Summing over all such components counts each deleted edge at most twice; hence their total vertex count is at most \(6B/\gamma\). If \(6B<\gamma n\), there must be a unique giant component of size >n/2, since otherwise all n vertices would be in the summed components. The number of vertices outside this giant is at most \(6B/\gamma\). Every retained clause triangle lies entirely inside one component of G'. The number of retained clauses lying wholly outside the giant is at most \(5|V_{\rm outside}|/3\) by exact degree five (each such actual row consumes three occurrences there), at most \(10B/\gamma\). Thus the number g of retained actual clauses wholly inside the giant satisfies
\[
 g\ge m-B-10B/\gamma.
\]
No assumption that deleting few edges preserves connectedness or that every retained clause is outside a bad local cycle is needed.

Let L be the subspace of \(S^*\) spanned by the actual restricted selector covectors from the g retained giant clauses (use their first two per clause, the third sum adds no new span). Their original covectors on the pure selector-coordinate ambient are 2g independent vectors, and the restriction map's kernel there has dimension at most \(\Delta+|X|\) from above. Therefore
\[
 \dim L\ge 2g-\Delta-|X|
 \ge 2m-2B-20B/\gamma-\Delta-|X| .
\]
This bound is meaningful when positive; for \(\Delta=o(n)\) and fixed \(\gamma>0\) it is \(2m-o(n)\).

## 5. Actual eigen constraint on the giant for ANY near-max S

We now prove the key right-stabilizer assertion for this arbitrary S, not just the natural selector space. Let v be an original variable outside X, so \(\xi_v|_S=0\). At ANY occurrence (r,j) of v and ANY variation control u in the full tangent, the occurrence row of \(\mathcal M(u)\) is therefore exactly
\[
 \xi_v(u)\,\phi_{r,j}|_S .
\]
There is no other term there, even if the control has selector directions or some truth directions in X. In particular all occurrence rows of v share the SAME scalar coefficient. Taking u as the original physical truth unit vector of v gives \(\mathcal M(u)\) whose rows are precisely those restricted phi readouts at v's occurrences, and zero in every other occurrence row (all \(\phi(u)=0\)). This is an actual element of V (use the full tangent; projecting u to any chosen complement of S preserves this polar variation). If all such covectors vanish there is no eigen constraint for v; every v in a retained clause has at least one nonzero one.

For T in the actual right-stabilizer, that particular variation times T must again be some real polar variation \(\mathcal M(u')\). Its occurrence rows for v must have the displayed form with the SAME coefficient \(\lambda_v=\xi_v(u')\in\mathbb F_2\). Thus every nonzero restricted selector row covector at an occurrence of v is a right eigenvector of T with eigenvalue \(\lambda_v\). This conclusion does NOT require all V variation matrices to have disjoint full row supports after an arbitrary S (other v in X may have extra terms). It only uses the verified exact per-occurrence control formula for v outside X.

Inside a retained clause all variables are outside X and its first two restricted selector covectors independent, with the third their sum. As before, applying T to this relation forces the three eigenvalues identical. Therefore on every vertex in the retained giant, connected through its actual retained triangles, these eigenvalues agree. For every T∈\(\mathcal A\) its right action on the actual subspace L from Section 4 is scalar, \(\ell T=\lambda(T)\ell\) for all \(\ell\in L\). This proof is invariant under arbitrary coordinate basis changes of S or of the polynomial output span (the occurrence-row representation is still a known basis of the actual 3m polynomial equations, related by an invertible row transform; such a transform does not change right-stabilizer membership).

Now take ANY complete orthogonal idempotent system \(E_1,\ldots,E_q\in\mathcal A\) summing to I, not assumed rank one. If L≠0, on L each E_i acts as zero or identity scalar. At least one scalar is one since their sum is identity. No two can be one, since their product would act nontrivially on L in violation of orthogonality. Thus exactly one projector acts as identity on L. Its row-image dimension, equal to its actual physical column rank, is at least dim L. Every possible independent-projector block decomposition of this S's matrix image consequently contains one block of width at least
\[
 2m-2B-20B/\gamma-\Delta-|X|
\]
when this lower bound is positive. In particular for fixed verified source edge expansion and \(\Delta=o(n)\) the block width is \(2m-o(n)\). If dim L>1, no fully separated rank-one projector bank can include its identity-acting projector; the complementary exceptional block has width at least dim L. This explains why near-maximizing the isotropic dimension on such source instances is not sufficient for the preceding bounded-width independent-block semantic solver. No statement about all small-column partially independent subspaces without projector decomposition is implied.

## Scope and research decision

The exact selector chart is genuinely target-complete for every proper OR3 source, and its isotropic dimension theorem is global over ALL tangent subspaces. Yet for exact5 its unique maximum is the pure selector side, whose actual Jacobian right-stabilizer and variation rank give strong elementary obstructions to independent-column/block acquisition. The near-max result extends the projector obstruction on a source with the specifically verified co-row expansion, regardless of signs and arbitrary near-max S choice. This neither rules out smaller differently chosen isotropic spaces, nor proves highgirth native B2 source expansion, nor treats actual rank-deficient target consistency as infeasible. The useful conclusion is a precise limit of a natural general quadratic SAT representation and its large-isotropic-space strategy, not a hardness lower bound or NP inclusion. Further source semantic redesign or nontrivial rank-deficient fiber recovery is needed. No new synthetic or raw experiment used.
