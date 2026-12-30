
# The leading true safe omission of a two-digit mixed-radix cylinder stock is m+n

This is about the complete ordinary three-dimensional ball family on an explicit rational stock, not merely the designated paths of main notes/78_mixed_radix_paths.md. It proves that this particular original two-digit construction cannot yield a smaller leading omission constant when arbitrary true balls are added. It is not an upper or lower sharp coefficient for all spatial stocks. In the square case N=m² its maximum safe omission is (2+o(1)) sqrt(N).

## 1. Physical stock and finite scale

Take integers m≥25,n≥8, set M=max(m,n), choose integer D≥10000 M³, and use row-major labels i=rm+j, 0≤r<n,0≤j<m. Put
\[
 t_i=jD^{-1}+rD^{1-2m},\quad w_i=D^{-4(i+1)},\quad x_i=\frac{2w_i}{1+w_i^2},\quad
 p_i=\left(x_i,\frac{1-t_i^2}{1+t_i^2},\frac{2t_i}{1+t_i^2}\right).
\]
These are distinct true rational points on the unit circular cylinder. Let α_3 be the maximum size of a subset S containing no exact three-trace of an ordinary ball. By an arbitrarily small strict perturbation of the center and shrinking the radius, a finite ≥3 trace contains an exact three-subtrace; conversely an exact three-trace is such a range. Thus α_3 is exactly the maximum safe omission for hitting every range of at least three sites.

For this parametric family we prove
\[
 m+n-11-L-\left\lfloor\frac{n-7}{L+1}\right\rfloor\ \le\alpha_3\le m+n-1,
 \qquad L=\lfloor\sqrt m\rfloor.
\]
In particular α_3=m+n-O(sqrt(m)+n/sqrt(m)) and the ratio α_3/(m+n) tends to 1 as m tends to infinity (uniformly for n≥8). The explicit sufficient D is larger than the fixed D=64M in the main note; the result does not assert the same lower bound at that smaller scale.

## 2. Four and five determinant signs from a strict leading-cost criterion

Call j the column of label i. For distinct labels i<j, the leading term of t_j−t_i has exponent 1−2 times its pair cost, where the pair cost is 1 for different columns and m for equal columns. Its leading coefficient is the nonzero column difference in the first case and the row difference in the second. For an ordered triple J, its Vandermonde determinant V(J)=product of the three ordered pair differences has leading cost
\[
 C_J=3+(m-1)E_J
\]
where E_J is the number of equal-column pairs in J (0,1 or 3), exponent 3−2C_J, and nonzero integer leading coefficient. Its sign is the sign of the actual Vandermonde for large D, equivalently the alternating sign in angular t-order.

Multiply each affine row [1,x,y,z] by its positive 1+t². The fixed column transform to (1,t,t²,X=x(1+t²)) has determinant +1/4: from columns (1+t²,X,1−t²,2t), the new columns are (first+third)/2, fourth/2, (first−third)/2, second. The fifth lifted coordinate is ||p||²=1+x²; subtract the first scaled column and do the same transform to obtain (1,t,t²,X,Y=x²(1+t²)). Thus the determinant signs are unchanged.

For a sorted affine four-tuple G, expansion of X on row i at zero-based position s has leading exponent −1−2(2i+C_{G\i}), and its leading sign is (−1)^{s+3} times the Vandermonde sign of the remaining triple. For sorted five-tuple F, expanding X,Y on rows i<j uses the minor (1+t_i²)(1+t_j²)x_i x_j(x_j−x_i), whose leading term is negative, of exponent −8(i+1)−4(j+1), coefficient −8. The complete expansion term has leading exponent −9−2(4i+2j+C_{F\{i,j}}) and leading sign (−1)^{s+t} times the remaining Vandermonde sign, where s,t are the zero-based row positions. The unique minimum expansion cost therefore determines the respective determinant sign.

For clarity this dominance holds for the stated finite rational D, not just in a formal limit. Each |t_i|≤2M/D, and each pair difference has relative error ≤2M/D² from its leading nonzero term; the three-factor Vandermonde relative error is ≤10M/D². Each x_i has relative error ≤D^−8 from 2D^−4(i+1); each 1+t_i² differs relatively from 1 by ≤4M²/D²; and x_j−x_i, i<j, differs relatively from −2D^−4(i+1) by ≤D^−8+D^−4. Multiplying these factors gives a relative error ≤1000 M²/D² for each complete expansion term (the individual errors are small and there are at most eight factors). Divide out the positive common 2D^−1−2 minCost or 8D^−9−2 minCost. The remaining leading integer coefficients have magnitude at most M³, and all nonminimal costs are at least one larger, giving an extra factor at most D^−2. With at most four or ten terms, the absolute error from replacing minimal terms by their leading integers and discarding other terms is at most 100000 M^5/D²<1/2. A unique minimum term has an integer coefficient of magnitude at least one; its sign is therefore exact.

### Earliest-pair determinant lemma

Let F be five sorted labels with the first two denoted a,u. Assume u's column is a singleton in F, and every tail label that shares a column with any other label of F has index greater than u+m−1. Then every affine four-subdeterminant of F is dominated by its earliest row, and the lifted five-determinant is dominated by its earliest pair (a,u).

For an affine four-tuple G⊂F, its earliest row e is a or u. Compare deleting another row j: the change in the equal-column-pair count of its remaining triple has magnitude at most two, because the two triples share two labels. If j is a singleton in F, deleting it removes no same-column pair from G, whereas deleting e can only remove some; hence deleting j cannot yield a smaller Vandermonde cost. The extra 2(j−e)>0 makes e strictly better. Otherwise j is a repeated tail label and j−e>m−1; the extra cost strictly exceeds the possible savings 2(m−1). Thus the minimum is unique.

For the lift, compare removing the earliest pair (a,u) against another sorted pair (i,j). Write R for the newly removed tail labels, and B for the corresponding newly retained labels of {a,u}. Changing the remaining triple by swapping each member of R back out and inserting a member of B can reduce its equal-column-pair count by at most two for a repeated tail label and by zero for a singleton tail label. If q repeated-tail labels are newly removed, the Vandermonde cost savings are therefore at most 2q(m−1). The non-Vandermonde cost increases by
\[
 4(i-a)+2(j-u)\ge2[(i+j)-(a+u)]=2\sum_{z\in R}(z-\pi(z)),
\]
where \(\pi:R\to B\) is any bijection. Each repeated z has z−π(z)>m−1, each other z has z−π(z)>0. Thus the cost increase strictly exceeds the possible savings, also when q=0 (since the pair changed). The earliest pair is the unique minimum.

### A positive three-point circuit

Under the lemma's hypotheses, write F=(f_0=a,f_1=u,f_2,f_3,f_4). Suppose the last four angular positions have alternating pair colors {u,q} and {b,c}, with {a,b,c} the intended positive triple. Orient the affine circuit coefficients (-1)^i det A_{F\f_i} by multiplying them by the sign of the lifted determinant. Their sum times ||p||² is then the absolute nonzero lifted determinant, and their mass and first moment sum to zero. The earliest-row/pair signs show that the coefficient at a is positive and the one at u is negative: both relevant determinant signs are governed by −sgn V(f_2,f_3,f_4), and the cofactor sign for u contributes a minus. Among the four later labels, the signs are, up to a common factor, the alternating affine cofactor signs of their ordered t-parabola quadruple (since each four-minor deletes the earliest row a in its leading term). Thus signs alternate in increasing t-order. By the stated angular alternation, the positive support is exactly {a,b,c} and the negative support exactly {u,q}. This circuit forbids an ordinary ball containing exactly a,b,c while excluding u,q: a strict separating ball power has negative sum against this signed circuit, whereas affine moments cancel and the quadratic sum is strictly positive. A finite closed-ball trace can be made strict by a sufficiently small radius expansion.

## 3. A general safe subset criterion on the rectangle

A subset S is safe if all the following hold:

* Selected columns are in 1,...,m−4, and any two selected columns in the same row differ by at least three.
* Every pair of consecutive occurrences of a selected column is separated by at least two rows. Every occurrence before a later occurrence is the minimum selected column of its row.
* Whenever two consecutive rows are both occupied, the minimum selected column in the later row is at least four larger than the maximum selected column in the earlier row.
* The last row is unselected.

Proof: take any selected triple T=(a,b,c) in increasing axial index. Choose u=a+d with 1≤d≤3, in the same row as a, u<b, and with column different from b,c. If a,b share a row, their spacing≥3 leaves the two offsets 1,2 available, and at most one is excluded by c. Otherwise all three offsets precede b, and at most two are excluded. The reserved top columns guarantee no wrap. The column of u differs from every selected label of T.

Choose the fifth label q as follows.

(a) If b,c have the same column, take q in that column one row after b, between b,c in row and angular order (repetition spacing≥2). The angular direction u lies outside their narrow interval, so u,q and b,c alternate. The rows of a,b are distinct: otherwise b, which repeats later, would not be its row minimum. If these rows are adjacent, the ascent margin gives b−u>m−1; if separated by ≥2 rows, the same bound follows from the label range. Hence b,q,c are all far repeated tail labels, including when a is in that same column.

(b) If b,c have different columns and the column of u is strictly between them, use q at column zero of the last row. It is on the opposite angular arc and is a singleton column.

(c) Otherwise, if a column strictly between the columns of b,c differs from the column of a (the column of u is outside), use that column of the last row for q, again a singleton and on the opposite angular arc.

(d) In the remaining case the two columns of b,c differ by at most two (otherwise an interior column avoiding a exists). Choose q of column c in the neighboring row just toward b's angular direction: the predecessor row of c if col(c)>col(b), and the successor row otherwise. This lies strictly between the directions b,c and is available because the selected last row is omitted and c is not in row zero in this case. Indeed if all three are in row zero, the b,c column gap is ≥3, so (c) or (b) would apply. It is not a selected member of T: b has a distinct column, and if a shares the column of c, the repeated rows of a,c are separated by ≥2.

We check the far-tail condition in (d), the only new repeated tail column introduced in (b)–(d). If q is a successor, its row is at least two after that of a, so q−u>m−1. The label c itself is also far, since its row is later than that of a and adjacency forces ascending columns. If q is a predecessor, c cannot be in the row immediately after a: if b shares c's row their column gap is at least three, and if b shares a's row the ascent gives a gap at least four, both contradicting this exceptional case of column gap ≤2. If c is two rows after a, b either shares a's row (then col(b)>col(u)), is in the intervening adjacent occupied row (again col(b)>col(u)), or shares c's row (excluded by gap≥3). Since col(c)>col(b), the predecessor row of c still puts q−u>m−1. If c is at least three rows later, its predecessor is at least two rows after a and is automatically far. In all cases c is also far.

All original repeated tail labels, apart from the already handled case b,c same column, repeat the column of a in a row at least two later, and are likewise far from u. The newly chosen q either is a singleton or repeats c far from u, except case (a) already checked. Thus F's first two labels are a,u, the column of u is a singleton, and every repeated tail label has index >u+m−1. The angular positions of u,q alternate with b,c by construction, including the same-column case (a), since same-column t increases strictly with row. Section 2 yields an actual positive circuit on T and negative support u,q. The three selected sites cannot be an exact ball trace. The argument applies to every selected triple, including three sites in one row and three sites in one column. Hence S is safe.

## 4. Filling the rectangle with a safe subset of the claimed size

Let L=floor(sqrt(m)); for m≥25, 4L≤m−1. Reserve the L cycle columns 1,5,...,1+4(L−1). Distribute every other column from 1,...,m−4 among three special rows numbered 0,2,4 according to its residue modulo three. These columns are each selected exactly once, and selected within-row spacings are ≥3. Rows 1,3,5 are empty. In rows 6,...,n−2 select a single cycle column successively in increasing order, and insert one empty row after every complete list of L columns before restarting. Row n−1 is empty. The cycle columns are disjoint from the special rows; their repeated occurrences are nonadjacent and all their rows have one site. Consecutive occupied cycle rows increase by four. Thus all hypotheses of section 3 hold. The exact size is
\[
 (m-4-L)+(n-7)-\left\lfloor\frac{n-7}{L+1}\right\rfloor
 =m+n-11-L-\left\lfloor\frac{n-7}{L+1}\right\rfloor .
\]
An alternative interleaved descending-chain construction, supplied and audited in the replay, also gives 2m−O(sqrt(m)) on squares, but is not needed for this stronger rectangular bound.

## 5. Matching upper leading coefficient on this same stock

For completeness an actual ball realizes every no-carry three-corner trace (r,j),(r,j'),(r',j') with r<r' and j<j'. This is the two-digit case of the main note's construction, and follows directly as follows. Let a=rm+j, b=r'm+j', let v_i=((1−t_i²)/(1+t_i²),2t_i/(1+t_i²)), let A=x_a, and use ball center (A,A²v_b), squared radius A²+(1−A²)². With z=x_i/A, its strict inside criterion is
\[
 U=||v_i-v_b||²=\frac{4(t_i-t_b)^2}{(1+t_i²)(1+t_b²)}<2z-z².
\]
The given scale ensures (t_i−t_b)²/2≤U≤4(t_i−t_b)² and D^−4(i−a)/2≤z≤2D^−4(i−a). For i<a, z>2; for i≥a, z≤1. If i≠b and p is the first differing digit of i,b, let M_p=1 or m. Then D^{1−2M_p}/2≤|t_i−t_b|≤2M D^{1−2M_p}. If i−a<M_p, U<z/2; if i−a≥M_p, U>2z. The first inequality follows from U/z≤32M²/D², the second from U/z≥D²/16 after the conservative displayed bounds (weakening the second constant further would still suffice). Label b itself has U=0. Different-column outsiders can only be included at label a; equal-column labels other than b are included exactly when they are the unique occurrence of column j' in indices a,...,a+m−1. In the no-carry case this is (r,j'). Thus the asserted actual three-corner trace is strict.

Any safe subset avoids these corners. In each nonempty row, every selected column with a later selected occurrence must be the minimum selected column of that row, since otherwise an earlier column in that row, this column, and its later occurrence form a forbidden corner. Hence at most n−1 selected labels are non-final occurrences of their columns (one per row except the last occupied row), and at most m are final occurrences. The safe subset has size ≤m+n−1. Together with section 4 this proves the exact leading constant for true arbitrary ball traces on this stock.

## 6. Exact controls and scope

The witness replay audits only actual selected triples, not trace count surrogates. Across the rectangular special-row construction it verifies 579,577 selected triples and 13,909,848 unique-minimum cost comparisons, including 1,424 triples all in one column and 13,973 all in one row. The alternative chain construction adds 1,007,600 triples and 24,182,400 strict minimum comparisons. All provide the required positive circuit support.

For 14 representative witness circuits of every witness type, including one full same-column and one full same-row selected triple, independent literal rational-coordinate Bareiss determinants verify the five affine minors, lifted determinant, all four exact homogeneous affine residuals, and the exact quadratic cofactor identity. Some literal lifted determinants have over 200,000 decimal digits. These controls use D=10000 m³ on square stocks, not a numerical epsilon.

Additional separate complete catalogue controls on the same coordinate formula (or generic positive axial coefficients in the odd m=7 case) give maximum exact safe omissions 9,12,13 for 6×6,7×7,8×8. Those finite maxima use full exact leading multisum signs with a finite scale guarantee and an exhaustive independent-set coloring branch replay; no search cutoff is reached. The complete ball catalogue follows by relaxing each strict trace chamber on four affine power coefficients to weak inequalities: full affine rank gives a pointed polyhedron; a vertex has exactly four contact sites by general position. Its sphere interior plus arbitrary contact subset gives the strict trace, and independent perturbation of the four contacts gives the converse. At a branch selecting a set S, put an incompatibility edge between two remaining labels v,w if some selected s gives a true triple {s,v,w}. No future independent extension can select both endpoints. Color the complementary compatibility graph greedily; its color count bounds the size of any extension. Branch exhaustively in descending color order, adding a vertex only if it completes no existing triple, removing every incompatible candidate, and updating the graph. A prefix is pruned only if its selected size plus that valid color bound cannot exceed the known literal safe-set lower bound. Thus completed branch search proves the exact maximum. They are not used to infer the asymptotic statement. The unrestricted H(16,3) problem and universal extremal leading coefficient remain open.
