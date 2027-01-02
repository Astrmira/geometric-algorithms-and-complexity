# One-hole full N ladder: actual insertion contradiction and adjacent exceptional-height conflict

This is an add-only improvement to one-positive-hole-N-terminal-localization-theorem.md and the following global-L ladder notes. It removes the incoming-secondheight shift obstruction in a local append case by inserting the actual low R labels into the genuine full ladder. It does not establish the full arbitrary-b one-positive-hole sector.

Use their notation B=b-1, N missing exactly H=(a,k), and T_d=(d,0), A_d=(B,d). Assume k>=2 so every T_d and its Q_d witness is present, and the entire N sequence T_B,T_(B-1),...,T0 is a true Bcap of B edges. Every good index d!=a attains original incoming c=b by the localization theorem. In the high-W application any actual b-edge ordinary low cap to a matched complete R_h with source original incoming edge rank >=B-h gives the forbidden anchor lowercup after its true column is appended.

## 1. Single insertion in the actual T interval

Let p=R_h with 1<=h<=B and suppose its actual x-order is

    T_h < p < T_(h-1).

(The left inequality automatically holds for a matched h because the full B ladder at T_h has length h: if p preceded T_h, its reverse-c edge to T_h would be positive L from nonwide p, contradicting its own height h.)

Assume T_h attains a true maximal B-edge ordinary N cap. Let C be any such cap ending T_h. Suppose appending the actual edge T_h->p to C fails. Then the last turn is cup, so this edge supports an actual incoming two-edge cup. The edge must positive, since a negative edge universally appends. Therefore every following turn into any later vertex, in particular T_(h-1), must be cap by the no-four-cup property.

Also p->T_(h-1) is positive (reverse original c would prohibit a negative edge) and L from nonwide p. Hence the actual p,T_(h-1),...,T0 positive tail is a cap.

Consider now the full actual N ladder with p inserted between T_h and T_(h-1):

    T_B,...,T_h,p,T_(h-1),...,T0.

Every turn away from the insertion is the original ladder turn. The turn at p is cap by the incomingcup2 witness just proved. The turn at T_h is cap in any one of these independently checkable circumstances:

* h=B, so there is no preceding ladder edge;
* the actual edge T_(h+1)->T_h is globally L, which directly means no following cup turn from any later point (irrespective of the rest of the chain);
* that edge supports an actual incomingcup2, which forces every following turn cap. In particular if both T_(h+1),T_h have original c=b, the edge cannot R (same original incoming rank), so it has exactly such a witness.

In any of those circumstances the displayed chain is a genuine b=B+1-edge cap ending original N T0, impossible. Thus the append to p of any given maximal N cap C ending T_h succeeds in that case. If its real source rank meets B-h, we obtain the qualifying original prefix. This argument does **not** require any bound on I_P(T_h).second, so it applies even at the shifted e_h=h+1 labels of the one-hole duality.

## 2. Explicit scope of the possible source-rank shortage

For d!=a, the localization theorem provides a maximal N cap to T_d from canonical A_d except when H lies on its horizontal route (d=k<a), in which case the one-diagonal alternate source A_(d+1) works. The canonical source has actual N incoming rank B-d unless a=B and the missing top-row label A_k lies earlier in its source-row witness (d<k); in that top-row case the known bound may be one smaller. For the alternate source when d=k<a, the available source bound is B-d-1, not necessarily B-d, even if the original top row is otherwise full. If H=(B,k) it is still B-d-1 because the missing A_d is after its alternate A_(d+1).

Consequently for the single insertion using d=h, the actual source may be one short at h=k or (if a=B) at h<k. For the earlier first-append branch using d=h-1, the universal verified bound B-(h-1)-1=B-h is already sufficient, provided T_(h-1) attains the maximal N cap and the actual h_P(T_(h-1))<=h (or uses the independent h=1 last-edge argument). The exceptional T_a remains separate unless a genuine maximal N witness with sufficient incoming source rank has been established; the rank-2 interior diagonal gate recovers one such source of rank at least B-a-1, enough for target h=a+1 but not automatically for h=a.

In particular if H is interior a<B with k>=2 and a-k>=2, the global-L ladder refinement gives h_P(T_d)<=d+1 for all good d>=1 and the direct h=1 first-append at T0. In the opposite T interval, the preceding turn at T_h is good-good incomingcup2 except when h+1=a; there the globally L exception edge follows from a-k>=2. Hence for this precise missing-type class every matched complete h outside {k,a,a+1} is independently excluded (h=0 by the canonical A0 prefix, h>=1 by the above first/second-append dichotomy). This is a conditional subfamily conclusion, not an extension to near-diagonal or top-source-row hole types.

## 3. The two adjacent exceptional targets a and a+1 cannot both survive in this subfamily

Keep specifically a<B, k>=2, a-k>=2, high W. Suppose both p_a=R_a and p_(a+1)=R_(a+1) have complete actual high columns.

If T_(a-1) precedes p_a, the good-index global height bound gives h_P(T_(a-1))<=a and the standard first-append supplies a qualifying cap to p_a (its maximal N cap source rank is >=B-a). Thus assume p_a<T_(a-1). The genuine same-R height order gives

    p_(a+1) < p_a < T_(a-1).

The good T_(a+1) precedes p_(a+1), because its actual Btail has length a+1 and p_(a+1) could not positively prepend it with equal true height; reverse negative is impossible. Its canonical maximal N cap exists, with source rank >=B-(a+1), since its index is above the interior hole firstheight a. If that cap appends into p_(a+1), it qualifies the complete column and contradicts W.

Otherwise the failure certifies the actual positive edge T_(a+1)->p_(a+1) supports incomingcup2. Now replace the single actual N label T_a in the full descending ladder by two actual R labels:

    T_B,...,T_(a+1),p_(a+1),p_a,T_(a-1),...,T0.

The actual increasing x-order was just proved. The joining turn at T_(a+1) is forced cap by its preceding good-good equal-original-c edge (incomingcup2), or is absent if a+1=B. The joining turn at p_(a+1) is forced cap by the incomingcup2 failure witness. The actual same-R positive edge p_(a+1)->p_a universally prepends, forcing the turn at p_a cap into p_a->T_(a-1) (the latter is positive L by reverse original caprank). All remaining turns are the unchanged actual full B ladder.

Thus the displayed real cap replaces one label by two, and has B+1=b edges ending original N T0, contradiction. The proof does not require the exceptional T_a to be nonwide or to have a maximal incoming cap, since it is removed from this witness.

Hence among the two adjacent exceptional heights a and a+1, at most one can be matched-complete in the original viable high-W geometry of the interior a-k>=2 class. Together with §2, at most two matched complete heights can remain in this class: k and at most one of a,a+1. Removing that final pair, and the other missing-type classes, is still a further step. In particular this is **not** a full arbitrary-b delta=3 sector proof.