# Binary group-algebra coefficient identities and a conditional compatible-form Pfaffian evaluator

**Date:** 2026-12-29. **Scope:** exact finite algebra for additive binary three-state selection problems (including the actual oriented source-row selector compiler). We obtain a randomized polynomial target algorithm **conditional on a mechanically verified compatible alternating form** in two spaces. The algebra is genuinely different from enumerating the full syndrome space, but compatible forms need not exist. We neither establish their general availability nor a general NP solver. Distinguish parity coefficient evaluation from unsigned counting throughout.

## 1. Exact group-algebra identities

Let \(V\) be a finite-dimensional binary vector space, and use the group algebra \(\mathbb F_2[V]\) with basis monomials \(g^v\) and multiplication \(g^u g^v=g^{u+v}\). For each \(a\in V\), set \(z_a=1+g^a\). Characteristic two gives \(z_a^2=0\), and \(z_{a+b}=z_a+z_b+z_az_b\). These symbols are not in general the linear elements of the associated graded exterior algebra after fixing ambient coordinates: in a basis of \(V\), \(z_a=\prod_{j:a_j=1}(1+z_j)+1\), which may have high squarefree degree.

For any list of binary vectors \(v_1,\ldots,v_t\),

\[
 \prod_{j=1}^t z_{v_j}
 =\sum_{\alpha\in\mathbb F_2^t}g^{\sum_j\alpha_jv_j}.
\]

If the list is linearly dependent, every span element has an even number of preimages, so the product is zero exactly in the group algebra. If independent, the product is precisely \(\sum_{v\in\langle v_j\rangle}g^v\). Thus the exact coefficient in such a product is the **independent-list span containment indicator**, not a determinant weighted by the number of coordinate pivot minors.

For a list of pairs \(P_i=(a_i,b_i)\), define \(I_V(P;w)\) to be the sum of \(\prod_{i\in S}w_i\) over subsets \(S\) for which the complete list \((a_i,b_i)_{i\in S}\) is independent, with the empty subset included. All sums in this note have characteristic two. Put \(I_V(P;w;q)\) for the same weighted sum restricted to those independent subsets whose span **contains** a specified \(q\in V\). Then directly from the displayed product,

\[
 [g^q]\prod_i (1+w_i z_{a_i}z_{b_i})
 =I_V(P;w;q).
\tag{1}
\]

A repeated or zero-dependent pair contributes \(z_a z_b=0\) and may be omitted.

When \(q\ne0\) let \(\pi:V\to V/\langle q\rangle\) be the quotient map. An independent full-space list remains independent after quotienting exactly when its full span does **not** contain \(q\), because the quotient loses one dimension precisely in that event. A dependent list cannot become independent under a quotient. Hence in characteristic two,

\[
 \boxed{I_V(P;w;q)=I_V(P;w)+I_{V/\langle q\rangle}(\pi P;w),\quad q\ne0.}
\tag{2}
\]

A pair whose projected rank drops below two is omitted from the quotient independent-set sum. For \(q=0\) the coefficient is simply \(I_V(P;w)\), without a second summand.

This yields a useful unweighted ternary-choice identity: 
\[
 1+g^a+g^b
   =g^{a+b}(1+z_a z_b).
\]
For a list of three-choice factors \((0,a_i,b_i)\), the parity of the number of assignments to a target syndrome \(q\) is therefore (1) evaluated at the **shifted target** \(q+\sum_i(a_i+b_i)\) and \(w_i=1\). This is a parity of independent plane collections containing a vector, not only of full-rank bases. More generally, (1)–(2) hold with weights and over any characteristic-two extension field.

The group-algebra equality is exact even though each \(z_a\) can have many higher-degree terms in an ambient basis. Merely replacing \(z_a\) by its top/linear part would incorrectly discard lower-rank collections and shifted-target contributions. The actual full-rank term of a paired basis expansion can often be evaluated by a Pfaffian, but the smaller independent collections also matter. The following extra condition is one genuine way to evaluate all of them uniformly.

## 2. A compatible alternating form evaluates all independent pair collections

Let \(\Omega\) be a binary alternating bilinear form on \(V\). Call it **compatible for the pair list** if for every independent subset of pairs, the restriction of \(\Omega\) to the span of that full list of pair columns is nondegenerate. No requirement is made for dependent lists, whose Gram matrix is already singular. Given a pair list, verifying this definition by enumeration would generally be expensive. We use only explicit sufficient conditions or otherwise independently verified exact certificates for this property.

One convenient polynomially verifiable sufficient condition is:

* for every rank-two pair, \(\Omega(a_i,b_i)=1\);
* whenever two distinct pair planes have zero intersection, every pairing between their two basis columns and the other's two basis columns is zero.

These are linear equations in the \(\binom{\dim V}{2}\) binary upper-triangular entries of an alternating form. They can be solved by Gaussian elimination. In an independent collection all selected planes are pairwise disjoint, hence under this condition their Gram restriction is block diagonal with invertible two-dimensional unit blocks. Thus the condition suffices. It is not necessary and need not hold; a different verified compatible form can be used.

For a strict abstract obstruction, take the three planes with basis pairs \((a,b),(a,c),(a,b+c)\) for independent \(a,b,c\). Each singleton pair is independent. Any compatible form would require \(\Omega(a,b)=\Omega(a,c)=\Omega(a,b+c)=1\), contradicting bilinearity in characteristic two. This obstructs the entire compatible-form definition, not just the stated sufficient test. No general existence is claimed.

### 2.1 Exact complement-block Pfaffian identity

Given a verified compatible form, order all the pair columns consecutively. For each pair \(i\), multiply its first column by \(w_i\) and leave its second column unscaled. Form the alternating Gram matrix \(G_\Omega(w)\) of these weighted columns over the coefficient field, and let \(J\) be the block diagonal alternating matrix with a unit off-diagonal two-by-two block on each pair. Then

\[
 \boxed{\operatorname{Pf}(J+G_\Omega(w))=I_V(P;w).}
\tag{3}
\]

Proof: expand the ordinary Pfaffian over pairings of all its column indices, distributing whenever an entry is the sum of a \(J\) entry and a Gram entry. A chosen \(J\) edge necessarily consumes both columns of one pair. The remaining indices are therefore the union of a subset \(S\) of whole pairs. Their total signed sum is precisely the Gram principal Pfaffian on that subset of indices; in characteristic two the pairing signs are one. Every selected pair's first column has contributes its weight exactly once in every Pfaffian monomial, and no weight appears for a complementary \(J\)-pair. The unscaled binary Gram Pfaffian is one when the selected pair list is independent (by compatibility, alternating restriction nonsingular and binary Pfaffian nonzero), and zero when dependent (the Gram rank is then deficient). The identity \(\det G=\operatorname{Pf}(G)^2\) for alternating matrices is a polynomial identity valid in characteristic two as well. This proves (3).

No approximation of an independence indicator by a random minor is used: the compatible form is exactly what makes the unscaled Pfaffian coefficient equal to the required **binary indicator** for every selected pair collection. A randomly chosen projection or generic alternating form over a larger field generally gives differing nonzero weights on independent sets, not the unit coefficients in (1). Nor does the existence of a large independent set supplied by matroid parity solve this weighted **sum of all sizes**. These are reasons not to infer a universal determinant algorithm from the elementary expansion.

If \(q\ne0\) and compatible forms for both the original pair list and the projected nondegenerate pair list in \(V/\langle q\rangle\) are verified, apply (3) in both spaces and add as in (2). This computes the exact containing-target weighted sum using two ordinary Pfaffians, independent of the ambient exponential group-algebra dimension. All work is polynomial in the list sizes, field sizes and supplied/verifiably acquired forms.

## 3. Exact weighted three-state polynomial and dummy-pair translation

For arbitrary actual three-choice local catalogs with additive binary labels \(0,a_i,b_i\) (shift one label to zero in each catalog and adjust the desired syndrome accordingly), put independent variables \(w_{i0},w_{i1},w_{i2}\) on the options. The desired **parity generating polynomial** is

\[
 Z_q(w)=[g^q]\prod_i
       (w_{i0}+w_{i1}g^{a_i}+w_{i2}g^{b_i})
 =\sum_{\text{choice tuples with syndrome }q}
      \prod_i w_{i,\text{choice}} .
\tag{4}
\]

It is over \(\mathbb F_2\), or over an extension field. Distinct actual choice tuples have distinct independent option monomials, even when some additive labels coincide. Consequently (4) is not identically zero **iff** at least one actual choice tuple has the required syndrome. This is why a weighted coefficient evaluator, not just the unweighted parity at all option weights one, matters for a one-sided existence solver.

Write \(d_i=w_{i0}+w_{i1}+w_{i2}\). The \(i\)-th factor in (4) is

\[
 d_i+w_{i1}z_{a_i}+w_{i2}z_{b_i}.
\]

Expand it using at most one of its two nonconstant vectors. The product identity in Section 1 annihilates a linearly dependent list of selected vectors, and gives coefficient one for each span element of an independent list. Thus the exact weighted coefficient can be written as a sum over independent **transversal selections** (at most one vector \(a_i\) or \(b_i\) per catalog) whose span contains \(q\), with the appropriate \(d_i\) weights at unselected catalogs. A zero selected label contributes zero in this expansion and can be omitted.

Convert this to paired selection in the enlarged space \(V'=V\oplus\mathbb F_2^{m}\), with one private dummy vector \(e_i\) per catalog. For each nonzero option vector \(a_i,b_i\), make the corresponding pair
\[
 ((a_i,0),(0,e_i)),\quad ((b_i,0),(0,e_i)).
\]

Choosing both pairs of one catalog creates a dependent list (the two dummy column vectors are identical). For a selection of at most one per catalog, the dummy columns are independent of each other and of the original label space. Thus independence of the full chosen pair list is **equivalent** to independence of the selected original option vectors; containment of target \((q,0)\) is likewise equivalent to containment of original \(q\) in that selected span. This equivalence includes zero removed options and repeated labels, without identifying distinct actual choices.

By (1)–(3), if compatible forms exist and are verified for this enlarged pair list and its quotient by \((q,0)\) when nonzero, we can evaluate (4) exactly:

* On the evaluation domain where every \(d_i\ne0\), weight the option pairs by \(w_{i1}/d_i\), \(w_{i2}/d_i\).
* Evaluate the independent-pair containing-target sum using (2)–(3).
* Multiply by \(\prod_i d_i\).

The normalization is legitimate. In the pair-subset expansion at most one pair of each catalog can have a nonzero independent-set term, so every denominator is canceled by that catalog's factor \(d_i\). This is the exact polynomial identity (4) over a rational function field, and defines its polynomial extension at zero \(d_i\). The algorithm below only evaluates on the nonzero-\(d_i\) domain; it does not invoke division by zero or interpret a vanishing determinant factor as false feasibility.

### 3.1 A second mechanically verifiable sufficient compatible form

For the dummy-pair construction the following triangular test can be more useful than pairwise orthogonality. Find binary linear functionals \(f_i\) on the ordinary label space (or separately on its quotient in (2)) such that for every **nonzero** available option vector \(v\) of catalog \(i\),
\[
 f_i(v)=1,\qquad f_j(v)=0\quad(j>i).
\tag{5}
\]

These are separate linear systems after fixing the catalog order, and so are mechanically testable. Define an alternating form on label plus dummy space by

\[
 \Omega((x,u),(y,v))=\sum_i f_i(x)v_i+f_i(y)u_i .
\]

Any chosen subset with at most one nonzero option per catalog has the matrix \((f_j(\text{chosen option of }i))_{j,i}\) triangular with diagonal one, so invertible. In particular those chosen ordinary label columns are independent. In the corresponding pair list, its alternating Gram restriction has off-diagonal blocks equal to this triangular matrix and its transpose (the pure label and pure dummy pairings are zero), hence is nondegenerate. A repeated dummy choice is dependent and its Gram restriction singular; zero or quotient-degenerate pairs are omitted. Thus (5) certifies the exact compatible-form indicator. Some cross-pair values may be nonzero; this is why the triangular test can succeed when the stricter pairwise orthogonality test does not.

Neither condition is universal. We make no claim that finding a general compatible form or optimizing the chosen option order is polynomial when the stated linear tests fail.

### 3.2 One-sided randomized existence and literal extraction

Choose an extension field of characteristic two with cardinality large enough relative to the number of catalogs. Evaluate random independent \((d_i,w_{i1},w_{i2})\) with \(d_i\ne0\), using \(w_{i0}=d_i+w_{i1}+w_{i2}\). This is an invertible linear change of variables, so a nonzero polynomial (4) remains nonzero of the same total degree (number of catalogs). The product-grid root bound gives a nonzero value with probability at least \(1-m/(|\mathbb K|-1)\) if a target tuple exists. Repeated testing yields bounded one-sided failure. Evaluator correctness assumes verified compatible forms; if that certificate fails, this backend returns UNKNOWN.

After obtaining a nonzero evaluated value, force each catalog choice in turn while keeping the same numerical weights of all unspecified choices. Set the two nonchosen option weights of the current catalog to zero. The polynomial sum of the three force-children is the parent evaluated polynomial, so a nonzero parent has a nonzero child. Choices of zero weight have zero child and are skipped; in every attempted nonzero-weight child the catalog's new \(d_i\) is that nonzero chosen weight. Thus the same exact formula and its denominators remain valid. The already verified forms still apply: deleted option weights do not add any independent subset, and the dummy and label spaces can remain unchanged. This fixed-point self-reduction extracts a genuine actual choice tuple. Verify the original syndrome and, in physical applications, every material row and legal weight. Distinct option monomials ensure a genuine nonzero polynomial when an actual target exists; at no point does a randomized change of independent-set multiplicities stand in for the exact coefficient identity.

This algorithm evaluates parity, not the unsigned count. Its randomness only supplies a polynomial nonzero witness; if a coefficient is absent, the weighted polynomial is identically zero. No universal existence of its compatible forms is asserted.

## 4. Strict favorable high-rank actual oriented source control

The following family is useful because its actual contribution rank grows, its target syndrome is nonzero after an explicit source-mode shift, and **both** forms for (2) can be verified by the triangular criterion. It is not computationally hard by itself (its logical binary kernel dimension is one), so the example certifies the algebra and correct weight/offset handling rather than proving an accelerator on arbitrary sources.

For \(n\ge2\), take \(2n\) logical positive onehot rows, indexed cyclically:
\[
 (t_j,v_j,v_j),\qquad(t_j,v_j,v_{j+1}),\qquad j\in\mathbb Z/n .
\]
Each \(t_j\) occurs twice, each \(v_j\) at most four times. The logical raw odd equations first force \(t_j=1\) (the repeated occurrence cancels mod two), then \(v_j=v_{j+1}\). Thus its full odd chart has dimension one: all \(v_j\) are zero or all one. The unique logical exact assignment is \(t_j=1,v_j=0\) for every \(j\); the all-one assignment is not exact.

Apply the prior actual oriented 21-fold occurrence compiler and its canonical LU atoms. In each atom of 21 materials, the local L/U perfect matching mode is determined by the choice of one of the three original occurrences and four independent private orientations; set the designated private free bits to zero for a canonical filling. This leaves exactly three distinct actual material mode masks per atom, each a genuine L/U perfect matching. Their additive contribution vectors record parity on **every R row**, including internal ones. The target vector in that parity space is the all-one vector. We use precisely these actual per-mode contribution vectors.

Initially label option zero in each atom as its first occurrence \(t_j\). Their concatenation is the actual canonical physical target. Let \(a_i,b_i\) be the two original difference labels relative to this baseline. The selector variation map has \(2m\) binary input directions for \(m=2n\) source rows, and its kernel is exactly the one-dimensional logical homogeneous kernel, by the earlier actual cross-R parity law. Its sole nonzero relation is
\[
 \sum_i(a_i+b_i)=0 ;
\]
this is the occurrence variation from the unique logical target selectors to the logical raw all-one vector (both nonselected occurrences in each row change to one). Thus the rank is \(2m-1\), growing linearly.

Now change the baseline of the **first** atom to its former first nonzero alternative \(a_0\), without changing its actual mode catalog. The new ordinary difference labels of catalog 0 are
\[
 u_0=a_0,\qquad v_0=a_0+b_0,
\]
with the others unchanged, and the new required overall syndrome is \(q=a_0=u_0\ne0\). Their unique relation is now
\[
 v_0+\sum_{i>0}(a_i+b_i)=0 .
\tag{6}
\]
In the quotient by \(q\), option \(u_0\) projects to zero and is omitted in the nonconstant expansion; the remaining list still has exactly relation (6), since the quotient reduces its span rank by one.

To verify compatible forms, use (5). For each \(i>0\) prescribe its functional \(f_i\) to equal one on both of its own option labels and zero on every other label. This respects (6). For \(f_0\) prescribe value one on \(u_0,v_0\) and also on the first option label \(a_1\) of catalog 1, zero on all remaining labels. The relation has two evaluated ones (\(v_0,a_1\)), so their sum is zero, and this functional exists by Gaussian elimination on the full span. In the quotient, prescribe the same nonzero-label values without \(u_0\), which is irrelevant and projected to zero. They still respect the unique relation. Only a possible above-diagonal cross entry \(f_0(a_1)=1\) occurs. Thus the triangular certificate holds in the full label space and in its target quotient, and the dummy-pair Pfaffians evaluate the exact weighted selector solution polynomial (4) even though the rank is \(2m-1\).

This is a genuine nonzero-target, growing-rank actual compatible-form example, not a claim that all independent planes happen to be mutually orthogonal. It illustrates why the broader triangular test is useful. At the same time the unique logical kernel dimension was one, so ordinary exact odd-chart enumeration was already easy on this family.

## 5. Fixed finite independent replay

The companion JavaScript replay uses exact arithmetic in GF(16), and the fixed analytic oriented compiler, with no raw instance or external information. It independently evaluates the Pfaffian by alternating elimination (nonzero pivot, simultaneous row/column swap and alternating Schur complement); and evaluates weighted independent-set target sums or actual selector tuples directly for comparison.

First, test the strict abstract incompatible pair family above. Enumerate fixed small abstract pair banks using reproducible generator samples, acquire the explicit pairwise-disjoint orthogonality form and the quotient form when the sufficient tests pass, and compare their weighted Pfaffian identity to literal enumeration of independent subsets whose spans contain the target. Include the separate disjoint independent pair controls of increasing rank. There are **55** compatible bank evaluations, **220** exact weighted parity comparisons, and **48** measured form-test failures. The incompatible abstract three-plane system is rejected exactly. These failures are retained; no assumption that a form always exists is tested into the proof.

Second, construct the actual oriented compiler sources of Section 4 for \(n=2,3,4\), thus \(m=4,6,8\) catalogs and physical sizes \(84,126,168\). Independently verify the actual per-atom canonical L/U perfect matching material masks and their literal R parity labels. In each case shift the first baseline choice as described, acquire the triangular dual linear functionals separately in the full and quotient spaces by exact Gaussian elimination, and compare the resulting weighted coefficient with enumeration of **all 7,371** actual selector tuples across the three cases. Every tuple counted as syndrome-compatible is physically verified row by row, and there is exactly one compatible selector tuple in each case.

| \(n\) | Catalogs | Actual N | Ordinary variation rank | Nonzero target (hex) | Dummy pairs full / quotient | Nonzero hashes out of fixed 8 | Extracted exact |
|---:|---:|---:|---:|---|---:|---:|---:|
|2|4|84|7|ff3|8 / 7|5|yes|
|3|6|126|11|3fc3|12 / 11|6|yes|
|4|8|168|15|ff03|16 / 15|5|yes|

All **24** actual weighted GF(16) evaluations agree exactly with the directed enumeration's parity polynomial. Nonzero evaluations are then used for the fixed-weight forcing extraction, with the same compatible full/quotient forms and nonzero normalization at each child. All three extracted original material words pass every physical exact-one row. The selected mode is option one at the shifted first row and option zero elsewhere, as expected. The varying number of nonzero fingerprints is reported without inferring a deterministic success guarantee.

## 6. Research limitation

The elementary group-algebra expansion (1) is unconditionally exact for additive binary selector labels. It connects the target coefficient to **all independent plane/transversal selections whose span contains the target**, not only to full-rank parity bases. Equation (2) and the compatible-form Pfaffian are a conditional route evaluating precisely that sum. Without a certificate of unit indicator Pfaffians, replacing it by a random padding determinant, arbitrary nondegenerate extension form, or associated-graded top-degree coefficient generally changes the required cancellations. The strict incompatible family already rules out universal compatible-form existence. We have not established any other universal algebraic compression of these coefficients on arbitrary reduction families.

The earlier canonical LU-source orientation removes artificial private-variable density loss and reduces the physical compiler to additive three-mode logical selector constraints. The present theorem gives a new exact algebraic solver on specified favorable structure of that residual label bank, and a reproducible actual high-rank weighted control. It remains an open problem to acquire or otherwise replace the compatible forms sufficiently generally to yield the target quasipolynomial NP containment. No such containment has been proved here.

**Credit and adjacent prior work:** earlier C3/B4 ordinary group-algebra parity fingerprints and matroid parity Pfaffian evaluators with measured small syndrome/feature rank (different from summing all independent plane collections), earlier oriented LU-row-atom compiler, and standard Pfaffian identities. The new algebra is the exact independent-selection span coefficient and conditional uniform-Pfaffian compatibility mechanism with the quotient and dummy-pair weighted construction.
