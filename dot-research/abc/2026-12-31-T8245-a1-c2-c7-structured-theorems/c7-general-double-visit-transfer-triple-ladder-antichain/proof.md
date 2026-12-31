# C7 — General positive comparison-circuit ladder transfer and quadratically many shortest minimal obstructions

## Abstract transfer on any active double-visit label

Work with a finite actual strict-observation cubic comparison system. Suppose it has a positive dependence supported by a set of required winner-versus-rival rows, each of the form
\[
                     (e_{a_i}-e_{b_i})\otimes(1,t_i,t_i^2,t_i^3).
\]
Let L be a label appearing as winner at precisely two observations p_1<p_2, and suppose it is active in that positive dependence. Write b(t) for the net signed coefficient of f_L(t) in the dependence (outgoing positive, incoming negative). Because only the actual winner can receive positive row coefficients at any one observation, positive b occurs only at L's two visits, and all contributions at an individual observation have the same sign. Activity thus makes b a nonzero signed measure with both zero moments of degrees 0,1,2,3 and at most two positive sites.

We prove a general transfer operation, with the earlier single-ladder antichain as one special case. Choose a time gap between p_1 and p_2 such that it lies strictly after every negative support time of b between p_1 and p_2. Replace the first visit of L by L_1 and the second by L_m, with L_1,…,L_m distinct, including m−1 fresh labels. Insert into that one gap the observations
\[
                  L_2,L_1,L_3,L_2,\ldots,L_m,L_{m-1}
\]
at arbitrary strictly increasing times. For m=1 this is no change.

Then the extended word at that actual clock has a strictly positive comparison dependence, with exactly four added comparisons per new label. If the old support was a circuit, the new support is again a circuit with rank increased by 4(m−1). In particular any full-rank strictly positive old cubic comparison circuit extends into a full-rank strictly positive actual one. This claim itself does not require DS3; an exact criterion for DS3 preservation is given below. Minimality is a separate combinatorial property.

### Sign-compatible moment decomposition

Any such active nonzero b admits a finite positive sum of sign-compatible five-site Vandermonde circuits, each on times
\[
                    α<p_1<β<p_2<γ
\]
with signs −,+,−,+,−. Here α,β,γ are genuine negative support times of b.

Indeed consider the pointed cone of nonnegative coefficients on its signed moment-curve columns \(\operatorname{sign}(b(t))(1,t,t²,t³)\), with zero vector sum. Among any nonzero elements choose one of minimal support. Its kernel on that support is one-dimensional: if two linearly independent kernel vectors exist, take the positive supported one and move along an independent kernel direction (choosing sign so a coordinate decreases) until a supported coordinate becomes zero, without all becoming zero. This gives a smaller nonzero nonnegative support, a contradiction. Hence the support size is at most five. Every at-most-four distinct moment-curve columns are independent by the Vandermonde determinant, so the support is exactly five. Its unique signed circuit has strictly alternating signs. Since there are at most two allowed positive sites, the alternating pattern must be −,+,−,+,−, using both positive sites p_1,p_2. This also proves activity necessarily uses both of them. Subtract the largest positive multiple of this circuit from the original nonnegative signed-column coefficients that preserves nonnegativity; at least one current coordinate vanishes. Repeat on the residual until zero. The resulting finite sum is sign-compatible and positive.

For each component measure b^c, the usual five-point Vandermonde ratio is
\[
           \frac{b^c(p_2)}{-b^c(γ)}
           =\frac{(γ-α)(γ-p_1)(γ-β)}
                  {(p_2-α)(p_2-p_1)(p_2-β)}.
\]

### Transfer the original positive dependence

Adapt each old comparison involving L before p_2 to label L_1, and at or after p_2 to L_m (all original other labels unchanged). Their sum S with the same strictly positive old row multipliers satisfies identically for arbitrary score polynomials
\[
 S=\sum_{t\ge p_2} b(t)(f_{L_m}(t)-f_{L_1}(t))
  =\sum_{k=1}^{m-1}\sum_{t\ge p_2} b(t)Q_k(t),
 \qquad Q_k=f_{L_{k+1}}-f_{L_k}.
\]
The first equality comes from comparing with the original identically zero dependence computed with L_1 as the old score; only the later L comparisons were changed.

Every adjacent chain pair has the literal L_k L_{k+1} L_k L_{k+1} observation projection. Write its four increasing times ξ_0,…,ξ_3, σ_j=(-1)^{3-j}, and cubic cardinal polynomials ℓ_j(t)=∏_{h≠j}(t−ξ_h)/(ξ_j−ξ_h). We have ξ_0≥p_1, ξ_1 greater than every middle negative support time β, ξ_2>ξ_1, and ξ_3≤p_2. The actual required comparisons are σ_j Q_k(ξ_j)>0.

For any one elementary component measure b^c, define γ_j^c=b^c(p_2)ℓ_j(p_2)+b^c(γ)ℓ_j(γ). At γ>ξ_3 the sign of ℓ_j equals σ_j. At p_2≥ξ_3 the sign is the same unless that cardinal value is zero. In the nonzero case
\[
          \frac{ℓ_j(γ)}{ℓ_j(p_2)}
                    =\prod_{h\ne j}\frac{γ-ξ_h}{p_2-ξ_h}
                    >\frac{b^c(p_2)}{-b^c(γ)}.
\]
The strict inequality follows from monotonicity of (γ−r)/(p_2−r) for r<p_2: the three selected ξ are componentwise at least (ξ_0,ξ_1,ξ_2), strictly above (α,p_1,β). If p_2=ξ_3 and j≠3, the cardinal value at p_2 is zero, and b^c(γ)ℓ_j(γ) already has sign −σ_j. Consequently every γ_j^c has strict sign −σ_j.

Summing the sign-compatible elementary components shows that the coefficient
\[
       γ_j=\sum_{t\ge p_2} b(t)ℓ_j(t)
\]
has strict sign −σ_j. Interpolation gives
\[
             S+\sum_{k=1}^{m-1}\sum_{j=0}^3
                   (-σ_jγ_j)\,σ_j Q_k(ξ_j)=0,
\]
where γ_j uses that chain pair's four times. Every coefficient of this actual comparison dependence is strictly positive. Exactly four distinct new comparison rows per adjacent link are added, and no new row belongs to the old adapted comparison set. For any realizing bank all terms would be positive, a contradiction.

If the old rows are set equal to zero along with the new rows, each Q_k vanishes at four distinct times, so all chain scores coincide. Hence the homogeneous kernel of the new row set, in a fixed common-polynomial gauge, is identified with the old one by making the chain labels equal. The dimension of the coefficient space grew by 4(m−1), but its kernel dimension is unchanged. Therefore rank grew by exactly 4(m−1); if the original support was a circuit its support size was rank+1 and that property persists together with strict positivity. It remains a full-rank circuit if it began full rank.

This general transfer allows different double labels of one base word to be expanded in disjoint gaps sequentially: adapting a row's L component changes no other letter's signed time measure, and all new rows involve only adjacent labels of L's own chain. Thus each unexpanded letter's local support clock/mass is unchanged.

### Exact DS3 preservation criterion

Let g denote the chosen original observation gap for inserting the new block (any interior time in that gap). Original labels other than L have the same pair projections with each other. A new intermediate chain label occurs twice within the one gap, so relative to any unchanged outside label X it has at most three runs. Two chain labels have at most four runs (adjacent links alternate exactly four; nonadjacent links are ordered). The only possible new five-run violations are with L_1 or L_m, each a double label, of the form X L_1 X L_1 X or X L_m X L_m X. The first occurs iff X has at least one observation in each of the three intervals before p_1, between p_1 and the insertion gap, and after that gap. The second occurs iff X has an observation in each interval before the gap, between it and p_2, and after p_2. Therefore the extended DS3 word is legal exactly when both such patterns are absent for every outside X (for m≥2; trivial for m=1). Inserting in the gap immediately before p_2 always preserves DS3 because the second middle interval is empty and the first condition would already violate the original DS3 word. But that trivial placement can contain the old bad word as a subword, so no general minimality claim is made for the transfer.

## A base circuit with three independent insertable gaps

Take the old five-label word A C D B C B A L A D L B (numerical 012313040243), with A=0,C=1,D=2,B=3,L=4. Use the concrete new integer clock
\[
     (0,1,513,515,643,651,715,1739,1771,1775,1791,2047)
\]
and the following 17 zero-based comparison rows (four rivals at each time in increasing label order):
\[
     18,9,35,28,41,5,24,14,22,43,4,36,47,27,21,42,0.
\]
Their signed 16×16 maximal cofactors are all strictly positive after a common sign, and they annihilate every coefficient column. This is independently exact in the checker, largest bit length 212, and demonstrates rank sixteen. Their local signed mass patterns at t_0,…,t_11 are
\[
\begin{array}{c|rrrrrrrrrrrr}
 C&-&+&-&0&+&-&-&0&0&0&-&0\\
 D&0&-&+&-&0&-&0&0&0&+&-&0\\
 L&0&0&0&0&0&0&-&+&-&0&+&-
\end{array}
\]
(the table gives signs, not magnitudes). Thus the three independent insertion gaps (t_2,t_3),(t_5,t_6),(t_8,t_9) are after the last respective middle negative and before the second positive observations of C,D,L. All gap families can be selected independently and arbitrarily.

## Three-chain minimal obstruction family

Let a,b,c be any positive integers, n=2+a+b+c. Replace C by C_1,…,C_a, D by D_1,…,D_b and L by L_1,…,L_c. The resulting literal word is
\[
\begin{split}
 V_{a,b,c}={}& A\ C_1\ D_1\
       (C_2C_1)\cdots(C_a C_{a-1})\ B\ C_a\ B\ 
       (D_2D_1)\cdots(D_bD_{b-1})\ A\ L_1\ A\
       (L_2L_1)\cdots(L_c L_{c-1})\ D_b\ L_c\ B .
\end{split}
\]
A chain's parenthesized insertion is empty if its length is one. The length is 2n+2, each endpoint A,B occurs three times, all other labels twice, and adjacent labels differ. The general transfer applied independently at the three original gaps proves this word physically bad for all three sets of arbitrary inserted observation times, with explicit strictly positive actual full-rank circuit of 4(n−1)+1 rows.

DS3 legality follows by the general criterion sequentially. When expanding the C chain, the only other labels with at least three visits are A and B. A appears before C_1 and after C_a but never between C_1 and the chosen gap nor between that gap and its second visit; B first appears after that gap and before C_a, so the first region of either offending triple pattern is absent. For D expansion, A appears before D_1 and after the chosen gap, but not between D_1 and that gap and not after D_b; B has no visit before D_1 nor between the chosen gap and D_b. For L expansion, A has no visits after the gap, and B has none between L_1 and the gap or between the gap and L_c. Every other outside label has only two visits, so cannot violate the three-region test. Thus each step preserves DS3, including when previous chain labels already exist.

### All full-label deletions and proper observation deletions are positive

Use the low-cut elementary chain peeling arguments of the single-ladder antichain theorem. A chain of double labels in consecutive interleaving order has first and last labels occurring twice at endpoints and therefore peels recursively by low cuts; an A-plus-chain form with A initial and returning once likewise peels. Reflection of V_{a,b,c} gives V_{c,b,a} by exchanging A and B, C and L, and reversing the order within all three chains. This literal identity also preserves the DS3 and physical repeat-universal properties.

The following deletions fully cover all label types:

* Delete A. The initial C_1 occurs twice at the first endpoint; isolate it, then D_1 similarly. The remaining C chain labels now appear one after another at the first endpoint and can be peeled. The first two B appearances compress to one, with the final B another, so isolate B. Now the remaining D chain labels D_2,…,D_b have their first visits successively at the first endpoint, and can be peeled (D_b's final visit may still be after the L chain, but its first is at that endpoint). Finally peel the L chain. Delete B is the reflected case.
* Delete L_k. Let G={A plus L_1,…,L_{k−1}}, O={all C and D labels, B, and L_{k+1},…,L_c}. These groups are nonempty. The deletion breaks the L path into a left chain followed by a right chain, and membership compresses to G O G O: first A, core C/D/B block, the remaining A and left-L block, then right-L and D/B tail. The G projection is the universal A-plus-left-chain form (possibly singleton A). In O first peel C_1 then D_1, then the remaining C chain, then B (the first two B visits compress), then the remaining D chain and the right L chain. All steps are singletons or endpoint doubles, with empty chains trivial. Thus both group projections are universal, and the low cut glues them. Delete any C_k is the reflected case with a,c exchanged.
* Delete D_k. Let G={A, all L labels and D_{k+1},…,D_b}, O={all C labels, B and D_1,…,D_{k−1}}. Deleting D_k separates the earlier and later D chains. Membership is G O G O: initial A, C/B and earlier-D block, later-D and A/L block with the final D_b if it survives, then final B. In the O projection peel initial C_1 then initial D_1 if it survives, the remaining C chain, the endpoint-double B, and the earlier D chain. In the G projection, if later-D is empty it is the A-plus-L-chain form. Otherwise the last L_c occurs twice at the end, so isolate it; the new last D_b occurs twice and can be isolated; then peel the remaining L chain backwards. A's two visits around that removed L chain compress together, so A is now an endpoint-double and can be isolated. The remaining later-D chain peels. Thus both group projections are universal, and the three-switch cut proves the deletion word.

All arguments concern projections with compression; a size-one case is a trivial base. For a single-observation deletion of an internal double label, the remaining singleton can be isolated, leaving its already universal full-label deletion. Removing a noninitial A or nonfinal B leaves that endpoint label with at most two occurrences, so isolate it and likewise use its full-label deletion. Removing the initial A instead leaves C_1 double at the first endpoint; isolate C_1 and the rest is a subword of the positive full C_1 deletion. Removing the final B leaves L_c double at the last endpoint; the same argument works. Thus every proper compressed subsequence is universally realizable, by heredity and one-deletion reductions. All V_{a,b,c} are **minimal** bad words.

### Quadratically many extremal-length minimal obstructions per alphabet size

The two endpoint labels of a compressed word are intrinsic under relabeling. In these words their occurrence positions recover (a,b,c): the first B index (zero-based) is 2a+1, the second A index minus second B index is 2b−1, and the last B index minus the third A index is 2c+1. Thus these parameter triples give distinct canonical words. Reflection swaps a,c and fixes b, as proved literally above. At a fixed n≥5 the number of positive compositions a+b+c=n−2 is binom(n−3,2); exactly floor((n−3)/2) are fixed by the reflection. The number of distinct minimal bad classes at the sharp minimum length 2n+2 is therefore at least
\[
    \boxed{\quad
    \frac{\binom{n-3}{2}+\lfloor(n-3)/2\rfloor}{2}
       =\left\lfloor\frac{(n-3)^2}{4}\right\rfloor .
    \quad}
\]
This is a quadratic-size lower family of different minimal motifs for every alphabet size, hence a strengthening of the infinite antichain and sharp shortest-length theorem. It is not claimed exact: the complete boundary census already gives five classes for n=7 while this family gives four. Cross-length minimality still gives noncontainment, since proper compressed subwords are all positive. The subfamily a=b=1 is exactly the previous single-ladder infinite family.

## Exact independent replay

Run `node check.mjs` (Node 18+, no dependencies), using rational BigInt throughout. It constructs 129 three-chain shapes (all a,b,c≤5 plus longer uneven chains), verifies DS3 legality and reflection, proves each indicated full-label deletion by a literal low-cut decomposition and exact endpoint peeling, checks every single-observation deletion relative to its positive label deletion, and independently counts reflection classes by canonicalization for n=5,…,32. The finite structural controls are 1,563 full label deletions, 3,384 single-observation deletions, and 22,101 actual low-cut steps.

The checker independently computes the 17 signed maximal cofactors of the new base clock, verifies every monomial moment identity, and constructs actual sign-compatible five-site decompositions of the three double-label measures by subtracting positive Vandermonde circuits. It chooses independent rational insert-time patterns in each of the three gaps (linear, quadratic, exponential), constructs the direct Lagrange multipliers from each actual signed measure, tests every strict multiplier and every actual joint label moment identity, and checks full row rank modularly on the smaller shapes. Thirty physical full-rank circuit controls have 2,586 actual comparison rows and 180 local elementary-circuit decomposition controls; there are 21 independent modular full-rank checks and 14,505 total assertions. The proof works for all positive integer parameters and every set of allowed real inserted times, rather than inferring this from the finite tests.

All language claims remain about physical repeat-universal samples, not general exact switch-clock feasibility or arbitrary-length forbidden-pattern classification.
