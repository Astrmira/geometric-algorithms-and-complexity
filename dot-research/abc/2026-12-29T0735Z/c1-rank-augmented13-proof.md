# C1: excluding twelve marks on actual rank-dilated seed-12 stocks

We strengthen the earlier eleven-mark SCC obstruction to prove that for every integer \(\ell\ge65\) and sufficiently small parallel symmetric microsegments at the 24 coarse sites of seed 12,
\[
                         \tau_{4\ell}(P')\ge13.
\]
For odd \(\ell\), the earlier safe midpoint support theorem on the same sample still gives exactly \(\tau_{8\ell}=6\). These are actual unrestricted net cardinalities of distinct three-dimensional point sets. We do not claim to know the exact low optimum; the two-endpoint construction gives the upper bound 22. The expansion uses collinear microsegments, not full general position in the enlarged stock. Its two thresholds are constant fractions of the enlarged sample rather than an asymptotically central window.

The proof combines literal-comparison certificates and small integer Farkas certificates from actual three- and four-site supporting spheres. No conclusions are inferred merely from a floating-point LP result.

## Additional capacity inequalities

Fix a proposed set \(S\) of occupied coarse clouds. For a cloud with exactly one mark, write its normalized rank as \(x_i=r_i/(\ell-1)\) in \([0,1]\). Suppose there is an ordinary finite physical sphere with strict interior \(I\), supporting site set \(B\) of size three or four, and \(I\cap S=\varnothing\). Put
\[
                m=|I|+|B\setminus S|,\qquad h=4-m .
\]
Since these are actual old trace supports and the occupied cloud set is a 4-net, \(m\le3\) and \(h\ge1\). For any one-mark support cloud, choose literal \(L_i=x_i\) when its radial power derivative along the common segment direction is positive and \(L_i=1-x_i\) when negative. If it has multiple marks, omit its literal altogether, giving a weaker necessary inequality.

As in the original rank obstruction, adjust the supporting positions to the actual one-mark cloud marks and the far endpoints of unoccupied supporting clouds. In a multiply marked support cloud use the inwardmost of its actual marks, then keep all selected marks outside. The 3 or 4 site power values can be chosen independently since the supporting coordinates are affinely independent. Unmarked supporting clouds are fully included by putting their far endpoints strictly inside. For each support cloud with a single mark the inward side of its segment contributes exactly \((\ell-1)L_i\) hits while its selected point is excluded. The strict interior contributes its complete matched clouds, and all strict exterior signs persist. Additional hits from multiply marked clouds can be ignored when deriving a lower bound on missed depth. Thus a missed ball of depth at least \(m\ell+(\ell-1)\sum L_i\) exists. Avoiding a miss of depth \(4\ell\) forces
\[
      \sum_{i\in B\cap S\text{ singly marked}} L_i
      \le \frac{(4-m)\ell-1}{\ell-1}
      =h+\frac{h-1}{\ell-1}\le h+\frac{h-1}{64}. \tag{1}
\]
The last inequality holds for every \(\ell\ge65\). These are necessary constraints from specific actual movable-support balls even when \(m<3\). The old SCC method used the case \(m=3\) alone and hence had right-hand side 1.

## True three-support spheres and both directions at tangency

In addition to all four-site circumspheres, enumerate finite spheres through each triple \(a,b,c\) whose center satisfies
\[
                        e\cdot z=e\cdot p_j
\]
for some base label \(j\). The center is uniquely determined by two difference equations and this projection equation, because \(e\) was chosen outside the span of every two independent difference vectors associated with a triple. This nonsingularity is explicitly checked in the replay. These spheres are physical: the squared radius is their common squared distance to the three distinct support sites. All classified off-support signs are computed exactly by integer circumsphere algebra. If a fourth site also lies on such a sphere, use its ordinary four-site support instead.

A genuine three-support sphere may have zero radial derivative along \(e\) at one support site; at most one because the coarse sites have pairwise distinct projections on \(e\). Vary the center on the supporting triple's circumsphere-center line. Its projection along \(e\) varies strictly monotonically (the same determinant is nonzero), so the formerly tangent site's radial derivative can be made positive or negative by an arbitrarily small movement to the respective side. The three equalities remain exact and all strict off-support signs persist. Thus **both** choices of the tangent literal give separate necessary inequalities (1). The same movement can be used when the tangent site is unmarked to choose the appropriate far endpoint; no tangent-row contribution from a multiply marked cloud is required in (1).

Direction \(e=(1,128,16384)\) works on seed 12. There are 33,947 distinct refined vertex patterns \((I,B,\text{positive supporting derivatives},\text{zero supporting derivatives})\) in the replay, including the ordinary quadruple patterns. We do not assert these augmented constraints suffice for arbitrary rank vectors; their necessity is all this lower bound uses.

The previously proved full-trace representative property holds for all small enough clouds. The signs and nonzero derivatives of all spheres used in these finite certificates likewise persist under all sufficiently small representative motions. This already proves a uniform positive segment tolerance independent of the multiplicity and mark choices. To make the geometry explicitly realizable, one can take rational common scale much smaller than the earlier bounds, e.g. \(2^{-256}\). The following conservative estimates suffice. In the three-site projection system for twice-center coordinates, rows of differences have entries bounded by 62 and the third row entries by \(2^{14}\); the nonzero integral determinant has magnitude at most \(2^{29}\). The inverse row-sum norm is less than \(2^{23}\) by cofactors, the right-hand vector is bounded by \(2^{21}\), and the solution norm is less than \(2^{44}\). Off-support powers and nonzero directional derivatives are rational numbers of absolute value at least \(2^{-29}\). At a tangent sphere, move the twice-center along the integer cross product of the two difference rows by signed factor \(2^{-100}\); its projection derivative changes by a nonzero integral multiple of \(2^{-100}\). The other signs and derivatives persist because the cross-product coordinates are bounded by \(2^{13}\), so the off-support powers change by less than \(2^{-79}\) and the other derivative values by less than \(2^{-71}\). Now the representative coordinate displacement is at most \(2^{-242}\). Keep the (possibly moved) projection equation fixed when fitting the three perturbed supporting sites; the perturbed determinant has magnitude at least one half, inverse row-sum norm less than \(2^{24}\), and the twice-center changes by less than \(2^{72}\) times the coordinate displacement using the difference equations. All resulting strict powers and nonzero derivatives remain on their stipulated sides by large margins. The final strictly positive/negative assigned support powers can be made arbitrarily tiny, depending on the finite rank spacing. The corresponding bounds for ordinary four-site supports were given in the preceding rank obstruction. The exact high-depth midpoint certificate is also valid at this smaller scale.

## Exhausting every at-most-twelve-mark possibility

The full old depth-4 trace bank contains 402 masks. The independent direct test of all 1,961,256 size-10, 2,496,144 size-11, and 2,704,156 size-12 candidate marked sets returns no 10-net, exactly the two known 11-nets, and exactly 309 different 12-nets. Any expanded net at depth \(4\ell\) projects to a valid old 4-net by the isolated full trace witnesses. Consequently an expanded net with at most 12 marks must belong to one of three cases.

1. **At most 11 marks.** Already excluded by the rank-SCC proof for the two old 11-net masks.
2. **Twelve occupied clouds.** Its occupied set is one of the 309 old 12-nets, with one arbitrary rank per cloud. The ordinary supporting-sphere comparison graph gives contradictions for 298 of these sets, by bidirectional complement paths forcing three literals to equal 1/2. Each proof path is reconstructed and independently checked (5,102 directed comparisons in total). Exactly eleven occupied-set masks remain:
   \(4525663,5194443,6101579,6101582,6115915,6115918,6115946,6144601,7885643,7950923,14533201\).
3. **Eleven occupied clouds but twelve marks.** Its occupied set is one of the two old 11-nets, and precisely one occupied cloud has two marks. There are 22 possibilities for this cloud. Omitting every literal contribution from that doubled cloud in (1) leaves a sound necessary system on the remaining singly marked cloud ranks. This makes no assumption as to the doubled cloud's two positions.

For **all eleven** remaining one-per-cloud cases and **all twenty-two** doubled-cloud cases, (1) makes the normalized rank system infeasible. The certificates are elementary integer Farkas sums. Rewrite each capacity inequality as \(A_j x\le b_j/64\), with integer row \(A_j\) (coefficients in \(\{-1,0,1\}\)) and integer numerator \(b_j\). Add the bounds \(x_i\le1\), retaining \(x_i\ge0\). Each stored certificate lists positive integer weights \(w_j\), using between 3 and 13 specific real support inequalities or coordinate bounds. Direct summation yields
\[
                    \sum_jw_jA_j\ge0\quad\text{coordinatewise},
                    \qquad\sum_jw_jb_j<0 .
\]
Multiplying by \(x\ge0\) gives the impossible inequality \(0\le(\sum w_jA_j)x\le(\sum w_j b_j)/64<0\). No rational numerical tolerance enters this calculation. The rows from genuinely three-site projection spheres are included only with signs certified by the physical adjustment above. Example strict negative integer sums are -1317, -250 and -382 for three remaining one-per-cloud masks, and -2112, -3968 and -256 for three doubled-cloud choices. All 33 are checked afresh, not just the examples.

The dependency-free replay independently reconstructs the coarse/support inventories by BigInt exact geometry, exhausts all listed 10/11/12 sets, checks every SCC path, builds the actual refined support/sign bank, verifies that each frozen rank-inequality row comes from it and that its dot-product form is precisely (1), and validates the 33 integer weighted sums. It does not invoke an LP solver; the certificates are the verified verdict.

**Conclusion:** No expanded free 4ℓ-net can have twelve or fewer marks. Together with exact high-depth preservation for odd multiplicities this gives a newly verified asymmetric dilation phenomenon. It still does not show that a low-net of size 13 works, nor whether near-optimal low and high nets nest after enlargement. The sample remains a concrete distinct-site example; no full general-position or whole-window extremal claim is made.
