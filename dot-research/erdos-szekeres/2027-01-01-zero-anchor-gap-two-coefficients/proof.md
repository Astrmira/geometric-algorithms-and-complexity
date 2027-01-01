# Two-sided anchored code theorem for zero-cost gaps of width two

Notation as in the repository’s stretch.md: x-ordered general-position planar points, U_ij and C_ij the maximal increasing/decreasing-slope chain lengths in edges, H_ij=U_ij+C_ij; E_i≥u_i=max_j U_ji, F_i≥v_i=max_j C_ij, t_i=E_i+F_i−D≥0, F_i+E_j≥D+H_ij−1 for i<j.

## Anchored two-sided codes

Let L,R be two labels with L<R and H_LR≤3. Let I be the labels strictly between them. For any i<j in I, L,i,j,R cannot be four vertices of a convex quadrilateral: both extremes would be L,R and its lower and upper chains would imply H_LR≥4. Hence one of i,j is in the interior of the triangle formed by the other and L,R (GP excludes boundary). In either case the orientations of (L,i,j) and (i,j,R) have opposite signs. This also follows directly from their barycentric coordinates. The point-set size is arbitrary.

Perform two separate slope event scans of the complete graph on L,I,R. All slope comparisons are exact. Ties between parallel disjoint edges may be resolved arbitrarily since edges sharing an endpoint cannot tie in GP. Only the following coordinates are maintained for interior labels.

Ascending (+) scan: X_i is the best length minus one of an increasing-slope chain from L to i using processed edges; before the direct edge L,i is processed this coordinate is inactive, with displayed value zero. Y_i is the best length minus one of a decreasing-slope chain from i to R with processed edges, likewise inactive until direct i,R. A direct anchor edge activates its coordinate at zero. At an interior edge i<j, if X_i is active, update X_j to max(X_j,X_i+1); if Y_j is active, update Y_i to max(Y_i,Y_j+1). For these updates, the target coordinate is already active: the direct slope L,j is strictly between L,i and i,j when L,i precedes i,j; similarly i,R between i,j and j,R when j,R precedes i,j. Each legal extension maintains increasing/decreasing slopes in the indicated chain. Conversely every chain of the indicated kind is considered in the appropriate scan order, so the final coordinates are X_i=U_Li−1,Y_i=C_iR−1. Record a zero per unit X increase and one per unit Y increase, starting from empty word for every label. No letters are needed on activation. The word W_i^+ traces a coordinatewise nondecreasing unit lattice path from (0,0) to this endpoint.

Descending (−) scan uses exactly the reverse slope order and swaps the two chain types, so the final coordinates are X_i=C_Li−1,Y_i=U_iR−1. The same activation and update argument holds, with inequalities reversed. Obtain W_i^−.

Now consider i<j. If ori(L,i,j)>0 and ori(i,j,R)<0, then the slope of i,j is greater than each of the four direct anchor slopes L,i; L,j; i,R; j,R. At its ascending event all four coordinates of the two labels are active. Immediately after the updates, X_i<X_j and Y_i>Y_j. Both incomparable lattice positions occur on the two words’ unit lattice paths. Consequently neither word W_i^+,W_j^+ is a prefix of the other: otherwise the two paths would lie on a common coordinatewise monotone path. If the two orientation signs are reversed, the same argument applies in the descending scan. Thus for every distinct pair, either their + words are prefix-incomparable or their − words are prefix-incomparable.

The total number of zeroes in the two words of i is H_Li−2 and the total number of ones is H_iR−2.

## Coefficient-wise two-sided packing (stronger than Bernoulli bound)

Suppose nonnegative integer e_i,f_i satisfy e_i≥H_Li−2, f_i≥H_iR−2, and N≥e_i+f_i for all i. Extend W_i^+ by the additional e_i−(H_Li−2) zeros and f_i−(H_iR−2) ones in any fixed order. Keep W_i^− unchanged. Extensions preserve prefix-incomparability where present.

For label i, prescribe that extended W_i^+ is a prefix and reverse(W_i^−) is a suffix of a length-N binary word. The total prescribed length is e_i+f_i≤N; within a label no prefix/suffix overlap occurs. These sets of words are pairwise disjoint even when their individual prefix lengths differ: a common word would have two prefix-incomparable prefixes in a mode, which is impossible. For the minus mode apply the same argument to the common word read backwards. Therefore for every integer B,
```
sum_i binom(N−e_i−f_i, B−e_i) ≤ binom(N,B).
```
Out-of-range binomial coefficients are zero. This is a direct integer packing proof; in particular no assumption that max plus length + max minus length≤N is needed. Taking the product Bernoulli measure of two independent infinite binary strings instead alternatively yields sum p^e_i(1−p)^f_i≤1 for all 0<p<1; the incompatibility proof is the same.

## Application to stretch tables

Let L,R be zero-cost labels of a feasible stretch table with E_L=a,E_R=a+2. Since F_L=D−a and F_R=D−a−2, their cross inequality forces H_LR≤3. For each interior i put e_i=E_i−a−1 and f_i=F_i−(D−a−1). The anchor-to-i and i-to-anchor constraints yield e_i≥H_Li−2 and f_i≥H_iR−2, so both are nonnegative. Also e_i+f_i=t_i. Apply the packing with B=A−a−1 to obtain, for every N≥max t and every A,
```
sum_(L<i<R) binom(N−t_i,A−E_i) ≤ binom(N,A−a−1).
```
That is precisely the capacity of the unique unused integer level between the two zero-cost anchor levels. No use of the unproved weighted stretch conjecture or ES beyond the trivial quadrilateral interpretation.

For successive zero-cost anchors, E must strictly increase since the cross inequality is E_R−E_L≥H_LR−1≥1. If the gap equals1 there can be no intermediate label (any intermediate with anchors forms a triangle so H_LR≥3). A zero-cost anchor at E=0 has u=0 and thus is the first label; one at E=D has F=0 and v=0, thus last. Consequently:

**Corollary.** Every feasible stretch table whose zero-cost labels include E=0,D and whose successive zero-cost E gaps are all ≤2 obeys the full original coefficient inequality z_A≤w_A for every A,N. Each anchor contributes binom(N,A−E_anchor), each gap2 contributes at most its sole missing level, and gap1 no points. This includes saturated zero-cost anchors. If D=0, the hypothesis requires the sole zero-cost anchor to be both first and last; the conclusion is immediate. The theorem is not a claim for larger gaps, incomplete boundary anchors, or general stretch tables.

## Native audit

The provided verifier uses independent exhaustive subset orientation rank calculation and exact rational slope sorting. It checks every input pair of anchored codes, final anchored lengths, literal finite-word packing at all relevant N and binomial coefficients, including padded prescribed counts. It also tests actual stretch tables with zero anchors covering all levels up to width2. See results.json for the exact deterministic run.
