# Saturated remainder is incompatible with any nonempty initial wide bank

This is a new full sharp subfamily of the initial-bank reduction. It does not require the remainder to have no wide labels and uses the exact physical outgoing ranks, rather than an assumed common-small structure.

Use I, v, T and deficit d=F_b(K)-1-|T| as in nonfirst-top-source-initial-bank-reduction.md. Assume I is nonempty. As established there, T has ordinary capmax<=K-1 and pure Bcap max<=B=b-1, and every outgoing B rank and wide status of its labels is unchanged from the full P. All I labels precede and lie below every T label and v. The label v is non-wide and below all T labels.

## 1. A forbidden remainder cap in the general deficient case

The full stock cannot admit a genuine (K-1)-cap in T ending q of actual Bheight B, whose very first prescribed edge supports an actual ordinary cup2 in T.

Indeed take any initial bank label a. It precedes the source of that cap. The joining turn into its first edge must be cap, since otherwise prepend a to the prescribed actual cup2 and get a forbidden four-point cup. Thus prepending a yields a K-cap in P, ending q and avoiding v.

If v follows q, append the C edge q->v, giving K+1 cap vertices. If v precedes q, v is below q and non-wide, so it can prepend to q's actual Bcap of B edges, obtaining Bcap length b. In particular v is an actual fullheight non-wide anchor. Moreover a precedes and is below v. If triangle a,v,q were cap, it would concatenate to that Bcap of b edges via q, giving b+1 Bcap edges. Hence it is a strict B-B cup. Since the restored K-cap from a to q avoids v, adding v as the lower vertex gives a convex (K+1)-gon.

This proves the forbidden-remainder-cap pattern, without assuming saturation of T. In particular there is no need to assume v is before the beginning of the T-cap; its relative position to q suffices.

## 2. Zero remainder deficit forces such a cap

Suppose d=0, i.e. |T|=F_b(K)-1. In the prior cap census for T,

    |{c_T<=b}|<=binomial(b+1,2),
    each row c_T=b+1,...,K-1 has <=b labels.

Their sum is exactly F_b(K)-1. Thus equality implies both that the low T ordinary ideal grid [2]x[B] is entirely occupied and that every higher row is full.

Let S_T be this saturated low T stock. Both its ordinary outgoing and incoming exact ideal families exhaust the whole grid; complementary rank duality at saturation holds. In particular the ordinary outgoing one-column labels T_B,...,T0 lie in its full incoming caprank b=B+1 row. This row is B-related and every T_d has outgoing cup max one in S_T, so the chain T_B,...,T0 is an actual Bcap of B edges. T_B has actual Bheight exactly B, since all of T has pure Bcap max B. T_B is actually non-wide in T: a wide label with incoming ordinary caprank B+1 in a stock with Bcap bound B is impossible (its incoming cap is B, and the next B edges would have to cup into it, making its outgoing Bcup2 forbidden). The same non-wide status and height hold in P, by unchanged outgoing B ranks.

Now choose the actual labels of S_T with ordinary outgoing ideals

    (B,B),(B,B-1),...,(B,0)=T_B.

Each successive actual edge has first-edge ordinary cup rank two, by the singleton second-column difference. Thus every preceding turn into one of those edges is cap, since otherwise the prescribed cup2 could be prepended to give a four-point cup. The displayed sequence is a genuine ordinary cap of B edges ending T_B; its first edge supports actual cup2 in S_T.

Every T higher row c_T=b+1,...,K-1 is full with all b possible actual Bheights h=0,...,B. Its label of height B is non-wide (wide labels have incoming all-B cap size <=B+1=b). Each belongs to the same non-wide exact Btype (B,0) as T_B, so these rows form an actual C column in increasing cap rank and x order. Append the entire height-B C column to the B-edge ordinary prefix just constructed. There are K-1-b new labels and the resulting ordinary cap has
    
    B+(K-1-b)=K-2 edges,

i.e. K-1 vertices. It ends at a height-B label q and retains its prescribed first-edge cup2.

This is precisely the forbidden pattern of section 1. Therefore d=0 is impossible whenever I is nonempty and the original convex bound K holds.

## 3. Exact sharp consequence for a one-label initial bank

If the maximal initial wide bank has size r=1, an overage |P|>F_b(K) would imply d<r by the bank census, hence d=0. Section 2 excludes this. Thus the full sharp bound holds for every actual stock with just one initial wide separator, even if it has other wide labels later in the remainder.

More generally every nonempty initial bank in a true-convex-valid P necessarily incurs at least one rank vacancy in its remainder. The remaining problem for arbitrary r>=2 is to prove a vacancy count at least r (or obtain another convex contradiction), not merely this first vacancy.

## Scope

All caps and lower cups are actual strict chains. No assumption is imposed on the ordinary wide/nonwide pattern within the saturated remainder beyond its real rank census. The proof does not invoke the false B-laced pair existence hypothesis or a computational search. The forbidden first-edge-rank2 pattern is available for any deficient remainder too; its exclusion may be useful for further rank-path compensation.
