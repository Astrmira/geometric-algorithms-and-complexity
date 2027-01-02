# Sharp outgoing vacancy layer dominance and synchronized equality for actual rank gain

This is a new structural strengthening of the fixed arbitrary-cup-budget exact gain law. It controls the distribution of real missing outgoing ideals, not just their number, and classifies the local mixed-diagonal equality mechanism at minimal deficiency. The layer hierarchy is simultaneously attained in true geometric stocks. It is not a theorem about unsupported abstract type words or an unconditional original sector count.

Use arbitrary ordinary cup budget A>=2, retained low cap-rank bound B>=1, N={v:c_P(v)<=B+1} from the genuine original stock, and d=binom(A+B,A)-|N|. For each actual N label take O_N its true outgoing ordinary ideal within N, I_N its true incoming ideal there, I_P its full original incoming ideal. Let D_N and D_P be their complement-rotations in the same A-column, B-height rectangle.

The true incoming/outgoing rank concatenation gives O_N subset D_P subset D_N in this rectangle, also at arbitrary A: a complementary pair has cup-rank lengths summing to A+1 or cap-rank lengths summing to B+1, and an actual cap formed with the N suffix ends in N, so violates its original low cap bound. This extends the earlier two-column N sandwich without any signed restriction.

## 1. Directed vacancy domination, stronger than interval size

In the ordered monotone transport lemma, take any strict actual arrow P->Q. Its original proof gives an injection from all strict intermediate ideals into distinct old terminal vacancies, disjoint from the terminal hole of this arrow's own path. In fact that injection is coordinatewise dominating.

For a strict intermediate Z already absent from the old map, assign its own missing type. For an occupied Z, its actual label must change and its increasing path exits the lower ideal of Q on the first arrow out of Z. Assign the eventual terminal old vacancy of that path. This type contains Z. Distinct occupied intermediates cannot share a path, because after leaving the lower ideal of Q it cannot encounter any other such intermediate. Their terminal holes cannot equal an absent intermediate (these all lie below Q) and cannot equal the main path's terminal hole. Finally assign Q itself to the eventual terminal of the main P->Q path, which contains Q.

Consequently there is an injection

    {Z : P<Z<=Q} -> {old missing types}

whose assigned missing ideal contains its input Z. This is a true ordered vacancy matching certificate, not merely the numerical volume bound. Any collection of these intermediate ideals can be charged to distinct old holes dominating them. At equality in the total interval-volume bound it is a bijection onto all old missing types.

## 2. Sharp last-column vacancy hierarchy

For a missing actual outgoing N ideal of A columns, call its last column height its height at ordinary cup rank A. For an integer k>=1 let p_k denote the number of missing outgoing N ideals whose last column height is at least k.

If any actual N label has original firstheight gain r>0, then for every 1<=k<=r,

    p_k >= (r-k+1)(r-k+2)/2.

In particular at A=2, if p is the number of positive outgoing missing types (secondheight>0), then

    r(r+1)/2 <= p,
    r <= floor((sqrt(8p+1)-1)/2).

This genuinely improves the total-hole bound when most holes are one-column. In particular all-onecolumn outgoing holes at arbitrary total deficiency force no original firstheight gain, in accord with the earlier sandwich theorem.

Proof: the actual causal mixed-gain lemma supplies a label u with both first and second incoming heights gaining at least r. Write its old I_N first two heights a1,a2. In the incoming interval take the valid ideals obtained by adding increments (x,y) to those first two heights, with 0<=y<=x<=r, leaving all remaining heights unchanged. Every one is contained in I_P(u).

Complement-rotate them in the A-column, B-height rectangle. The resulting distinct ideals Z_(x,y) lie between D_P(u) and D_N(u), with last height

    B-a1-x.

All earlier columns except the penultimate are unchanged from D_N. These complemented types are valid Ferrers ideals by the rectangle anti-isomorphism. Since the original firstheight at u increased by at least r and is at most B, a1+r<=B. Hence the last height is at least r-x.

Use the actual strict outgoing-to-dual arrow O_N(u)->D_N(u), which is strict by the causal gain and the sandwich. For a fixed k>=1 take exactly the complemented types with 0<=x<=r-k and 0<=y<=x. They are all strictly larger than O_N(u): their last height is at least k more than or equal to D_P's last height plus k when the latter is positive, because I_P.first>=a1+r; in particular it is strictly larger than the last height of D_P, which is >= O_N.last. Apply the directed vacancy injection of §1 to these actual interval types. Every assigned old missing outgoing ideal has last height at least k, and their count is

    sum_(x=0)^(r-k) (x+1) = (r-k+1)(r-k+2)/2.

This proves the hierarchy simultaneously for every layer. Choosing all triangular increments except (r,r) instead recovers the total d>=r(r+3)/2 bound. The omitted point only avoids a possible equality with the lower endpoint; for k>=1 this point is already outside the chosen set.

## 3. Local equality at the minimal total deficiency

Suppose a gain r is attained with d=r(r+3)/2 exactly. At its causal witness u, the incoming interval has at least the triangular number of ideals, and the volume bound leaves no room for any extra.

Therefore the old first two heights are equal, both increase by exactly r, and no other height increases. Here are the precise reasons: if the old firstheight exceeded the old secondheight, the extra increment (0,1) would be allowed in the interval but absent from the counted triangle. If the firstheight gain exceeded r, (r+1,0) would be an extra point. Once the old first two are equal and the first gain equals r, the second gain cannot exceed r because the target remains a Ferrers ideal. If any other column increases, the actual target differs from every counted triangular type, again adding a point.

Consequently in the incoming arrays the witness is a genuine consecutive r-by-r diagonal jump in its first two columns, with all additional coordinates fixed.

Complementing, the interval [D_P(u),D_N(u)] has exactly d+1 ideals by anti-isomorphism. Since O_N(u) is contained in D_P(u) and [O_N(u),D_N(u)] also has size at most d+1, there can be no strict extra lower ideal O_N(u). Thus

    O_N(u) = D_P(u).

In the two-column case, for some i with i+r<=B and s=B-i-r, this is the explicit synchronized physical label

    I_N(u)=(i,i), I_P(u)=(i+r,i+r),
    O_N(u)=D_P(u)=(s,s), D_N(u)=(s+r,s+r).

For arbitrary A, the complemented diagonal jump is in the last two heights and the other heights do not change. Both the incoming and the outgoing-to-dual arrows saturate the volume bound. In particular the directed vacancy injection assigns all d actual old holes, yielding a domination bijection from the triangular interval minus its starting ideal in each transport.

This is an exact necessary equality structure at a concrete causal witness, not uniqueness of the whole stock or of all individual gain labels.

## 4. All layers simultaneously sharp, at every A>=2 and B>=r+1

Use the explicit sharp physical base for A=2,B_0=r+1 from sharp-square-root-original-firstheight-gain.md. Its actual N consists of the pure positive cap A_0,...,A_(B_0) and final Z, with every triple of two A followed by Z a cup. The actual outgoing ideals are readily determined:

* for i<B_0, the first edge A_i->A_(i+1) simultaneously supports the full remaining A-cap of length B_0-i and a two-edge cup ending Z, so O_N(A_i)=(B_0-i,B_0-i);
* O_N(A_(B_0))=(1,0), and O_N(Z)=(0,0).

There is no longer cap involving Z after two A because the latter turn is cup. Thus the actual missing outgoing types are precisely

    (i,0), i=2,...,B_0,
    and (i,j), 1<=j<i<=B_0.

For every k=1,...,r, the number among these with secondheight>=k is exactly sum_(j=k)^r (r+1-j) = (r-k+1)(r-k+2)/2. Thus all the layer inequalities are attained simultaneously, and total d=r(r+3)/2 as before.

The full high-slope prefix operation of fixed-b-deficiency-exact-firstheight-gain-law.md increases B by one without changing this outgoing hole set. In fact old outgoing ideals are unchanged on prepending earlier labels. The new positive cap prefix of B+2 vertices has all outgoing types of the new top firstheight B+1: every new label can start a true cap by crossing to an attained old B-edge N cap; no longer one fits. Internal prefix edges give actual cup2 witnesses by continuing into any old N point, while their own cap length cannot use that later cross after two prefix points (the mixed turn is cup). Cross edges themselves have outgoing cup rank one. Therefore the new prefix label of index t=0,...,B+1 has exactly outgoing ideal (B+1,B+1-t), filling the whole new row. The old missing type coordinates and all their second-height counts are unchanged. Repeat this full extension up to any B>=B_0.

Now increase ordinary cup budget A to A+1 via the full high-cross suffix bank of arbitrary-cup-budget-exact-rank-restoration-law.md: append the genuine full positive stock Q of cup bound A+1 and cap bound B-1. Every old internal first edge in N preserves its prescribed ordinary cap rank (a cap containing two old labels cannot append a Q point), and raises its prescribed cup rank by exactly one (append one Q point to any attained old cup; no mixed cup can include two Q points because cross-old,new,new is cap). Cross first edges have ordinary cup rank one, and the largest cross cap length is B because the full Q contains a true B-1-edge cap. Hence each old N label's exact new outgoing ideal is

    (B, old outgoing ideal's A heights).

The appended Q labels' outgoing ideals are their own actual ideal types in the full extremal (A+1)-column, B-1-height rectangle, since the old P block is earlier. They fill every new type with firstheight <=B-1. Thus the missing outgoing types in the enlarged actual stock are **exactly** the old missing types with one full height B column prepended.

Their last-column heights are unchanged, as are d and the actual original target gain r. Repeat this full operation up to any A>=2. Consequently the sharp layer profile and the synchronized local equality witness are attained simultaneously for every allowed gain and every larger rectangular budget. All constructions remain rational/integers after the earlier strict block placements; the signed upper budgets are also inherited as already proved in the arbitrary-cup-budget law.

## 5. Actual native control

The companion BigInt replay checks actual prescribed first/last edge cup and cap ranks in the actual recomputed N and full P, for r=1,...,3, B=r+1,r+2, and A=2,3 (also A=4 at r=1). These include 14 actual stocks and 11 explicit budget extensions. It verifies every actual missing outgoing ideal, all exact last-column layer counts, the synchronous diagonal equality witness (including O_N(u)=D_P(u)), and that B-extensions leave hole coordinates unchanged while A-extensions prepend exactly one full column B to every missing type. All checks pass. The arbitrary-parameter analytic proofs above are independent of the controls.

No claim is made that the necessary layer profile determines the whole outgoing vacancy set, that arbitrary such missing patterns are realizable, or that this structural theorem closes the remaining original high-column count problems.