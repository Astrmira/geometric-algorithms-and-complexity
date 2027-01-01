# Height-two pinned G2 with arbitrarily many inner isolated labels: exact mass bound

This is a direct one-sided mass theorem for nonordinal middle graphs, complementary to the previous equality insertion saturation theorems.

Normalize a=(0,0), b=(1,0). Let all original paid interior labels be above ab, in distinct-x general position, with positive integer fees t_i and pinned G<=2. Suppose the middle strict poset M in projective (r=x/y,s=(1−x)/y) has height at most two. Let S be all nonisolated sources (a label having an outgoing M), T all nonisolated sinks (a label having an incoming M), and I all isolated labels. These sets are disjoint and exhaustive. S and T can have an arbitrary bipartite M relation, possibly disconnected. In particular no ordinal-sum or complete-cross restriction applies.

Assume every p in I is strictly inner to every point of S∪T: r_p>r_q and s_p>s_q for all q in S∪T. Then
  sum_i 2^(-t_i) <= 2.
The same conclusion holds under the weaker effective terminal-preservation condition in section 3.

## 1. Two compatible stocks, preserving an actual old M unit

Both S∪I and T∪I are compatible stocks (every pair comparable in the coordinatewise r,s order); use anchors a,b in each. Write h_i^S=alpha_i^S+beta_i^S for the anchored rank sum in S∪I, and h_i^T analogously. The compatible projective product Kraft theorem gives
  sum_(i in S∪I) 2^(-h_i^S) <= 1,
  sum_(i in T∪I) 2^(-h_i^T) <= 1.

For each source u in S, choose a longest local outgoing cap u→...→b in S∪I. Its interior edges (before b) are L, hence both r,s strictly decrease in original increasing x order. As every isolated point has both coordinates larger than u, none can occur in this cap. The terminal interior label z is in S (if the interior leg is empty, z=u). By definition of S it has some actual outgoing M edge to a sink v in T. Replace the last z→b anchor edge by z→v→b. The preceding L-edge, if any, has slope above l_z; the M edge is below l_z and above q_v. Thus the extension is a real strict cap, with one extra step. The longest local outgoing cup persists, as do both local incoming ranks. Consequently full h_u>=h_u^S+1.

The mirror statement for every sink v in T follows using a longest local incoming cap a→...→v in T∪I. Its interior edges are R, thus both r,s increase along them; a point inner to v cannot precede v on such a chain. Its first interior label lies in T, has an actual M predecessor in S, and replacing the first a→z by a→u→z strictly extends the cap by one. Consequently full h_v>=h_v^T+1.

## 2. Fees and summation

The written-singleton pinned score is 1+h_i−t_i, so G<=2 implies t_i>=h_i−1. From section 1,
  for u∈S, 2^(-t_u) <= 2^(-h_u^S);
  for v∈T, 2^(-t_v) <= 2^(-h_v^T).
For each isolated p, both local h_p^S,h_p^T are at most full h_p by restriction. Hence
  (1/2)2^(-t_p) <= 2^(-h_p^S),
  (1/2)2^(-t_p) <= 2^(-h_p^T).
Adding the two compatible Kraft inequalities yields the claimed mass bound. This accounts for every isolated label and does not require a unique isolated point. If S,T are empty, the whole stock is itself compatible and the same argument reduces to the ordinary compatible Kraft bound.

## 3. Weaker effective terminal-preservation condition

The proof did not actually require every isolated label to be inner. It suffices that for every u∈S with t_u<h_u^S (only t_u=h_u^S−1 is possible by restriction), some longest local outgoing L-cap in S∪I has a terminal label in S. Similarly for every v∈T with t_v<h_v^T, some longest local incoming R-cap in T∪I has a first label in T. These conditions can be checked directly by constrained chain DPs; fee-protected labels do not need the extra M unit. If the stated preservation holds, the same append/prepend proof contradicts any bad fee, gives t_u>=h_u^S and t_v>=h_v^T, and summation follows. Equivalently, without referring to fees, the sufficient geometric condition is that each source and sink possesses one such maximizing leg with core terminus.

This covers configurations with some outer or inter-component isolated labels, provided the relevant extremizers do not lose their usable M extension. It does not cover arbitrary height-two stocks with isolated labels: a local longest cap can end at an isolated point and lose the one extra M step, which is exactly the obstacle. No unrestricted prefix-composition coefficient claim is made.

## 4. Arbitrary bias and exact delayed coefficient, with localized deficit

Use any nonnegative integer feasible potentials A_i,B_i (not necessarily from one canonical longest-prefix choice) obeying A_i>=alpha_i, B_i>=beta_i, B_i+A_j>=H_ij for original i<j, and t_i=A_i+B_i−1>=1. Under the geometric inner-isolate hypothesis, section 1 gives the coordinatewise extra units
   A_u>=alpha_u^S, B_u>=beta_u^S+1 (u in S),
   A_v>=alpha_v^T+1, B_v>=beta_v^T (v in T),
while both local pairs of an isolated p are bounded by A_p,B_p.

The compatible Kraft theorem can be strengthened to arbitrary bias: its two rectangular prefix scans give disjoint dyadic prefix cylinders; replacing the independent uniform bits by independent Bernoulli theta bits yields sum theta^alpha(1−theta)^beta<=1 for any 0<theta<1. Alternatively the compatible rectangles admit a single prefix-free word with exactly alpha H and beta V counts, by the following elementary guillotine recursion: at each node of a family of disjoint product-prefix cylinders, if both coordinate axes had an empty remaining prefix in distinct rectangles, those rectangles would intersect, and if one rectangle had both empty prefixes no other rectangle could exist. Hence unless a terminal singleton, one coordinate has nonempty prefix in every rectangle. Read that coordinate's first bit, recurse in its two subfamilies, and concatenate read bits along each leaf. It preserves total H/V counts and gives a genuine prefix-free ordinary binary code.

Weight the two local biased Kraft inequalities by 1−theta and theta, respectively. The source and sink extra units and the isolated local bounds prove
   sum_i theta^(A_i)(1−theta)^(B_i) <=1.             (3)
Theta=1/2 recovers the mass theorem with t_i=A_i+B_i−1. This bias conclusion also applies to the effective geometric terminal condition; the fee-only sufficient condition of section 3 is not asserted to preserve the coordinatewise extra units.

For a stronger exact discrete statement, let X,Y be formal variables, M_i=X^(A_i)Y^(B_i), and M_i^S, M_i^T the corresponding local anchored-rank monomials. Define the formal series
   D=(1−sum_i M_i)/(1−X−Y).
The coefficient of X^aY^b is binom(a+b,a) minus sum over i of binom(a+b−A_i−B_i,a−A_i), with invalid or negative arguments giving zero. A local prefix-free code implies the series (1−sum M_local)/(1−X−Y) is coefficientwise nonnegative: the binomial coefficient counts binary words of fixed composition, and the polynomial terms count exactly those with the corresponding codeword prefix; the prefix cones are disjoint. Multiply the two local inequalities by Y and X and add. Since 1/(1−X−Y)−(X+Y)/(1−X−Y)=1, we obtain coefficientwise
   D >= 1 + sum_(u in S) (Y M_u^S−M_u)/(1−X−Y)
          + sum_(v in T) (X M_v^T−M_v)/(1−X−Y)
          + sum_(p in I) (Y M_p^S+X M_p^T−M_p)/(1−X−Y).

Every source/sink term on the right is coefficientwise nonnegative by its extra coordinate unit: the extension count binom(a−A+b−B,a−A) is nondecreasing when either nonnegative deficit increases (and zero for negative deficits). For an isolated label p, the two local coordinate counts are no larger than A_p,B_p; therefore its term is bounded coefficientwise below by ((X+Y)M_p−M_p)/(1−X−Y)=−M_p. This possible negative contribution occurs only at the exact composition (A_p,B_p). Moreover if B_p>=beta_p^S+1 or A_p>=alpha_p^T+1, one of its two summands already dominates the entire M_p extension cone, so its full term is nonnegative.

Consequently, defining the no-spare isolated set
   I_0={p in I: B_p=beta_p^S and A_p=alpha_p^T},
we have the precise general profile
   D >=_coeff −sum_(p in I_0) M_p.                   (4)
In particular every fixed-composition coefficient is nonnegative above the largest total A_i+B_i; the only possibly negative positions lie at budget tuples of no-spare isolated labels. If I_0 is empty, the full coefficient theorem holds with no delay. In that case there is also a constructive prefix code respecting every separate A,B budget: assign each isolated p to the S branch if its spare B unit exists, otherwise to T (spare A). Restrict each compatible local prefix code to the labels assigned its branch, prepend V (a B bit) for S and H (an A bit) for T, then pad within each leaf's separate unused budgets if desired. The branch prefixes and local prefix-free property give actual global disjoint words.

The no-spare condition need not hold even with all I inner. A small genuine GP diagnostic is original-x sorted projective rs=(20,46),(65,90),(70,91),(62,63),(44,5), where core S={0}, T={4}, I={1,2,3}. Full alpha=(0,1,1,2,3), beta=(3,2,1,1,0); point p=2 has full A_p=B_p=1 available at its singleton minima and beta_p^S=alpha_p^T=1. To make all connector inequalities feasible, simply increase both potentials of all other labels by 10 (maintaining p's minimum). This label has no spare bit in either branch, so the simple single-branch construction is not universal; it does not disprove the un-delayed coefficient theorem itself. Equation (4) correctly localizes the only gap of this method. 

## Native exact replay
`python3 verify.py` exited 0: 305 actual GP stocks (304 all-inner, one further terminal-preserved geometry), 640 isolated occurrences with up to seven per stock, 1,220 feasible fee/potential tables, 6,100 exact rational bias evaluations, and 69,380 fixed-composition inequality controls. Fourteen no-spare isolated occurrences appeared in 13 potential tables; none of the tested actual composition coefficients were negative. The separate exact five-point no-spare diagnostic was checked. These controls do not assert that the unrestricted undelayed coefficient bound follows from finite evidence. Results are in results.json.
