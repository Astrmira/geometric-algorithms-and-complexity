# Sharper even-m three-projection gap obstruction, with sharp order of the correction

For a finite motif M of m distinct points of the two-dimensional unit torus, consider the three circle projection lists x, y, x+y modulo 1. Let g(M) be the maximum cyclic gap over these three lists, counting only distinct residues in each list. Define g_m as the infimum over such motifs. For every even m≥2:
             1/m+2/(3m²) ≤ g_m ≤ 1/(m−1).               (1)
For m=2, the exact value is 2/3, and for m=4 it is 1/3. For every even m≥4 the lower inequality in (1) is strict. Thus the even-m correction to the unavoidable average gap 1/m has the **sharp order m^(−2)**, independently of lattice realization. For odd m, g_m=1/m (equipaced diagonal motif since doubling permutes the odd group).

This also strengthens the preceding periodic all-rotation ellipse motif result. With the same notation (ellipse area πs, ratio K, period motif count m, normalized density δ=s m/A), every cover with even m satisfies
              mδ > (√3 K/8)(1+2/(15m)).                 (2)
The elementary strip bound for all m is unchanged. This multiplies the previous explicit 1/(30m) parity correction by four. No claim is made that the coefficient in (1) or (2) is optimal for even m≥4.

## 1. Balanced-mean strengthening of the projection error argument

Suppose one circle list of m distinct residues has largest cyclic gap≤(1+η)/m. After choosing the first residue α and a cyclic increasing lift, write it as
          x_i ≡ α+i/m+e_i,    i=0,...,m−1.
The cyclic increments e_(i+1)−e_i, including the last-to-first increment, are at most η/m, since they are the actual cyclic gaps minus1/m. Sort the real errors e_i to values E_0≤...≤E_(m−1). Then
                   E_(i+1)−E_i ≤ η/m.                   (3)
Indeed if some pair of adjacent sorted values had a larger gap, any traversal of the original cyclic order from a member below that gap to a member above it would contain a positive increment at least the gap, a contradiction. This simple sorting lemma gives the stronger range bound ≤(m−1)η/m<η.

If m=2n is even, the difference between means of the errors over any two complementary n-element subsets has absolute value at most η/2: it is maximized by taking the largest n errors minus the smallest n, and (3) gives E_(i+n)−E_i≤nη/m=η/2 individually. If all original gaps are strictly smaller than (1+η)/m, (3) and the balanced-mean bound are strict.

Now suppose all three projection gaps are strictly less than (1+2/(3m))/m. Set η=2/(3m). All m residues in each list are distinct, since (1+η)/m<1/(m−1). Index by sorted x order and write
  x_i ≡ α+i/m+e_i,
  y_i ≡ β+π(i)/m+f_i,
  z_i ≡ γ+σ(i)/m+h_i,      z_i=x_i+y_i mod1,
where π,σ are permutations. The real residuals r_i=e_i+f_i−h_i all lie in a real interval of length strictly less than3η=2/m, by their separate range bounds, and satisfy
      r_i ≡ γ−α−β − (i+π(i)−σ(i))/m  (mod1).
Thus in this real interval they take at most two distinct values, and if two, those values are separated by exactly1/m. (They belong to one translate of (1/m) Z as real numbers; this statement includes the modulo-one wrap.) A single value would contradict the even-m sum of labels as before. If there are two values, their counts must be equal: the corresponding integer residues differ by one modulo m, and
    Σ_i(i+π(i)−σ(i)) ≡ m(m−1)/2 ≡ m/2   (mod m).
If one level has k labels, the sum residue is ±k, so k=m/2. Therefore the difference between the means of residuals over these two groups is exactly1/m. But it is the sum/difference of balanced means of e,f,h; each has absolute value strictly less than η/2. This bounds their total by strictly less than3η/2=1/m, a contradiction. This proves the lower bound of (1).

## 2. Equality, upper controls, and correct quantifiers

If all maximal gaps are merely at most the displayed lower threshold then the same argument applies, with weak increment/mean bounds but strict total range (<2/m). Two levels of equal counts still occur, and equality is required in all three balanced-mean bounds. For one error list, equality in the paired sorted differences E_(i+n)−E_i≤nη/m requires every intervening sorted gap to equal η/m; the union of these paired intervals covers every adjacent sorted gap. Thus all errors are distinct and form one arithmetic progression with step η/m. In the original cyclic order the errors can increase only by one such step. Beginning at the minimum, the index order is forced to visit each increasing level successively (a downward step would revisit an already used level), then make the final drop back to the minimum. Consequently the actual residue list consists of a phase plus m consecutive multiples of
                     G=(1+η)/m=(3m+2)/(3m²)
modulo1: there are m−1 large equal gaps and one small closing gap. This reasoning holds for all three lists.

Index the three G-step progressions using permutations again. Actual addition mod1 forces
                G(i+π(i)−σ(i)) ≡ constant (mod1).
For even m≥4 the reduced denominator D of G is at least3m²/4: every odd prime dividing 3m² is coprime to 3m+2 unless it divides both m and2, which is impossible, and the possible common power of two divides4 (if 4|m, the numerator has valuation exactly1; otherwise the denominator has valuation2). Thus D≥3m²/4>3(m−1). All label integers i+π(i)−σ(i) have range width at most3(m−1), so congruence modulo D forces all as the same actual integer. Their sum divided by m is (m−1)/2, not an integer. This contradiction excludes equality for all m≥4. The optimum is attained on the compact space of m-tuples allowing repeated residues (each circle's maximum gap is twice its covering radius, hence continuous under finite point-list movement) (physical points may be distinct as in the infimum); any limiting repeated physical point would already force a projection gap≥1/(m−1), which is above this lower threshold, so nonattainment cannot erase the strict inequality.

For m=2, the actual motif {(0,0),(1/3,1/3)} gives gaps 1/3 and2/3 in all three lists, attaining the lower threshold2/3. For all even m, take the odd m−1 diagonal uniform motif and add any other distinct torus point. Adding points cannot increase a cyclic largest gap, so this gives the upper 1/(m−1). Its difference from1/m is 1/[m(m−1)]=Θ(m^(−2)), establishing the claimed sharp correction scale without claiming the optimal coefficient. For odd m, the m-point diagonal uniform list has all three uniform projections, exactly average gap1/m.

## 2a. The exact four-point constant g_4=1/3

Suppose g(M)<1/3 for four sites. Every projection list is distinct. In any of its cyclic orders, adjacent pair differences have circular distance <1/3, while each opposite-rank pair's directed difference lies in (1/3,2/3): each sum of two consecutive gaps is <2/3 and so is its complement. Thus each projection defines a perfect matching of the four labels formed by its two opposite pairs.

We may treat any two of the three coordinate lists as summands, possibly negating one or both lists, because x+y=z can also be written x−z=−y and y−z=−x; signs preserve gap magnitudes and opposite matchings. If two lists have the same opposite matching, use them as summands. Their cyclic orders are then the same or reversed, up to choice of start. If reversed, each adjacent pair in one has adjacent step in the opposite direction in the other, so the sum coordinate's difference has circular distance <1/3. For each opposite pair the two summand differences lie in (1/3,2/3), and their sum modulo1 again has circular distance <1/3. Then all six pairs are adjacent in the sum list, impossible. If the orders are the same, their two opposite pairs again become adjacent in the sum list. Thus the sum list's opposite matching consists of two of the four adjacent edges of the common cyclic order. Across each of these two edges the unwrapped sum of the two clockwise gaps is <2/3; across the two other edges it must be <1/3 (it is already <2/3, and the pair is adjacent in the sum list). Summing the four inequalities gives strictly less than two, contradicting the fact that each summand's four clockwise gaps sum to one.

Otherwise all three opposite matchings must be distinct. The two summand cyclic orders then share exactly two adjacent edges, forming the third possible matching of the four labels. Exactly one of these common edges is traversed in the opposite direction by the two summand cyclic orders (fix the first order 0,1,2,3; the other order with different matching is, up to reversal and rotation, 0,1,3,2 or 0,2,1,3; their two common edges have one equal and one opposite direction in either case). Along that opposite-direction common edge the sum list's circular difference is <1/3, so the edge is adjacent there, whereas the third matching requires it opposite. This is impossible. Thus some projection gap is at least1/3; the three-point uniform diagonal motif plus an extra distinct point achieves at most1/3, proving the exact value.

## 3. Application to all-rotation periodic ellipse covers

The preceding strip packet proves that if a periodic motif came within a relative factor 1+ε of the basic lower mδ>√3 K/8, then the three directions of a reduced period basis v,w,w−v give normalized residue max gaps
              g_i < (1+5ε)/m,
provided ε≤1/8. That proof uses only short-vector geometry: normalize L=1; near equality forces A=h<√3/2(1+ε), u∈[0,1/2] with 1/2−u<4ε. Thus all three direction lengths squared≤1+8ε, and the strict physical gap bound yields (m g_i)²<(1+8ε)(1+ε)≤1+10ε. Their residue lists are precisely y,−x,−(x+y), up to sign. Taking ε=2/(15m)≤1/15, the three gaps are strictly below (1+2/(3m))/m, impossible by Section 1 for even m. This yields (2), including its strict endpoint. The earlier necessary period-length inequality and m=1 asymptotic interpretation remain unchanged.

## 4. Independent exact controls

The replay verifies the sorted-error and balanced-mean statements on rational cyclic gap stocks (including extremal one-drop sawtooth cases), tests the exact m=2 sharp physical motif, and constructs the odd and even-upper physical motifs across many m. It also independently checks the equality-denominator bound and uses the preceding rational physical gap-empty-ellipse test for multiple actual near-hexagonal even motifs against the strengthened 2/(15m) correction. The exact replay covers 189 cyclic error stocks (9 exact sawtooth equalities), 3780 balanced-partition control comparisons, 99 equality-denominator checks, 50 odd/even-upper physical motifs, and 88 strengthened physical strip obstruction stocks with 22550 actual powers and 880 avoided tangencies. It also exhaustively verifies all six four-point cyclic-order comparison cases and the literal g4=1/3 upper witness. These data illustrate the new arithmetic estimate; the universal argument does not depend on finite enumeration.
