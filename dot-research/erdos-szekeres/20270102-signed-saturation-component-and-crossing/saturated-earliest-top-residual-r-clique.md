# The exact remaining saturated R-clique after earliest-top substitution

Continue earliest-top-q-port-endpoint-substitution.md. Assume no high fullheight root for the final residual statement. Keep its Q of K-only eligible ports incident to at least one K-cap source with a C successor. All their suffixes end at the earliest top q, and no Q-port is high.

Define D0 to consist of a0 (the first label), every mixed root, and every eligible port **outside Q**. Unlike the simple all-eligible deletion, D0 is always a genuine R-clique.

## 1. Actual pair checks for the entire D0

All T1 labels have pairwise R edges by their common second incoming height one: their earlier-to-later edge cannot support an incoming cup2 by exact ideal separation, and therefore every preceding turn into that edge is cap. Every mixed root not of T1 is a cap-only A-type, so every edge into such a label is R. Two mixed labels of the same actual h=b-1 also have R edges by the equal-height lemma.

The only possible non-R cross pair therefore has a mixed cap-only label t followed by a retained eligible T1 port p. A non-R edge is a witnessed incoming cup2 on t->p. Its last edge is B by the negative-only cup bound and the impossibility of a positive-to-negative cup turn. It prepends to every actual cap at p, because an outgoing cup turn would extend that witness to a four-point cup. If p is a Bport, this gives h(t)=b, contrary to the mixed root's h=b-1. Otherwise p is K-only and t becomes an actual K-cap source by prepending to its witnessed b-edge ordinary cap. Since t has a C successor, its actual incidence puts p in Q, contrary to retention. This excludes the last non-R pair. Edges from the first label have vacuous R condition. Thus D0 is one actual cap from a0.

As with the hybrid deletion, its size is at most K-1=b+1: an actual K-cap D0 would end at a high eligible T1 port p (all other selected labels are low), and that port's true incoming cup2 last edge a->p with cap rank one would force the lower triangle a0,a,p, contradicting convex K. This argument by itself does not need the no-high-fullheight assumption.

## 2. Exact elementary reduction in all but one remaining pattern

D0 contains all mandatory mixed roots and all Bports. Every Kcap not already hit by D0 must use a second label in Q. Such a real suffix ends at q. Consequently D0 union {q} hits all maximum ordinary and rotated caps:

* if Q is empty, D0 alone suffices;
* if q already belongs to D0, D0 alone suffices;
* if |D0|<=b, adjoining q gives at most b+1 labels.

With no high fullheight root, any high eligible port is q, so every case with a high eligible port is included in the second bullet. No Q-port was high. Hence the only unproved deletion pattern of this specific stationary scheme is:

    Q nonempty, no high eligible port, |D0|=b+1.

Since Q includes every double-row K-only port, each low row of D0 contains at most one selected label. The displayed equality therefore means one actual representative in each low cap-rank level. By the earlier exact count |D0|=b+1-e0-l when no high eligible port exists, all low selected rows are nonempty and every Q-port lies in a double row (l=0).

## 3. Geometry of an unhit cap in this saturated pattern

Let a real unhit K-cap start at a (necessarily nonfirst) with actual second label p in Q. Its incoming source type is cap-only A_s. Its low rank row is occupied in D0 by a distinct label d_s; hence the representative is T1. If d_s is a Bport or mixed T1, the actual same-row edge a->d_s supporting incoming cup2 prepends its (b-1)-Bcap and gives h(a)=b, so a has no C successor. If instead d_s is K-only outside Q, the same-row incidence gives a K-cap from a through d_s. By the definition of Q, a cannot have a C successor. In either event a is an actual suffix-minimum K-cap source, hence it lies in the fixed initial wide bank union its non-wide minimum v (by the same B-predecessor argument as the non-first-top source theorem, which only uses the no-C-out hypothesis).

The actual p=P_r in Q is in a double row, so its D0 representative is t=A_r, a mixed h=b-1 source with the actual L edge t->p. Both a and t prepending to the same suffix give Kcaps ending q. Because a has no C successor, a.y<q.y; because t is a mixed Ksource, q.y<t.y. If t preceded a, the strict C-B lower triangle t,a,q would contradict the K-cap from t to q. Thus a<t, s<r.

The T1 records d_s and p are ordered in x by their strict incoming first heights, so d_s<p. The D0 representatives are an actual increasing-cap-rank chain, so d_s<t. Hence

    a < d_s < t < p < q.

The first turn a,d_s,p is cap by the T1-to-T1 R edge d_s->p. If the first edge of the actual cap suffix from p were C, the next turn d_s,p,z would also be cap (any final negative edge is universally R). Inserting d_s between a and p would then make an actual (K+1)-cap, contradiction. Therefore that first suffix edge is B. In particular h(p)>=1 in every still-unhit cap of this pattern; its K-only definition also gives h(p)<=b-2. This immediately excludes the saturated residual at b=2, where those inequalities are incompatible.

Finally every selected D0 label precedes q. Any Kport at or after the earliest top would produce a K-cap starting at a top: the equal/earlier rank extension q->p is L, since an R edge would append to its actual K-cap; if p=q itself it is high eligible, excluded here. Any Bport or mixed root after q would give h(q)=b by q's B edge into its height-(b-1) cap and q's non-wideness (a top has no incoming possibility of starting an ordinary cup2 together with its witnessed incoming cap; equivalently a wide label's incoming cap is all B and thus has at most b+1 vertices). This violates no-high-fullheight. The first label trivially precedes q.

The final D0 representative is at or after t and before q. Since q is the minimum y of the suffix after the mixed source t, it lies below that final representative, and their C edge appends to all caps. Thus D0 followed by q is itself a genuine K-cap on K vertices, starting at a0. This is an additional exact common top witness, not a completed argument for b>=3.

## Scope

This packet proves the full b+1 deletion budget except for the displayed saturated R-clique pattern with no high eligible port, Q all double rows, and actual surviving K-only suffix beginning positively. In that remaining pattern all unhit sources are in the fixed initial bank/minimum set, all unhit caps end at the same first top q, and D0 followed by q is a separate actual K-cap. It also independently closes this stationary scheme at b=2. It does not yet justify replacing a particular selected mixed root or port by q for arbitrary b>=3, and no such full sharp theorem is claimed.
