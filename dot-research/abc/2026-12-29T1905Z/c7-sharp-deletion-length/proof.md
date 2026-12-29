# C7: sharp total length under maximum individual deletion loss

Let a strict whole-axis cubic bank on N≥3 active labels have a label X whose word deletion loss is the maximum N+2, in the literal sense of deleting X and compressing equal adjacent symbols. Then the total word length is at most 4N−5. Moreover equality is attained by rational cubic banks for every N≥3.

## Upper bound (abstract DS3)

As in the sharp-deletion-ports result, d_X≤m+2≤N+2, because m≤N, so equality d_X=N+2 forces exactly N occurrences of X and two equal-bracket merges. There are N−1 nonempty disjoint-label internal gaps between consecutive X's and only N−1 other labels, hence each gap consists of precisely one singleton, all distinct. Thus the portion from first to last X has length 2N−1.

Let P and Q denote the word before the first X and after the last X. Their alphabets are disjoint: an old label A appearing in both also appears once in one of the internal gaps and would give A X A X A. Write a,b for their respective alphabet sizes. The two equal-bracket merges force a,b≥1. Also a+b≤N−1.

Each of P,Q is an order-two DS word. Indeed ABAB within P, followed somewhere in the middle gap list by both A and B, would acquire at least one further alternating letter, impossible in order three. Reflect for Q. An order-two word on a labels has length at most 2a−1: split after each occurrence of the first label, and observe that any other letter appearing in two such gaps gives ABAB. The gap alphabets are disjoint; inductive bounds summed over the nonempty gaps, at least one fewer than the count of occurrences of the first label, give 2a−1. Therefore
\[
 |W|\le (2N-1)+(2a-1)+(2b-1)\le 4N-5.
\]
This is more restrictive than merely bounding d_X≤N+2.

## Attainment by genuine whole-axis cubics

Put r=N−3. The central A island and right tail are
\[
 A(t)=(1-t)t^2,\qquad
 C(t)=(t-2r-2)(t-2r-3)^2.
\]
For j=1,...,r put b_j=2j,c_j=2j+1. Seek a leaf
\[
 P_j(t)=-\kappa_j(t+\alpha_j)(t-b_j)(t-c_j)
\]
with rational α_j>0 and 0<κ_j<1. Its positive support is exactly t<−α_j and b_j<t<c_j. Its right-hand positive island is disjoint from every other leaf, A's bounded island (0,1), and C's two positive regions t>2r+2.

For t=−s<0, on s>α_j the ratio against A is
\[
 \frac{P_j(-s)}{A(-s)}=\kappa_j R_j(s),\qquad
 R_j(s)=\frac{(s-\alpha_j)(s+b_j)(s+c_j)}{s^2(s+1)} .
\]
Let b=b_j,c=c_j and α=α_j=b+c−1−δ for a sufficiently small positive rational δ. Then
\[
 R=1+\frac{p s^2+q s-D}{s^2(s+1)},\qquad
 p=\delta>0,\quad q=bc-\alpha(b+c)<0,\quad D=\alpha bc>0.
\]
The sign of the derivative for s>0 is the sign of
\[
 -p s^3-2q s^2+(3D-q)s+2D .
\]
Its coefficient signs in descending order are −,+,+,+; Descartes' rule of signs gives exactly one positive root because the cubic changes from positive at zero to negative at infinity. Consequently R strictly increases to its unique maximum and then strictly decreases. The maximum lies at s>α, since R(α)=0 and R tends to 1 from above. As δ→0 from above, its maximizing s tends to infinity: on every fixed positive s the displayed derivative numerator tends to a strictly positive number, while the unique root remains the sign-change threshold.

Choose the parameters successively so that these maxima occur in successively disjoint compact intervals I_j on s>1, each to the right of all prior intervals and with maximum interior. This is possible by the divergence just proved. In each, R_j has strictly larger maximum than its values at either endpoint and than 1. By rational density choose a rational level H_j strictly between the maximum and the larger of 1 and its two endpoint values; set κ_j=1/H_j. The set R_j>H_j is a single open subinterval of I_j, with two simple threshold crossings. Thus on the negative t-axis each leaf beats A only in its own narrow interval, and no two such excursions overlap. Outside the excursions A dominates every leaf, and C is negative. Each excursion produces exactly A→P_j→A; their left-to-right order is the reverse of the chosen increasing s order. All crossings are simple.

Now take X(t)=ε>0 rational sufficiently small. Choose ε<1/8, below each bounded leaf island maximum, and below A throughout the finitely many excursion intervals. The latter is automatic for s>1 and ε<1/8, since A(−s)=s²(1+s). The prefix then has exactly
\[
 A P_r A P_{r-1} A \cdots P_1 A
\]
of length 2r+1. All leaves are negative sufficiently near zero from the left; A's simple threshold crossing gives the first X. On the positive axis, different old positive supports are disjoint, each bounded leaf island produces exactly one run, and A and C have the same elementary cubic threshold behavior as in the simpler deletion construction (C's bounded interval has length 1 and max 4/27). The middle portion from first to last X is therefore
\[
 X A X P_1 X P_2 X \cdots P_r X C X .
\]
It has 2r+5=2N−1 runs. The final suffix is C. All threshold roots are simple because ε is chosen strictly between zero and each local maximum; the strictly concave leaf restriction is not required: a cubic with three distinct simple real roots has exactly one positive bounded lobe and a unique interior critical point there. The initial negative-axis leaf crossings are unaffected by X because A is well above ε, and no hidden maximum ties occur. Empty leaf lists when N=3 are allowed.

Total length is (2r+1)+(2r+5)+1=4r+7=4N−5. The label X occurs exactly N times and both equal-bracket merges occur, so d_X=N+2. All parameters and coefficients can be rational, and the construction is explicit by rational derivative-sign bracketing: choose δ so the derivative is positive at a prescribed left endpoint M>1 and α<M; double an upper endpoint until derivative negative; bisect toward the peak until a rational interior sample R exceeds both endpoint values and 1; choose H as their mean.

Thus the total length bound is genuinely sharp in cubic geometry. Conversely sufficiently long abstract or true geometric words, specifically |W|>4N−5, cannot have any label of maximal possible individual deletion loss. This is a structural refinement of extremal search, not a linear bound for arbitrary cubic words or a proof of the remaining 28-label maximum.
