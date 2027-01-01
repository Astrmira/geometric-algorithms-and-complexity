# Blocking-leaf guillotine refinement: C≤2/21

**Theorem.** For m,n positive physical consecutive-neighbor interval partitions, with widths a_i=g_(i−1)+g_i, b_j=h_(j−1)+h_j from strictly positive gaps, any disjoint family of open sum windows obeys
  P ≤ (4/21)(m+2)(n+2).                               (1)
In fact for m,n≥2 except the special 2×2 perfect matching root, the same right side minus 1 is an upper. Consequently the common conic and microscopic analytic generic worst metric-palette coefficient C satisfies
  1/12 ≤ C ≤ 2/21 = 0.095238095...
This strictly improves the previous 1/10 upper by analyzing the exact configurations that consume the width-debt tree's zero slack. No sharp value is claimed.

The earlier width-debt upper is a prerequisite, but its algebraic inequality remains identical: in any contiguous subrectangle either every row and column count is exactly one (perfect matching), an outer boundary row/column is empty, or two consecutive rows or columns have at most one selected cell in their union. This follows by summing disjoint window lengths and expanding into the strictly positive physical site-gap widths. We further use the elementary local conflict of horizontally or vertically neighboring selected cells and opposite-diagonal neighbors: their open sum windows overlap. Main diagonal neighbors, by contrast, may touch at a common endpoint and are allowed.

## 1. Exact slack tree

Let A(m,n)=(m+2)(n+2) denote padded index area and F(m,n)=A(m,n)/5−1. For m,n≥2 construct the exact guillotine decomposition of the prior width-debt proof, stopping at a one-axis rectangle (one dimension is zero or one) or a perfect matching. A unary node removes one empty outer boundary line. A binary node removes two consecutive rows or columns carrying b∈{0,1} selected cells — called its bridge count — and splits into the two remaining contiguous child rectangles. The other dimension of a binary node is at least two, so no 1×1 terminal can occur; an empty-axis terminal always has other dimension ≥2. Every node's selected cells are exactly the restriction of the original physical pack.

For any node define slack S=F−P. Its terminal slack is nonnegative by the earlier finite induction. If a unary node removes area ΔA≥4, its slack equals the child's slack plus ΔA/5. For a binary node, the padded areas of its two children sum exactly to its own, and its slack equals the sum of child slacks plus 1−b. Thus at the root
  A = Σ_terminal A_l + Σ_unary ΔA_u,
  S = Σ_terminal S_l + Σ_unary ΔA_u/5 + Z,             (2)
where Z counts the binary nodes with bridge count zero. The other binary nodes cost no slack. These are exact finite identities, not asymptotic estimates. The objective is to prove A≤105 S for every nonspecial root, improving the previous P≤A/5−1 to P≤A/5−1−A/105=(4/21) A−1.

## 2. Blocking terminals

Call a terminal **special** in either of these cases:
- a 1-by-t or t-by-1 rectangle with odd t≥3, having the full maximum (t+1)/2 selected cells;
- a 2-by-2 perfect matching with both cells selected.

In the first case the only maximizing one-axis independent pattern occupies positions 1,3,...,t, since adjacent positions cannot both be selected. In the second case the matching must be the main diagonal, since the opposite diagonal is forbidden.

Every special terminal blocks *each entire outer side*: any selected cell on the immediately adjacent outside row or column over the same side span would conflict with one of its actual selected cells. For a 1-by-odd row, an adjacent row on either side is blocked by the alternating occupied columns: equal columns and opposing diagonal neighbors cover the full odd-length column span. The left/right ends are blocked by their occupied boundary cell. Transpose for a column. For the main-diagonal 2-by-2 pattern, the upper/lower boundary row's occupied corner conflicts with both cells on the corresponding adjacent outside row, and the same holds at the left/right side. This is an exact index-local geometric exclusion, independent of actual width ratios.

The special 1-by-t terminal has
  A_l=3(t+2),   S_l=(t−3)/10,
and the special 2-by-2 has A_l=16, S_l=1/5. Hence with the excess functional
  e_l=A_l−105 S_l
the sole zero-slack special types are 1-by-3 and its transpose, each with e_l=15. Every positive-slack special type has e_l≤0: for t odd≥5, e_l=15−(15/2)(t−3)≤0; for 2-by-2, e_l=−5. This is why special terminals include the near-tight 1-by-5 and 2-by-2 types, rather than only the exact zero-slack leaves.

For a nonspecial terminal we will use these direct elementary estimates:
  if nonempty with neither dimension 3: A_l+30≤105 S_l;
  if nonempty with a dimension 3:       A_l+60≤105 S_l;
  if empty with other dimension 2:      A_l+30≤105 S_l;
  if empty with other dimension ≥3:     A_l+75≤105 S_l.       (3)
To check them, for a one-axis positive rectangle of odd t≥3 not special, P≤(t−1)/2, giving slack ≥(t+7)/10; for even t≥2, P≤t/2, giving slack ≥(t+2)/10. Its area is 3(t+2). For even t the largest ratio (area+30)/slack is 105 at t=2; the odd t=3 case easily meets the +60 bound, and odd t≥5 the +30 bound. A nonspecial perfect matching has m=n=t≥3, area (t+2)² and slack (t²−t−1)/5, which verifies (3) by expansion (at t=3 the slack is one and area+60=85; for t≥4 area+30 grows much more slowly than 105 times slack). For empty axis area 2(t+2), slack 2(t+2)/5−1; at t=2 area+30=38≤63, and at t=3 area+75=85≤105 with increasingly strong inequality for larger t.

## 3. Contracting bridge attachments

A binary node with b=1 and a special terminal child cannot have two special terminal children. Its two removed lines form the separator. If a special child is on one side, the separator line adjacent to that child is fully blocked by its special pattern. Any bridge must be on the other separator line, adjacent to the other child. If both children were special both lines would be blocked, contradiction.

Call such a b=1 node, having exactly one special terminal child, an attachment. Contract *all original attachment nodes*, removing their special child and connecting their other child to their parent. No recomputation of the classification is needed. The sequence of contracted nodes above any surviving node is a chain of attachments, with at most one such chain for each reduced-tree node (including the virtual edge above the root). A chain never terminates below at a surviving special leaf: its lowest attachment would then have had two special terminal children, which is impossible. Every original special leaf not removed remains a special leaf of the reduced tree.

We need a bound on the total excess of special terminals removed along any one chain. View the chain bottom-up by adding the special leaves back. At each attachment, one dimension grows by the special child's corresponding dimension **plus two**, and the orthogonal dimension stays fixed because the guillotine cut spans it.

A zero-slack attachment has one-row special shape 1-by-3 or a transposed one-column shape, since the parent has both dimensions at least two (a cut of a one-axis terminal does not occur). Its orthogonal dimension is exactly 3; its growing dimension increases by exactly 3. After such an attachment the new outer boundary on that attachment side is the saturated special shape and thus fully blocking. A later zero-slack attachment along the same axis cannot attach on the same blocked end: the new special child blocks its adjacent separator line, and the already existing blocked outer boundary blocks the other separator line, so the required bridge is impossible. An attachment on the opposite end blocks that end as well. Thus a consecutive same-axis sequence of zero attachments has length at most two.

A switch between orientations during a sequence of zero attachments is possible only when the previously growing dimension becomes 3 exactly, which requires it to have started at zero and grown once by 3. Thereafter both dimensions are 3, and the next growth in the other orientation gives 6, preventing another switch. In particular a sequence beginning at a nonempty rectangle has at most two zero attachments, and one beginning at an empty-axis rectangle at most three.

Positive-slack special attachments have orthogonal dimension 2 (2-by-2 special) or an odd dimension at least 5 (the corresponding one-axis special). They grow their other dimension by at least three. They cannot occur between two zero attachments: after a zero attachment at least one dimension is 3; a subsequent positive-slack special attachment must grow that dimension (its common dimension is not 3), so both dimensions are then different from 3 and nondecreasing, with the formerly 3 dimension now >3. The other, unchanged dimension was ≥2; if it is 2, subsequent positive-slack attachments could only grow it by ≥3 and thus cannot make it 3. If ≥5 it is already >3. Hence a zero attachment can never again occur. Similarly a chain beginning at a nonempty rectangle with neither dimension 3 cannot acquire dimension 3 by positive-slack attachments: each dimension is a positive integer and all increments are at least three. An empty-axis bottom with other dimension 2 cannot acquire 3 either, because its first possible special attachment has orthogonal dimension 2 and grows the zero dimension by four, not three (subsequent dimensions are both ≥2 and only grow by at least three).

These arguments prove the following chain excess bound, using e_l≤0 for all positive-slack attachments and e_l=15 for zero ones:
  at any bottom nonempty rectangle:                              chain excess ≤30;
  if nonempty bottom has neither dimension 3:                    chain excess ≤0;
  at an empty-axis bottom:                                        chain excess ≤45;
  if empty-axis bottom has other dimension 2:                    chain excess ≤0.    (4)
The possible orientation switch accounts for the extra 15 in the third line. No actual chain needs to attain the stated upper; we need only these rigorous bounds.

## 4. Exact tree counting proves A≤105 S

If the original root is special, with m,n≥2 it can only be 2-by-2 and (1) is immediate. Otherwise apply the contractions of §3. Let L count the nonspecial leaves, H count the retained special leaves, U count unary nodes (which are not contracted), and Z count bridge-zero binary nodes (likewise never contracted). Each retained special leaf had an original parent that was unary or a bridge-zero binary node; it was not a one-special-child b=1 attachment and there is no nontrivial special root. Hence
  H≤U+2Z.
The reduced tree is unary/binary, with L+H leaves, U unary nodes and therefore 2(L+H)+U−1 total vertices. There are at most
  V=2L+H+U−1
potential chain base vertices after excluding the H retained special leaves, which have no chain.

Compute the total root excess E=A−105 S using the additive identity (2). The retained special leaf contribution is at most 15H. The removed ones' total excess is at most 30V, plus 15 for each empty-axis base (necessarily a nonspecial terminal), with correction minus 30 for every nonempty nonspecial terminal having neither dimension 3, and minus 45 for each empty-axis terminal of other dimension 2, by (4). These corrections simply replace the generic chain allowance at those bases with zero; whether the chain actually exists does not matter. A unary contributes ΔA−105ΔA/5=−20ΔA≤−80. Each bridge-zero binary contributes −105. Thus
  E ≤ Σ_nonspecial (A_l−105 S_l) + 60L + 15 L_empty
      −30 L_nonempty,no3 −45 L_empty,2
      +45H +30U−30 −80U−105Z.                          (5)

By (3), the entire nonspecial-leaf expression in (5) is nonpositive: the net per-leaf allowance is +30 or +60 for nonempty leaves, +30 for empty other-dimension-2, and +75 for other empty leaves, exactly as checked. Substituting H≤U+2Z into the remaining terms leaves
  E≤−5U−15Z−30≤0.
Consequently A≤105 S. Since S=A/5−1−P, we get
  P≤(1/5−1/105)A−1=(4/21)A−1
for nonspecial roots with both dimensions≥2, as claimed. For special root only the weaker (1) was promised. One-axis roots, if desired, obey (1) directly by P≤ceil(other/2), and empty-axis ones trivially.

This proof uses only a width-debt guillotine tree and the exact local blocking pattern of four-sided terminal configurations. In particular it is not a numerical improvement of a recursive finite bound, and it applies uniformly to all positive physical gap sizes. It does not assume a generic stock or a lexicographic hierarchy.

## 5. Coefficient consequences

For each padded size-k finite motif pair in the previously established variational law one has m=n=k−2 and A=k², so (1) gives b(U,V)≤4k²/21. Take the motif mixture expectation, divide by 2k² and use C=lim C_k to get C≤2/21. The lower 1/12 is the separately proved hierarchical triple-type construction; all prior model universality and finite genericification transfers remain valid.

The stronger finite good-core coefficient also improves the global arbitrary oval mass-distribution bounds from the balanced-pair and higher-jet tuning results: every true tuned additive core of size K×K now uses at most (4/21)(K+2)². Bad patches retain the general monotone-grid bound (K+1)²/4. Taking the same compact-cover limits gives
  limsup E(P_N)/N² ≤ 2/21 + (5/168)b,
where b is the respective exceptional center-pair mass used in those theorems. In particular for a fixed nonellipse real-analytic oval, the latest cut-open stationary analysis gives b≤1−1/(2D_Γ), hence
  limsup worst E/N² ≤ 1/8−5/(336 D_Γ).
This is a strict sharpening of that previous analytic gap, not a closure of the arbitrary-oval coefficient.

## 6. Exact controls

The standalone checker constructs 480 physical consecutive-gap stocks with rational widths, including uniform magnitude, varying magnitudes, exact superincreasing hierarchies, and repeated scales. It computes exact greedy packs, builds actual guillotine trees, tests the fully blocked sides of each special terminal, reconstructs the exact padded-area/slack identities, contracts all attachments, checks every chain's zero-block structure and allowed excess, and verifies A≤105S and the final integer inequalities. There are 13,987 selected requests, 18,402 original and 17,324 reduced nodes, 1,481 special leaves with 539 contracted attachments (including 177 zero and 362 positive-slack attachments), 942 retained special leaves, 388 bridge-zero and 6,836 unary nodes. A separate actual rational stock with 7-by-3 requests uses a deliberately chosen disjoint pack of six cells to exercise an actual chain of two zero attachments from opposite ends; the exact checker verifies physical disjointness and the contraction identities. The proof permits a length-three chain starting at an empty axis, not asserted attained by these controls. No external priority or exact C claim.
