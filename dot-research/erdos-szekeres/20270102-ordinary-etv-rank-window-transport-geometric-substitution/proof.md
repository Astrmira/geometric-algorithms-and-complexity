# Local rank transport chains and geometric substitution of a missing boundary type

## 1. Exact two-sided rank-window maps

Let P be a strict GP planar stock in x order with outgoing first-edge cup/cap ranks U(i,j), C(i,j) (edge counts) and corresponding down-closed ideal D_i. For every i<j the cell (U(i,j),C(i,j)) belongs to D_i minus D_j. The incoming ideal I_i is defined by last-edge incoming cup/cap ranks, or equivalently by applying the ordinary outgoing construction to the horizontally reflected stock in reverse x order.

Fix an actual substock S whose global types all agree outside a contiguous rank window [h+1,h+a]×[v+1,v+b]. Their intersections with this window, translated by (−h,−v), are ideals E_i in Q=[a]×[b]. They are distinct. Let O_i be the actual outgoing ideal recomputed solely in S and let I'_i be its actual incoming ideal. Both fit Q.

**Rank transport lemma.** With R denoting the 180-degree cell rotation of Q, the two maps
f_-(E_i)=O_i⊆E_i,
f_+(E_i)=Q minus R(I'_i)⊇E_i
are injective into the complete ideal lattice of Q.

Proof. Every edge between two members of S has its global rank cell in the difference of their global types, hence inside the window. In any real cup path consisting solely of members of S, the global outgoing U ranks strictly decrease along successive edges. On a cap path C strictly decreases. The last edge ranks are at least h+1 or v+1, respectively. Thus every local first-edge rank coordinate is at most the corresponding global coordinate minus its offset. In particular local outgoing ranks fit Q and O_i⊆E_i.

For the incoming direction, a local incoming cup of r edges followed by a global outgoing cup of u+h edges at i (if its adjacent turn is cup) would force the global first-edge U of the incoming chain to be at least r+u+h. Since that first edge is in the window, r+u≤a. The analogous cap bound is s+c≤b. This argument allows the outgoing global witness to leave S; it only uses the first incoming edge being in the window. If a cell (r,s) of I'_i and (u,c) of E_i violated both inequalities, pick their respective last and first edges, and concatenate in the actual turn direction to obtain a contradiction. Therefore I'_i is disjoint from R(E_i). Being a down-closed ideal, its rotated complement contains E_i. Incoming local ranks fit Q by the same decreasing-global-rank bound on a wholly local chain. Both local rank ideals are injective by ordinary first-edge rank separation (reverse x for incoming); rotated complement preserves injectivity. QED.

For any actual edge i→j in S, its local outgoing rank cell belongs to O_i minus O_j. Its rotated local incoming rank cell (a+1−U_in,b+1−C_in) belongs to f_+(E_i) minus f_+(E_j). Nondecreasing local outgoing U forces cap turn, and nondecreasing rotated local incoming U likewise forces cap turn (a cup would strictly increase incoming U).

## 2. Missing-type transport is supported on disjoint monotone chains

Suppose the occupied variable types are all ideals of Q except a set H of k holes. For any injective map f_- as above, each nontrivial arrow E→f_-(E) is strictly descending by inclusion. Each occupied type has one outgoing arrow, and at most one arrow enters any type. Consequently the nontrivial arrows form disjoint chains ending at distinct holes. There are at most k such chains. The incoming map f_+ has the same property with ascending arrows.

In particular for one missing A, if f_- is nonidentity, a unique label T has f_-(T)=A; its original type contains A, and every moved type is on one descending chain above A. If f_+ is nonidentity, its unique label T with f_+(T)=A has original type contained in A, and all moved types lie on one ascending chain below A. All remaining labels are fixed. If both maps are nonidentity these moved sets lie on opposite sides of A. Any antichain has at most k moved types for either respective map. The statements include the case in which no hole is filled and the map is the identity.

## 3. Actual boundary-spine substitution

Return to ordinary d=2, global bounds p,q, forbidden convex p+q, with canonical W_E, A_j(E), row and column spines as in the preceding geometric-boundary-spine-exchange packet. Explicitly E is an interior ideal in [p−1]×[q−1], padded E_q=0, W_E=(p,E_1+1,...,E_{q−1}+1), A_j(E)=W_E[1..j]+E[j+1..q]. Given double E,W_E, the full column path is a p-edge cup. When every row path label except A=A_j(E) is present, the only missing cap steps are between B=A_{j+1}(E) and C=A_{j−1}(E).

Assume the entire full-width-only row boundary inventory is present except A. This is the actual substock S of types with first row p, last row zero. Its variable window is [1,p]×[2,q−1], and maps in Sections 1–2 use a=p,b=q−2,h=0,v=1. We identify truncated types with their padded types (restore fixed first/last rows), so comparison and the maps can be written in the original notation. In particular local U is NOT shifted, but local C is shifted by one relative to the containing global bound.

### Theorem A (outgoing substitution)

Let 3≤j≤q−2. Suppose f_- is nonidentity and f_-(B)=B. Then the actual stock contains p+q strictly convex vertices.

Proof. Choose T with f_-(T)=A, so its global type T⊃A. Because B and C are full-width-only, both belong to S; C is strictly below A and hence unchanged by f_-. The strict nested **local** types B⊃A⊃C force the actual order B,T,C. Local outgoing U on B→T lies in [E_{j+1}+1,E_j+1], and on T→C in [E_j+1,W_{E,j}]. Their nondecreasing ranks force a true cap turn at T.

Join to the preceding canonical row path. The actual global rank cell on B→T is in B minus T, which is a subset of B minus A since T contains A. Its global U is therefore at least E_{j+1}+1. The preceding global edge into B has U at most E_{j+1}+1, so it makes a real cap turn. This remains true if that preceding predecessor is W_E (outside S).

Join to the following canonical edge from C to A_{j−2}(E). Because j≥3, this next label is ALSO in S (it may be A_1(E)), and both this label and C are unchanged by f_- (their types are below A). Its local U is at least E_{j−1}+1=W_{E,j}, which is at least the local U of T→C. Thus the turn at C is cap in the actual geometry by the same local rank implication. All subsequent original row-path turns are forced by global ranks, including the last edge ending at the interior E outside S. This is why j=2 is not asserted: then there is no following pool edge on which to use the local rank implication.

The restored cap has exactly q edges, having replaced two original steps by B,T,C. No other canonical path label can coincide with T: every prefix label is earlier than B, every suffix label later than C, by their original comparable types; T lies strictly between B and C. The p-edge column cup has the same endpoints. Their union is a genuine strict convex p+q-gon. QED.

### Theorem B (incoming substitution)

Let 2≤j≤q−3. Suppose f_+ is nonidentity and f_+(C)=C. Again a forbidden p+q-gon exists.

Proof. Choose T with f_+(T)=A, so original T⊂A. The local incoming-complement types B⊃A⊃C force actual order B,T,C, because B lies above A and is fixed by f_+. Their rotated incoming U ranks lie in the two corresponding intervals, so the turn at T is cap. The previous canonical edge A_{j+2}(E)→B is entirely in S because j≤q−3; both its endpoints are above A, fixed by the incoming map. Its rotated incoming U is at most E_{j+1}+1, hence the actual turn at B is cap. On the other side, actual global rank cell T→C lies in T minus C, contained in A minus C. Its global U is at most W_{E,j}; the next global canonical edge out of C has U at least W_{E,j}. Thus the actual turn is cap even if that next target E is outside S. The rest follows exactly as in Theorem A. The bound j≤q−3 is essential for this proof's preceding pool edge; j≥2 ensures C is in S. QED.

### Consequence for many shared-hole doubles

For two distinct cuts j,k, their B_E,B_F are incomparable: each is A enlarged in a different row. Their C_E,C_F are incomparable (A reduced in different rows). Hence at most one B can move in the single outgoing chain, and at most one C in the single incoming chain. If both doubles' cuts lie in [3,q−2], geometric avoidance of p+q forces the outgoing map on the entire row-boundary pool to be identity. If both cuts lie in [2,q−3], it forces the incoming map to be identity. For two cuts in the common interior [3,q−3], both maps must be identity. The analogous result holds for column boundary by transposition.

This gives a real two-sided substitution mechanism, stronger than same-cut and aligned-order rank spines: it can exclude crossed actual orders when at least one transport map moves. It remains conditional on the full boundary pool except one hole, full corresponding column paths, and the stated cut locations. It does NOT claim impossibility of the simultaneous-identity case, or the full raw deletion Hall conjecture. The local rank maps are maps of ideals, not automatic deletion-subsequence maps.

## 4. Two additional exact saturation implications (for the remaining identity regime)

If both local maps are identity, the ordinary local outgoing ideal of every point is exactly the complement of its rotated incoming ideal, in the reduced rectangle. For any such saturated stock with bounds a,b, define L_i(u) as the largest slope of outgoing edges whose cup rank is at least u (−infinity if none), and R_i(c) as the smallest slope whose cap rank is at least c (+infinity if none). Then

(u,c) is in the outgoing ideal iff L_i(u)≥R_i(c).

The forward direction follows from a single edge witnessing the cell. For the reverse, if the cell were missing, saturated incoming rank gives one last edge with incoming cup≥a-u+1 and cap≥b-c+1. Since outgoing cup witness slope≥outgoing cap witness slope, its incoming slope must either be below the former or above the latter, extending one of the respective chains beyond its global bound. Equality of incident slopes is excluded by strict GP; undefined ±infinity endpoints cannot satisfy the displayed inequality. Thus the equivalence holds.

Further, at any real slope threshold t not equal to an incident slope, let u_o(t) be the maximum outgoing cup rank with first slope>t, c_o(t) maximum outgoing cap with first slope<t. Let u_i(t) be the maximum incoming cup with last slope<t, c_i(t) maximum incoming cap with last slope>t. Empty maxima are zero. Always u_o+u_i≤a and c_o+c_i≤b by concatenation. In the saturation regime at least one is tight. Otherwise u_o<a,c_o<b; the cell (u_o+1,c_o+1) is absent by its slope intervals. Saturation supplies one incoming last edge with both incoming cup≥a-u_o and cap≥b-c_o. Its slope is either below or above t, violating one of the two strict deficits. This proves the one-zero-slack law at every non-event threshold.

It is a separate conjecture that any ordinary strict GP stock with pointwise complementary exact outgoing and incoming ideals must occupy the entire rectangle's type lattice. If true it would exclude the simultaneous-identity one-hole regime above. Finite physical controls (including deletion of one label from full cup-cap banks) do not substitute for this proof; the conjecture remains unsolved in this packet.
