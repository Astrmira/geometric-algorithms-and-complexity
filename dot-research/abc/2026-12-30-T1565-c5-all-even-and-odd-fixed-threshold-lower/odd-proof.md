# A general boundary-flux rank identity and improved physical lower coefficients for three infinite odd-threshold families

Together with the exact alternating profile theorem, this produces another natural all-fixed-threshold improvement: for every fixed odd k in the three arithmetic progressions

 k=30m+3 or 30m+5 (m≥1), or k=30m+19 (m≥1),

there exist actual ordinary exact-k ball-trace stocks on two fixed distinct parallel planes with

  **b_k ≥ ((k+1/3)/4)n² − O_k(n).**

Thus k=33,35,49,63,65,79,... are covered beyond the previous k/4 lower. No assertion for all odd k or a matching upper is made.

## 1. Boundary flux in a periodic scalar score table

Consider the infinite integer score lines f_i(x)=(x−i)^2+w_i with periodic weights of period L, and finitely many distinct weight values. Assume no triple ties. For a fixed rank r, the selected labels in any one weight class form a consecutive interval of that class's ordered lattice indices: within the class their score differs only by squared distance, so all intervening labels have smaller score than the more distant endpoints. Suppose every nonempty weight class has at least one selected label at every generic center x at this rank.

For each class track the rightmost selected label by its integer position in the class's own ordered index list. The sum of these right-endpoint indices increases by exactly L over an x-period, because translation by L of all labels preserves their scores at the translated x and advances each class index by the number of its labels in one period.

At a rank-r crossing of i<j, as x increases through the equality label j enters and i exits the rank set (its slope after subtracting x² is smaller). Call the exchange opposite-side if i varies to the left of the crossing center and j to the right, and same-side if both lie on one side. A crossing within one weight class is necessarily opposite-side (midpoint). At an opposite-side exchange of distinct classes the exiting left label is the leftmost selected of its class and the incoming right label is the next rightmost of its class. The exiting class remains nonempty by assumption; hence the right endpoint sum increases by exactly one. The same is true within one class. At a same-side exchange of two distinct classes, both are left endpoints (right endpoint sum unchanged) or both are right endpoints (one decreases by one, the other increases by one). The net increment is zero. These endpoint claims follow from the monotone squared distances within the class and strict comparison against the other labels at the crossing. A crossing exactly at one endpoint coordinate may be avoided by a generic perturbation, or it does not occur in the specific families used below.

It follows that there are exactly L opposite-side rank-r crossings per period. Hence the normalized rank crossing count satisfies

  **v_r=1+(number of same-side rank-r crossings per period)/L**                 (F)

whenever every weight class is nonempty throughout this rank. This gives nonnegative deviation v_r−1 at those ranks. It is a literal integer flux identity, not a probabilistic average or assumption of independence. Distinct simultaneous disjoint crossings at different tied score heights cannot both change the same rank; so no-triple-tie suffices for the stated event counting. Each pair of gap and starting residue has exactly one translated representative crossing per period.

## 2. A period-three large-weight family and its two high spikes

Take weights (0,W,W) with W=12h+3 and h≥2 integer. Since W is a positive multiple of three, there are no triple ties. In any triple of labels, two share a weight. Three equal-weight labels cannot have equal squared distance from a point on a line. If two same-weight labels i,j and an opposite-weight label l tie, then at x=(i+j)/2 one has (l−i)(l−j)=±W. But the opposite-weight label has residue modulo three different from either same-weight label (if those are high their residues are 1 or 2; if low they are both 0). The product is therefore nonzero modulo three, a contradiction.

The low-weight class (spacing 3) is always nonempty in the selected set, since its nearest score is at most (3/2)^2<W. The nearest high-weight label has distance at most one (its gaps are one or two), hence score at most W+1. If no high-weight label is selected, the selected lows lie within a strict interval of length 2 sqrt(W+1), containing at most floor(2 sqrt(W+1)/3)+1 low labels. Thus for

 R_0= floor(2 sqrt(W+1)/3)+1,

both classes are nonempty at every rank r>R_0. By (F), δ^B_r=v_r^B−1≥0 there.

General crossing formulas bound all deviations in this family to ranks≤W+1, and their sum is zero. Here are the details to avoid any unstated profile assumption. At a crossing of gap d the score difference at offset l is

 l(l−d)+w_{i+l}−(1−l/d)w_i−(l/d)w_{i+d}.

Exterior offsets l=−s or d+s have difference at least (s+d)(s−W/d). If d≥W+2, all interior labels are strictly lower (quadratic margin at least d−1>W) and all exterior strictly higher, so every such crossing has rank d. For d≤W+1, low-low endpoints have rank≤d. For high-high endpoints the exterior candidates are bounded by the interval of length sqrt(d²+4W): for d≤W−1 its length≤W+1, and the two tied endpoints must not be counted lower, so the rank is at most W+1; for d=W or W+1 no exterior label can be lower (the nearest exterior squared distance difference is d+1>W). For mixed endpoints reflect to the low-high orientation and put z=W/d. Low offsets are lower only for 0<l<d+z; high offsets only strictly between d and z. For 1≤d≤W one has d+z≤W+1, so the rank is at most W+1; for d=W+1, z<1 and only interior labels can be lower. Thus all d≤W+1 feed ranks≤W+1. There are three crossings per gap per period, so Σ_{r=1}^{W+1}v_r^B=W+1 and δ^B vanishes beyond W+1.

Two explicit same-side mixed crossings supply positive spikes. For d=1 low→high, z=W and the low-lattice positive offsets strictly below d+z=W+1 are W/3 multiples of three. The high offsets strictly between 1 and W number 2W/3−1. Adding one to their lower count gives rank W. The opposite mixed orientation reflects this crossing. Both are same-side because W>d².
For d=2 put W=6t+3 (here t=2h), z=3t+3/2. The low offsets 0<l<d+z=3t+7/2 number t+1 multiples of three. The high offsets between 2 and z number 2t−1. Thus rank is 3t+1=(W−1)/2=6h+1, again a same-side crossing with its reflected orientation. For h≥2 both ranks W and (W−1)/2 exceed R_0. Formula (F) then gives

 δ^B_W ≥ 2/3,           δ^B_{(W−1)/2} ≥ 2/3.

No other exact rank table formula is needed for this family.

## 3. Align with two alternating full unit deviation peaks

Use table B as above. For table A (alternating even weight A) choose

 h even≥2: A=9h+2 or A=9h+4;
 h odd≥3: A=9h+3.

Let R_2=(W−1)/2=6h+1, R_3(A)=2 floor((A/3+1)/2). The exact alternating profile theorem gives δ^A_A=δ^A_{R_3(A)}=1 (full peaks, since A≥20); its only negative deviations occur at indices r≤s_A=floor sqrt A, with support≤A and zero total. By direct arithmetic, k=A+R_2=W+R_3(A). Hence h even gives k=15h+3 or 15h+5; h odd gives k=15h+4, the stated residue classes.

There are no interfering negative products in the convolution: k−(W+1)=R_3(A)−1>s_A (for even h≥2 this follows already from (3h−1)^2>9h+4; for odd h≥3 from (3h)^2>9h+3). And k−A=R_2>R_0 follows from 6h>2 sqrt(12h+4)/3. Therefore every negative deviation of table A lies opposite a zero deviation of B, and vice versa; both-positive terms are nonnegative. The support bounds lie below k and the two deviation sums are zero. Thus

 Σ_{j=1}^{k−1} v^A_j v^B_{k−j}
  = k−1 + Σ δ^A_j δ^B_{k−j}
  ≥ k−1 + 1*(2/3) + 1*(2/3)
  = k+1/3.

The two positive products occur respectively at j=A and j=R_3(A), distinct indices. We do not assert these are the only positive products or the globally optimal profiles.

## 4. Literal physical 3D transfer and exact controls

Use the established independent scalar rank catalog realization in two fixed parallel planes. For fixed weights and k, the periodic crossing counts give at least v_j N−O_k(1) strict lowest-j sets in the finite N-label tables (only constant-offset boundary loss, all relevant gaps bounded; no triple ties). Every strict rank set occurs on an interval and has a rational witness in [0,N−1] with a positive gap on a fixed fine grid. The same physical tensor point coordinates P_i=(i,H+w_i^A/(2H),0), Q_i=(H+w_i^B/(2H),i,1), with H sufficiently large linear in N, realize every two independently chosen rank sets simultaneously as the projected distance rankings. Choose the two projected squared disk thresholds in their strict gaps and recover actual ball center z=(1+v−u)/2 and radius²=u+z²=v+(z−1)². Each distinct pair of rank sets gives a distinct exact-k ordinary ball trace. Thus with n=2N the convolution proves the stated lower; odd sizes can append a distant point, and fixed parallel planes follow by similarity. All constants are fixed for each k.

The integer profile replay checks W=3,9,...,303 by all residues and exact gap/offset differences (2,746,101 signed comparisons), verifies the precise rank support, absence of ties, and boundary-flux identity at EVERY rank above R_0 independently by counting opposite-side crossings. It verifies the aligned spikes and arithmetic conditions for h=2..1000, plus actual finite profile convolutions for the tested weights. The large arithmetic/profile controls are not physical witness tests. Four actual rational double-parallel-plane stocks at k=33,35,49,63 separately reconstruct finite strict rank catalogs, combine them at exact projected centers and check each literal ordinary sphere power. These produce the certified physical lower witnesses, not a claim of complete b_k counts.

The general boundary-flux identity can also be used for other periodic scalar weight families with multiple classes when their nonemptiness threshold is known. This is a separate uniform tool and improved infinite odd-threshold family, not a resolution of all odd k or unrelated open geometry questions.

## 5. General fixed-gap alignment and a finite arithmetic density theorem

The same mechanism extends far beyond the three displayed progressions. Fix any integer d≥2 not divisible by three and any fixed odd integer e≥3. Use trinary period-three high weight B odd and divisible by three, with B large compared to d², and alternating even weight A large compared to e². Write d=3a+r (r=1 or 2) and z=B/d. The exact mixed low-to-high gap-d rank in the trinary table, for z>d, is

 R_d(B) = 1 + floor^-(z) − a − r + floor^-((z+r)/3) − floor^-(z/3),       (2)

where floor^-(x)=ceil(x)−1 counts integers strictly below x. To derive (2), low offsets strictly between 0 and d+z number floor^-((d+z)/3); high offsets strictly between d and z number floor^- z−d−floor^-(z/3)+a. Add one and simplify. There is no tie by the modular-three argument above, and the mixed gap has its two reflected same-side crossings. For large B its rank exceeds R_0, so δ_B(R_d)≥2/3; also δ_B(B)≥2/3 from the d1 crossings.

For large A the exact alternating formula gives full spikes δ_A(A)=δ_A(R_e(A))=1 with R_e(A)=2 floor((A/e+1)/2), since e is fixed and strictly below sqrt A. Seek simultaneous alignment

  k=A+R_d(B)=B+R_e(A).

Then for sufficiently large weights of comparable magnitude, the negative-support exclusion follows from k−A=R_d(B)>R_0 and k−(B+1)=R_e(A)−1>floor sqrt A. Exactly as in Section 3, the convolution is at least k+1/3.

This alignment is a finite elementary arithmetic progression problem. For each fixed d,e choose residues A_0∈{0,2,...,2e−2}, B_0∈{3,9,...,6d−3}, and write A=A_0+2e a, B=B_0+6d b. Evaluate the rank expressions formally at the residues (the actual small-gap interpretation is used only at large A,B). Their periodic linearity is exact: R_e(A)=R_e(A_0)+2a, R_d(B)=R_d(B_0)+6b. Hence alignment is the single Diophantine equation

  (A_0−R_e(A_0)) + 2(e−1)a =
  (B_0−R_d(B_0)) + 6(d−1)b.

Put g=gcd(2(e−1),6(d−1)). For each solvable choice of residues, pick one solution a_0,b_0, then all solutions shift by a+=6(d−1)/g times t and b+=2(e−1)/g times t. The aligned threshold k shifts by

  T = 12(de−1)/g.

Thus if its residue modulo T is odd, every sufficiently large integer in that progression gives a true physical lower coefficient (k+1/3)/4. Both weights increase linearly, with fixed positive slopes; the small-gap, full-spike and nonoverlap conditions then hold. No unresolved numerical search is involved in the progression result.

We can quantify a broad finite coverage of odd thresholds. Let L=6,486,480. Use all d≤14,d≥2,3∤d and e=3,5,...,13 for which T divides L. There are exactly 20 such pairs with nonempty odd progressions. Their union covers **3,176,305 out of the 3,243,240 odd residues modulo L**, approximately 97.936%. For example the original fixed pairs are d=2,e=3,T=30 and residues 3,5,19. The other twenty-pair catalog is reproduced by the explicit arithmetic replay, which checks each finite residue solution and the union count exactly.

For this finite family a common sufficient size is k≥100,000. For each of the 154 (d,e,residue) choices, explicitly choose the smallest k≥100,000 in that progression, compute its positive A,B from the preceding formula, and check their parity, exact alignment and that A,B≥10,000. The minimum over these checks is actually A≥52,386 and B≥69,999. For every larger k in the same progression they only increase. The uniform 10,000 bound exceeds all e² and d², ensures the noncentral full alternating spike (e≤13), and satisfies the negative-support exclusions: R_e(A)−1≥A/e−2>sqrt A, and R_d(B)≥B/d−6>floor(2sqrt(B+1)/3)+1 for d≤14 (both inequalities then remain true as weights increase). Hence the arithmetic coverage gives the physical lower coefficient for every covered odd k≥100,000, in addition to the much smaller explicit first progressions of Section 3. The coefficient is still a fixed-k statement: the finite witness sizes and additive constants may depend on k.

The replay also directly checks each of the 154 progression's actual mixed d and alternating e spike comparisons at that representative first large threshold, on both starting orientations, by integer bisector score differences (19,254,722 signed offset comparisons, all exact). These arithmetic/profile controls at large weights do not pretend to enumerate huge 3D trace stocks; the geometric transfer is the previously proved strict witness construction. In particular the 97.936% statistic is a finite residue coverage statement, not a statistical claim about random thresholds or an assertion that the remaining odd residues cannot be covered by other parameters.
