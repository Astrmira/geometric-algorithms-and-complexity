# Coordinate-preserving prefix coding and binomial profiles for pinned budget two

Status: PROVED for the compatible-order class, the middle-height-two no-isolation class, and all ordinal sums of middle antichains. In all these classes this strictly strengthens the previously proved equal-weight mass bound. Also an exact all-stock reduction of the new uniform binomial-profile target to a heterogeneous coefficientwise target is proved. The uniform profile remains open for arbitrary one-sided actual stocks; the free two-phase coloring is a conjectural route, not asserted solved.

## 1. Exact target and local Kraft words

Use the anchored positive-integer-fee pinned model with G<=2 and actual GP stock. Let any integer feasible potentials A_i,B_i satisfy
  A_i>=alpha_i=H_ai-2, B_i>=beta_i=H_ib-2,
  B_i+A_j>=H_ij (i<j), A_i+B_i=t_i+1>=2.
As in the previous middle incidence theorem these are exact feasible certificates together with H_ab<=4. Our strengthened target is a binary prefix-free word for every interior label, with at most A_i zeros and at most B_i ones.

Recall the compatible-order proof (two projective views). Every label i has two binary words, in aggregate exactly alpha_i zeros and beta_i ones, and any distinct pair is prefix-incompatible in at least one word coordinate. Thus the corresponding pairs of dyadic prefix intervals are disjoint rectangles. In the one-sided case this can be generated equivalently using the original slope R/L classification (M absent): for L edges in ascending slope order update b_j=max(b_j,b_i+1) and c_i=max(c_i,c_j+1) for edge i<j, recording each unit of b as zero and c as one in that phase word; for R edges in descending slope order update a_j=max(a_j,a_i+1) and d_i=max(d_i,d_j+1), recording a as zero, d as one. They are respectively incoming L cup, outgoing L cap, incoming R cap, outgoing R cup ranks, so a_i+b_i=alpha_i and c_i+d_i=beta_i (remove the anchor edge from the corresponding compatible cap/cup). The mixed-side compatible proof uses A^-+B^+ and A^++B^- instead and has the same exact zero/one counts. At each pair event in its phase, the two rank-coordinate vertices are strictly incomparable in the grid (one has greater zero count, the other greater one count); two binary words with a common prefix relation trace parts of a single coordinatewise monotone path, so they cannot have such incomparable vertices. Every pair occurs once, giving the disjoint rectangles.

## 2. Count-preserving guillotine unification (new exact code lemma)

Let any finite family of dyadic prefix rectangles be pairwise disjoint, represented by two binary words per rectangle. There is an ordinary prefix-free single-word code for the labels that preserves the TOTAL numbers of zeros and ones of its two words separately.

Proof by recursion: at a subproblem with its remaining two suffix words per label, the rectangles remain disjoint. If only one label remains concatenate its two suffixes in any fixed order. If more than one, there is an axis on which every remaining suffix is nonempty. Otherwise label i with an empty first suffix and label j with an empty second suffix would have intersecting rectangles in the remaining unit square; if i=j, that label spans the entire square, meeting every other label. Contradiction in either case. Choose such an axis, split labels by the first bit of the suffix on that axis, append that bit to their output prefixes, strip it from their suffix, and recurse on each nonempty branch. Disjointness is preserved by passing to one prefix child and rescaling. The finite total remaining bit count decreases, so the process terminates. Distinct labels are eventually separated by different branch bits, hence no prefix relation; the multiset of bits used for each label is exactly that of its original two words. No claim that arbitrary non-prefix rectangular packings have this property is needed.

Consequently in every compatible-order stock there is an ordinary prefix-free code at exact counts alpha_i/beta_i, hence within A_i/B_i.

## 3. All-size prefix code for middle height two with no isolated labels

Use the previous proved geometric cap-extension theorem. If the one-sided middle poset has height at most two, is nonempty, and no isolated labels, its strict edges go from S (sources with outgoing M) to T (sinks with incoming M). Both subsets are compatible (no within-M edges). For each old i in S, full beta_i>=beta_i^S+1 (a longest restricted cap i-to-b ends at a source and can add its actual outgoing M edge before b); for i in T, alpha_i>=alpha_i^T+1 (prepend its actual incoming M before the first restricted cap vertex). All other ranks dominate the respective restricted ones. These are genuine strict caps as in the earlier packet, not counts of nominal incidences.

Construct the local count-preserving prefix code independently in S and T. Prepend one bit 1 to every S word and one bit 0 to every T word. Same-group prefixes remain disjoint; cross-group prefixes separate by the initial bit. The one-bit cost is allowed by the strict anchored rank gain in the correct coordinate: S has at most A_i zeros and B_i ones, and likewise T. This yields the stronger stated target for this whole class, even if cross M comparisons are not complete.

## 4. All-height prefix code for ordinal sums of middle antichains

Assume an actual one-sided ordinal middle stock X_0,...,X_{k-1}, all cross-level pairs M in the given direction. For k=1 use the compatible theorem. The prior all-height proof gives residuals
  a_r=min_{i in X_r}(A_i-alpha_i^r), b_r=min_{i in X_r}(B_i-beta_i^r),
where alpha^r,beta^r are true restricted anchor ranks, with
  a_r>=1 if r>0, b_r>=1 if r<k-1,
  b_r+a_s>=s-r+1 for r<s.
These derive from the one-unit cap extensions and strictly concatenated cross-level cup plus cap, respectively. All are integers and nonnegative.

Write a'_r=a_r-1_{r>0}, b'_r=b_r-1_{r<k-1}. The intervals [r-a'_r-1/2,r+b'_r+1/2] have a common center z in [0,k-1]. Therefore
  a'_r>=max(0,ceil(r-z-1/2)),
  b'_r>=max(0,ceil(z-r-1/2)).
There exists a strict half-integer h+1/2, 0<=h<=k-2, whose two minimal profiles are individually no larger than the displayed ones. If z itself half-integral choose it. Otherwise let c be the unique nearest integer to z; the displayed lower bounds are max(0,r-c) and max(0,c-r). Choose h=c when c<k-1, or h=c-1 when c=k-1. The half profiles max(0,r-h-1), max(0,h-r) are then coordinatewise below the original lower bounds, including endpoints.

Assign each level r a group prefix:
* r<=h: the word of h-r+1 ones followed by one zero;
* r>=h+1: the word of r-h zeros followed by one one.
At the FIRST level (r=0) remove the final zero; at the LAST level (r=k-1) remove the final one. The infinite left and right lists (without the endpoint removal) are separately unary-prefix families; one list starts 1 and the other 0. The removed last symbol at the outermost endpoint now covers exactly the omitted more distant tails, without becoming a prefix of any nearer level word (the nearer same-side word terminates in its opposite bit earlier). Hence the finite group prefixes are pairwise prefix-free, including k=2 (words 1 and 0). For a left level their number of zeros is 1 except first 0, their ones h-r+1; for right levels their zeros r-h, their ones 1 except last 0. These are bounded by a_r,b_r from the half-min profiles and endpoint residual conventions.

Now independently construct the local compatible single-word code of Section 2 in each X_r with counts alpha_i^r,beta_i^r. Append to its common group prefix. Across groups the initial prefixes already separate; within each group local labels separate. The zero/one counts are at most alpha_i^r+a_r<=A_i and beta_i^r+b_r<=B_i. This constructs the global coordinate-preserving code, not merely the scalar lattice mass inequality. It allows arbitrary level mass, arbitrary height, and true geometric local phase patterns.

## 5. Consequences: arbitrary bias and coefficientwise bound

After constructing a prefix-free code with counts <=A_i,<=B_i, pad each word with the missing zeros and ones in any fixed order. Extensions of prefix-free words remain prefix-free, so now every word has exactly A_i zeros, B_i ones, length t_i+1. Under independent binary coordinates with zero probability p, one probability 1-p, the disjoint prefix cylinders give
    sum_i p^{A_i}(1-p)^{B_i}<=1, for every 0<=p<=1.
More strongly choose any integer T>=max t_i. All possible extensions of each padded word by T-t_i extra bits have common length T+1 and remain disjoint across labels. Counting these extended words according to number of zeros gives the exact homogeneous coefficientwise bound
   sum_i x^{A_i} y^{B_i}(x+y)^{T-t_i} <=_coeff (x+y)^{T+1}.    (P)
In the uniform case all t_i=T, this says for each r, #{i:A_i=r}<=binom(T+1,r). Summing counts proves the prior cardinality/mass theorem and is stronger. Conversely the coefficientwise statement for given homogeneous uniform potentials is exactly this per-rank-level count.

This section is proved in the classes of Sections 2--4; the structure did not claim a coordinate-preserving prefix code for general one-sided nonnested G2.

## 6. Exact all-stock uniformization of the potential profile

The previous pinned-uniform middle-twin clone proof constructs actual GP banks of depth d_i=T-t_i preserving both anchors and exact G, for ANY T>=max t_i (same proof: each local optimum against uniform T is exactly -t_i). We show the new potential profile is preserved in the precise needed sense, not merely fee or scalar mass.

For clone (i,r), define
   A'_{i,r}=A_i+u^i_r,   B'_{i,r}=B_i+v^i_r,
where u,v are actual local balanced-bank ranks, u+v=d_i. Then A'+B'=T+1. Since anchor groups are true singletons and the cross identities are exact,
  H'_{a,(i,r)}=H_ai+u^i_r,  H'_{(i,r),b}=H_ib+v^i_r.
Thus the augmented anchor lower bounds hold. If distinct old groups i<j, H'_{(i,r),(j,s)}=H_ij+v^i_r+u^j_s<=B'_{i,r}+A'_{j,s}. Inside one group i, H' is local <=v^i_r+u^i_s, again below B'+A' because A_i+B_i=t_i+1>=2. Further H'_{ab}=H_ab<=4. Thus these are exact feasible uniform potentials on the clone stock (the sufficiency of those inequalities follows by the pinned path recursion).

In the balanced recursive bank of depth d, left child leaves add one v, right leaves add one u. Therefore there are exactly binom(d,k) leaves with u=k, v=d-k, by choosing which of the d binary branches are right. The multiset generating polynomial of the uniform feasible cloned potentials is consequently EXACTLY the left side of (P):
  sum_{all clones} x^{A'} y^{B'} = sum_i x^{A_i} y^{B_i}(x+y)^{T-t_i}.
There is no asymptotic approximation. Thus a universal uniform per-rank count bound would establish (P) for every original feasible potential and every T>=max t_i; the converse simply specializes to all t_i=T. This equivalence also holds in any middle-poset class closed under the preceding actual antichain twin clone operation, for example Sections 2--4. The universal binomial count is not proved here.

## 7. Controls and scope

The prefix-exact replay produces actual compatible, height-two noncomplete-cross, and ordinal stocks, extracts true feasible potentials (including random feasible potentials not only the DP-minimal choice), uses exact original slope-event ranks in the restricted one-sided compatible substock, converts the rectangle words by the guillotine algorithm and concatenates the explicit group prefixes. It checks every global prefix disjointness, zero/one count and coefficient after padding/free suffix extension against exact binomial integers. It also checks local words have the true anchored ranks, not just resource bounds. The separate clone-profile replay independently constructs actual pinned twin clones, verifies all augmented potential inequalities and exact per-bank binomial multiplicities, then compares the coefficients of the two polynomials. These are finite controls for the all-size coding and reduction proofs.

A broader candidate remains open: give every interior pair an arbitrary one of the two slope-event phases (not necessarily fixed by R/L/M), with final phase total incoming ranks <=A_i and outgoing <=B_i. Such an assignment would give disjoint rectangles by the same incomparable event states, hence the above prefix and coefficientwise result for general G2. Small exact controls have supported that stronger candidate, but neither those nor the coding results of Sections 2--4 prove existence in the general geometry. In particular a single global slope threshold and a single threshold per wire are not sufficient in general.