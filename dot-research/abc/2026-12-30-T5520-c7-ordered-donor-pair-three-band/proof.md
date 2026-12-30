# Ordered donor-pair monotonicity and the three-band obstruction to extending the double guard construction

## 1. General ordered donor-pair law

Use lower-envelope convention, ordinary forward marks with old interval (a,b), new interval (c,d) and a<c<b<d. Equal width is not required in this section. Let i be the owner, A its old outgoing donor at b, and B its new incoming donor at c. Put s=p_B-p_A and let delta denote the offsets. Every actual mark satisfies the strict inequalities

        s(c) < delta_i-delta_B < s(b).                 (1)

Indeed at c the new owner ties B, so delta_i-delta_B=p_B(c)-p_i(c); the old owner is strictly below A because a<c<b. At b the old owner ties A; the new owner is strictly below B because c<b<d, giving the second inequality. This applies regardless of the other two adjacent donor labels or whether any donors coincide across the banks.

For a fixed ordered pair (A,B), consider any sequence of actual marks with pairwise disjoint closed combined spans. For degree <=3, a nonconstant s has at most two distinct critical points. Every open overlap interval (c,b) avoiding all critical points lies in a strictly increasing component of s, by (1). There are at most two such components. At most two disjoint overlaps can contain a critical point in their interior. Taking critical points on the endpoints as belonging to a suitable adjacent closed monotonic component does not create an exception: if there is no interior zero of s', the sign throughout the overlap determines a single increasing component including its endpoints. If s is constant, (1) is impossible.

Within one increasing component, the offsets of the owners of these marks are strictly increasing in chronological order. Indeed if (c_1,b_1) precedes (c_2,b_2), b_1<c_2, so

        delta_{i_1}-delta_B < s(b_1) < s(c_2) < delta_{i_2}-delta_B.

The middle inequality is strict even at a zero derivative endpoint because the component is strictly increasing. Thus the time-ordered offset sequence for this donor pair consists of at most two contiguous increasing blocks plus at most two exceptional marks, before interleaving with marks of other donor pairs. This holds also with tied offsets in the entire bank: ties cannot occur among marks in one increasing block.

## 2. Common-bracket donor injection

Let a consecutive time window J contain several marked owners, and suppose each of those owners has a strict occurrence before all of J and another after all of J in the old bank. Suppose their old outgoing donor occurrences lie within J (one may replace J by a larger interval if the outside witnesses still remain outside). Then these actual old outgoing donor labels are all distinct.

If two chosen owner exits had the same donor g, take the second exit's owner j. There is an actual strict occurrence of g immediately after the first exit and before the second marked owner run, then a strict occurrence of j in the second run, and then a strict occurrence of g immediately after the second exit. All these can be sampled inside J, away from endpoints. The two stipulated outside occurrences of j give j g j g j at five strict times, requiring four distinct roots of p_j-p_g. Contradiction. The labels j and g differ because the second exit is ordinary. The same reverse-time argument gives the symmetric injection for new incoming donors if the owners have outside witnesses in the new bank.

This useful fact is independent of equality of widths or any offset restrictions.

## 3. Three-band reversal

Suppose three ordered disjoint time bands each contain a designated strict occurrence of every owner label in a set O, with each label appearing exactly once in each designated list. The actual bank may have additional strict occurrences and extra labels.

Every pair i,j in O must occur in the same relative order in the first and third designated lists, and opposite order in the middle list. To see this, start the first pair projection with i j. The only possible second two-letter order that does not lead to at least five alternating runs after adding the third list is j i, and then the third must be i j. Therefore the designated middle order is precisely the reverse of the first order.

Moreover the actual restriction to O between the first and last designated middle occurrence is in this reverse order, allowing repeated identical labels separated only by extra labels. For a pair with first order i,j, the designated pair projection gives i j j i i j, whose compression has all four allowable runs. At middle times the pair may only continue j then i: any i before a designated middle j, or j after a designated middle i (inside the middle band), would add extra runs by using the outside occurrences. More formally, if an extra i occurrence precedes an extra j occurrence in the middle band, the pair projection over all three bands contains i j i j i j by selecting the first i,j, those extras, and the last i,j, a contradiction. This directly rules out every opposite-order actual pair, irrespective of where the designated middle occurrences lie. The same argument applies to the new bank whenever its three lists are also present.

## 4. Consequence for a natural attempt to add a third band to the double-guard lower construction

Assume every owner in O has one marked pair in an early band and one in a late band, and suppose a prospective middle band, strictly between those outer bands in both envelopes, contains one strict occurrence of every O label (not necessarily marked). Let N be total label count and n=|O|. Assume all early marks have the same ordered donor pair (A,B) from section 1: A is the old outgoing donor, B the new incoming donor. In particular the existing double-guard lower construction meets this hypothesis. We do not require common donors for the late marks, and we permit arbitrary other labels and auxiliary activity.

Consider any collection of additional forward marks whose owners are in O and whose entire old owner run and outgoing donor sample are within the middle band. The number of such additional marks is at most

        N-n+5.                                      (2)

If the early overlaps all lie in a single increasing component of s (as in the original two-band construction), the stronger bound is N-n.

Proof: Every middle marked owner has an old strict occurrence in the early and late bands, so by section 2 its old outgoing donor is unique among the middle marks. There are at most N-n marks whose old outgoing donor lies outside O.

For the other marks, the two distinct labels of the old owner->donor transition lie in O and hence are in the reversed early order, by section 3. If both labels' early marks are in the same increasing component from section 1, their offsets are strictly decreasing along this middle transition. But the strict comparison at b between the original tied pair and the new strict owner requires delta_A>delta_i, an offset ascent. Contradiction.

There are at most two exceptional owners whose early overlap contains an interior critical point. By donor injection, at most two middle marked exits have an exceptional owner as their old donor. A middle mark owned by an exceptional owner but with ordinary (nonexceptional) old donor can be bounded by a different count: between any two actual occurrences of that exceptional owner in the middle band, no other O label occurs, by the full middle-order property. Therefore an old transition from that exceptional owner to any other O label can occur only at the end of its entire middle O-group, at most once. Thus at most two such middle exits have exceptional owner (not exceptional donor).

If neither label is exceptional, the only remaining possibility uses different increasing components. As the chronological early marks have at most two increasing-component blocks after deleting the exceptional marks, the actual middle-order O labels traverse these two blocks in reverse order, with at most one transition from one block to the other between distinct ordinary O labels. Extra labels cannot create a second such transition. Hence at most one middle mark of this type. Therefore (2) holds: N-n outside donors, at most two exceptional donors, at most two exceptional owners, and at most one block transition. In the no-critical-overlap, single-increasing-component case there are no exceptional labels or interblock transitions, giving exactly the sharper N-n.

In particular the total number of outer plus additional middle marks in this specific architecture is at most 2n+(N-n+5)=N+n+5<=2N+5, and at most N+n<=2N in the single-increasing-component case. This obstructs the proposed 2.5N improvement by merely exposing a middle child-only band of the two outer shared-donor guard construction; it does not bound marks in unrestricted geometries. It also does not rule out marks elsewhere, owners not in O, or a different construction without the common early ordered donor pair.

## 5. Controls

The exact replay constructs actual rational equal-width forward marks with common ordered guard pair in a quadratic child stock for N up to 66, checking full strict owner intervals and all ordinary endpoint donors in both banks by Bernstein coefficients, and verifies (1) and the strict offset order directly.

A separate actual cubic stock p_i(t)=x_i(t^3-t)+x_i^2 uses three separated bands where the parameter t^3-t is respectively increasing, decreasing, increasing. Each child appears in all three bands; exact rational samples certify the full pair-order reversal, and rational sign brackets certify that the same affine-in-x constant offsets shift every adjacent transition forward in the two outside branches and backward in the middle branch. This second control is not an equal-width construction; it illustrates the genuine direction obstruction with true cubic winner inequalities.
