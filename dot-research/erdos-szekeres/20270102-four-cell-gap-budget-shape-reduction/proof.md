# Four-cell gap budget: the complete shape reduction, and full fractional cover for F0-height at most three

**Theorem.** Let A be a finite nonempty stock of strict triples (a,c,d), with no pair increasing (or decreasing) in all three coordinates. No real additive realization is needed for the ordinal assertions. Fix a gap in the d order, with low and high parts L and R. Denote by g1,g2 the ordinary heights (longest chains increasing in (c,d), (d,a)) of A, and Q the earlier exact minimum outside-tile gap budget for missing role0.

If Q=4, either A's actual compatible role1-role2 pair palette has at most four buckets, or there exists a full-tile marker minimizing Q whose inserted stock has ordinary role1 or role2 height at most two. The latter assertion holds for arbitrary positive integer ordinary0 clone multiplicity of the marker. It is invariant under ordinary0 microchain cloning of A.

Consequently, for every no-coherent stock A of F0-height at most three, the entire fractional Q-budget holds for every gap of Q=4, with no shared-middle-color assumption. Together with the previous Q=3, height<=2 and shared-middle results, this completes the height<=3 cases Q<=4. The Q=4 structural alternative itself applies to arbitrary pair-consistent strict order stocks. There is no claim of full cover for F0-height four.

## 1. Exact two-side budget formula

Write
   p=g1(L), q=g2(R), r=g2(L), s=g1(R).
For a d-threshold t let G(t) be the role1 height of the prefix d<=t, H(t) the role2 height of the suffix d>=t. Use G_L,H_L,G_R,H_R similarly. The low parts of G and G_L agree, and the high parts of H and H_R agree. Their integral jumps are unit or zero at each distinct d rank. The H jump associated to a root at t is H(t)-H(t+), retaining the root in H(t). In particular a G jump at t and an H jump at the same t are compatible.

For positive integers u,v the tight marker has independent ordinary1/2 heights u,v, with all of its a values after A and c values before A, and its entire d interval inside the fixed gap. Its full u-by-v ordinal tile is present. The full joined pair downset, with G jumps ordered by increasing d output and H jumps by decreasing d input, has row widths given by the ordinary inequality D<=E. The cumulative G/H ranks on low and high parts become
   G_new(t)=G_L(t),                 H_new(t)=max(H(t),v+H_L(t)) (low);
   G_new(t)=max(G(t),u+G_R(t)),     H_new(t)=H_R(t) (high).
At the marker location the two boundary ranks are max(p,u), max(q,v). These are just the earlier shifted-cut rank formulas, and remain true for any ordinary0 clone multiplicity of the marker.

Set
   F_L(v)=sum_{low t} Delta G_L(t) max(H(t),v+H_L(t)),
   F_R(u)=sum_{high t} Delta^- H_R(t) max(G(t),u+G_R(t)).
Then the outside-tile count is exactly
   Q_uv=F_L(v)+F_R(u)-pq +(u-p)_+(v-q)_+ -uv.                 (1)
Indeed the two displayed sums count all pairs with a low G output and all pairs with a high H input, respectively. Their intersection consists of all p*q such pairs. The remaining pairs must have both endpoints in the marker; their numbers of new jumps at the marker are (u-p)_+ and (v-q)_+. Subtract the u*v tile. This also follows by summing the original rank-step formula directly.

The ordinary palette of A is a sub-downset of the full joined palette in ordinal coordinates: adding a stock can only increase each prefix G and suffix H rank. Explicitly an ordinal cell (i,j) is present iff there exists t with G(t)>=i and H(t)>=j, retaining weak endpoint equality; this condition transfers under insertion. The ordinary palette size is
   |D_A|=F_L(0)+F_R(0)-pq
where the expressions at zero in this identity use the actual unaugmented curves H,G. If L or R is empty, the entire original palette is one pure translated side outside the marker tile, so Q>=|D_A|; these cases already satisfy the theorem.

Assume p,q>=1. We may choose a minimizer u<=p, v<=q. To see this, H(t)<=q+H_L(t) on the low side and G(t)<=p+G_R(t) on the high side, because a chain splits into its respective two subchains. Thus F_R(u) increases by exactly q upon each unit increase of u above p. In (1) the corresponding outside-count increase is q-v if v<=q and zero if v>=q. It is never negative. Lower u to p without increasing Q; symmetrically lower v to q. This proves the finite restriction including minimizers of the needed value, not just an asymptotic statement.

The maximum joined supplying heights are
   G*=max(g1,u+s), H*=max(g2,v+r),                           (2)
and g1<=p+s,g2<=q+r. These follow from the same split-chain argument and the full cross extension from the marker, or from the outermost rank values above. In the rest of the proof take a minimizing u<=p,v<=q, and suppose G*,H*>=3 (otherwise the structural alternative is already proved).

## 2. The outside-boundary argument and complete dimension reduction

The pure low pair downset translated vertically by v is contained in the outside tile, and the pure high pair downset translated horizontally by u is likewise contained. This follows immediately from the max rank curves, or from the compatible ordinal cells with H height v+H_L and G height u+G_R. The former includes its boundary row
   (1,v+1),...,(p,v+1)
and column (1,v+1),...,(1,v+r); the latter includes its boundary row
   (u+1,1),...,(u+s,1)
and column (u+1,1),...,(u+1,q).
Each low boundary contains p+r-1 distinct cells, each high boundary q+s-1. The only possible overlap is the single crossing (u+1,v+1), occurring exactly when p>u and q>v. All these cells are outside the marker tile. Therefore
   Q_uv >= p+q+r+s-2-epsilon,
   epsilon=1 if p>u and q>v, and 0 otherwise.               (3)
All four dimensions are positive. By (2), p+s>=3, q+r>=3. Q=4 then requires 6<=p+q+r+s<=7.

If the sum is seven, epsilon must be one; p,q>=2. There are only three types: (p,q)=(2,2) with r+s=3, (3,2) with r=s=1, or (2,3) with r=s=1. In each, the two boundaries have exactly four cells. Their union has one coordinate maximum at most two: in the first type u=v=1, and one of r,s is one; in the second type v=1,q=2,r=1 (and the third is transposed). In the short coordinate the marker tile itself is also at most one. By G*,H*>=3, a further outer axis cell (3,1) or (1,3) is present in the joined palette, outside the tile and outside the four boundary cells. Contradiction.

The sum is therefore six, with p+s=q+r=3. The four possible types are:

(i) p=q=1,r=s=2. Necessarily u=v=1. The boundaries are the four arms of the five-cell L shaped downset with axis lengths three each. Since Q=4, the entire joined palette is exactly these arms plus the singleton tile. If |D_A|>4, containment gives |D_A|=5, so g1=g2=3.

(ii) p=1,q=2,r=1,s=2. Here u=1. If v=1, the four boundary cells plus the singleton tile have H-axis length two, hence H*<=2, contrary to assumption. Thus v=2. The outside boundary consists of exactly four cells, with low pure singleton and high pure three-cell L shape (axis lengths two, no (2,2)). To verify this last claim, the shifted high pure set has i>=2, the shifted low pure set i=1; they are disjoint since p=1. The required high/low dimensions already supply 3+1 cells, so neither can have an extra. If g2<=2, lowering v=2 to v=1 preserves Q: the single low G jump is at global minimum d (all low c,d opposite), with H=g2 and H_L=1; F_L(2)=3 and F_L(1)=2. Formula (1) decreases its first term by one and adds one through -uv, so Q_11=4. The new H*=max(g2,1+r)<=2, as desired. Thus the only remaining branch needs g2=3.

(iii) p=2,q=1,r=2,s=1. This is exactly the dual of (ii): apply (a,c,d)->(-c,-a,-d), reversing d and exchanging G/H. It preserves the no-unanimous-pair property, exchanges u,v and low/high dimensions accordingly, and transposes pair downsets. Thus only the dual branch g1=3 remains.

(iv) p=q=2,r=s=1. If u=v=1, the boundary union has three cells outside the singleton tile (the one crossing is shared); G*,H*>=3 requires both separate axis cells (3,1),(1,3), giving five outside, impossible. If exactly one of u,v is one and the other two, the four boundary cells have coordinate maximum two in the short direction, as does the tile, and the third axis cell in that direction again contradicts Q=4. Thus u=v=2. If g1<=2, replace u=2 by u=1: for each of the q=2 high H jumps, G_R(t)=1 since s=1 and the actual jump rank contains a high root; G(t)>=p=2 so G(t)=2. F_R decreases from 6 to 4, -uv increases by two, and Q_12=4. Now G*=max(g1,1+s)<=2. The dual argument lowers v if g2<=2. Only g1=g2=3 remains.

The dimension reduction uses exact outside shape containment; it does not assume all new arcs individually coincide with old arcs, and it does not conflate the cardinality of a pure palette with the entire mixed palette.

## 3. Two elementary max-chain incompatibility lemmas

**Lemma A.** In type (i), g1=g2=3 is impossible. In this case low role1 and high role2 are antichains, so c decreases strictly along increasing d in L and a decreases strictly along increasing d in R. Choose full length-three chains
   l,h1,h2 (role1), with l low, h1,h2 high,
   x,y,w (role2), with x,y low, w high.
Such side allocations are necessary from p=q=1,r=s=2. Thus c_l<c_h1<c_h2, d_h1<d_h2; a_x<a_y<a_w, d_x<d_y. Because there is no unanimous pair, c_y>c_w and a_l>a_h1.

If d_w<d_h1, the high role1 height two forbids prepending w to h1,h2, so c_w>c_h1. Hence c_y>c_l, and low c,d reverse implies d_y<d_l. The low role2 height two forbids extending x,y by l, so a_y>a_l. Then w has a_w>a_l,c_w>c_l,d_w>d_l, a unanimous pair.

If d_w>=d_h1, the high a,d reversal gives a_w<=a_h1. Thus a_l>a_w>a_y. To avoid extending the low role2 chain, d_l<d_y. Low reversal now gives c_l>c_y, so h1 has a_h1>=a_w>a_y,c_h1>c_y,d_h1>d_y, again unanimous. Equality w=h1 is included. In both cases the strict inequalities also show the relevant compared labels are distinct. This proves the lemma.

**Lemma B.** In type (iv), g1=g2=3 is likewise impossible. Now low role2 and high role1 are antichains, with a decreasing along d in L and c decreasing along d in R. Choose length-three chains
   x,y,h (role1), x,y low, h high,
   l,z,w (role2), l low, z,w high.
No unanimous pair gives a_y>a_h,c_l>c_z.

If d_l>=d_y, the low role1 height two gives c_l<=c_y (if strict d, extending x,y is forbidden; equality means l=y). Hence c_h>c_y>=c_l>c_z, so d_h<d_z by the high c,d reversal. The high role2 height two forbids prepending h to z,w, giving a_h>a_z>a_l. Now h has all three coordinates greater than l, contradiction.

If d_l<d_y, low a,d reversal gives a_l>a_y>a_h. If d_h<=d_z, the high role2 height two gives a_h>=a_z (the strict case again forbids prepending, equality is the same label), contradicting a_z>a_l>a_h. So d_h>d_z, high c,d reversal implies c_h<c_z. Then z has a_z>a_l>a_y,c_z>c_h>c_y,d_z>d_y, unanimous. This finishes Lemma B.

## 4. The remaining singleton-low branch

It remains type (ii) with g2=3. Here L has p=r=1, so both a and c decrease in d order, and it is a single ordinary0 chain. Its least-a and least-c vertex x is the same (at the largest low d). For a high root y, if any low root can precede y in role1, then c_y>c_x. No unanimous pair x,y forces a_y<a_x. Conversely these strict inequalities ensure x can precede y in role1. Define such high roots as type1. Similarly a high root can extend any low role2 chain precisely when a_y>a_x and c_y<c_x, type2. No root is both types. Any later root of a role1 high chain whose first root is type1 is itself type1, by increasing c and the unanimous exclusion with x; the analogous statement holds for role2 and type2.

Since g2=3, low role2 height one and high height two force a high ordinary2 chain z,w of length two starting at a type2 z. Every type1 high h must satisfy d_h>d_z: if d_h<d_z (equality impossible as the types are disjoint), then a_h<a_x<a_z, so h,z,w is a high role2 chain of length three, impossible. Consequently z,h is a high role1 chain, because c_z<c_x<c_h and d_z<d_h.

In particular g1 cannot be three: a global role1 chain of length three must start low and contain two consecutive type1 high vertices h1,h2; prepending z to them gives a high role1 chain of length three. Thus g1=2 (at least the pure high height two). More strongly, every prefix in the high part with G(t)>=2 already has G_R(t)>=2. If its two-chain is wholly high this is tautological; if it is mixed, its last vertex h is type1, and the chain z,h reconstructed above lies within that same prefix. Both low endpoints is impossible.

Therefore the second G output threshold of the full stock equals the pure high second G output threshold. It is strictly greater than the second H input threshold in the pure high stock, since the pure high pair palette is the three-cell L shape, not the whole 2-by-2. The full stock's high H input thresholds are precisely the pure high thresholds because only high roots participate in upper suffix queries. The full stock has exactly two G outputs and three H inputs; the first G output at the global minimal d is compatible with every H input. The second G output lies high and is compatible with at most the first high H input, as just proved. No low H input can be compatible with it. Hence |D_A|<=4. This proves the structural alternative and its dual.

## 5. Fractional Q-budget consequence for the no-coherent class

The structural statement above uses only no unanimous pairs. To obtain the full fractional gap budget, assume in addition A is no-coherent and F0-height<=3. Ordinary0 microchain cloning all roots with arbitrary positive integer multiplicities preserves this class and the F0-height, both supplying stage-rank banks and the gap Q profile; no G/H chain can take two points of one microchain. These properties and exact weighted clipped duality were proved in the previous fractional Q-equivalence packet. A gap between macro roots is used throughout, so no microchain is split.

Apply the new alternative to every such cloned stock A'. If its palette has <=4 buckets, use the already proved full integer compatible-pair chain-cover theorem for F0-height<=3. It uses a subset of the actual palette and hence <=4 colors. For any integer m>=1, writing H_b for the ordinary0 height in each actual eligible rectangle, the disjoint chain assignment implies
    |A'| <= sum_{used b} H_b
           <= 4m + sum_{all b}(H_b-m)_+ .
If instead an optimal marker has ordinary1 or ordinary2 global height <=2, construct the full tight tile with arbitrary ordinary0 multiplicity m and those minimizing u,v. All no-coherent strict order stocks have real zero-sum GP realizations by the earlier shifted recursive realization theorem. The full marker join remains no-coherent. The ordinary supplying heights (2) do not depend on m, so the prior full ordinary-height-two co-point inequality V>=number of roots applies, after cyclic rotation of the role if needed. No-coherent implies V=K (actual physical transferable triple count equals ordinal), and the full tile marker identity gives
    |A'| <= C_m(A') + m Q(A',h) = C_m(A')+4m
where C_m is exactly the sum above. Both branches prove the unit clipped criterion on **every** ordinary0 microchain expansion and every integer m. By positive rational scaling, and continuity at zero weights, this is the exact fractional Q-budget dual on the original stock, not merely a unit-stock height bound. The existing Q=3 and height<=2 results give the stated combined range. The case F0 height four with Q=4 and palette<=4 is not settled by this argument (the height<=3 integer-cover input cannot simply be broadened).

## 6. Exact controls

The separate native verifier uses independent LIS/LDS rank-profile calculation in ascending d, does not call the proof's case classification, and enumerates all pair-consistent strict rank stocks up to six labels by all a permutations and every c linear extension reversing a-concordant pairs. It also checks deterministic actual zero-sum score stocks. It compares the two expressions for Q at every marker size 1..n+1, the finite minimizer cutoff, the boundary lower bound, and the structural alternative at every gap. These are exact integer controls; the general theorem rests on the preceding proof, not finite trials.
