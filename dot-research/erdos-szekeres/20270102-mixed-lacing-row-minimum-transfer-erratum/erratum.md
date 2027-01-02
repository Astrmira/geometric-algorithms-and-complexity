# Correction to the original add-only result

Original: [mixed-lacing-row-minimum-transfer/proof.md](../20270102-mixed-lacing-row-minimum-transfer/proof.md), commit `5b9d69b90e0c5ffb032741039e7dd49bf69b0c54398e36549f025be4dc439a2b`. Section 3 is replaced by the erratum below. Historical file remains unchanged.

# Erratum to mixed-lacing-row-minimum-transfer.md, section 3

The original note is preserved for provenance. Sections 1, 2 and the pure-B rotation-defect mechanism of section 4 remain valid. The following replaces section 3 and corrects its stated use in the scope/discussion.

## 1. The precise invalid inference

The original section 3 inferred that a top label p of incoming ordinary cap cardinality K, because it has no outgoing C edge and actual pure-Bheight h(p)<b, cannot start an ordinary cap with K-1 vertices. This is not justified. An ordinary cap starting at p can first use B edges to later points and then turn to C edges between those later points. The absence of a C edge directly from p does not imply absence of a later C tail.

Therefore withdraw the unconditional claims in the original section 3 that the top-height assumption alone proves an ordinary cap bound K-1 after deletion, that every surviving (K-1)-cap has its source strictly before the earliest top label, and that **all** such caps and interweaved pairs automatically lift under only the original top-height assumption. The pure Bcap estimate in that section does not use this false inference.

## 2. Correct deletion statement

Keep the definitions of L/R universal extension labels and alpha,c from original section 1. Assume c=K is attained, write q=x_K for the earliest top, and suppose h(q)<b. As there are all-L B edges along the original top row, a later top label of height b would prepend to its witnessed Bcap by the edge from q and contradict the pure Bcap budget. Hence all top labels have h<b.

Delete D={x_1,...,x_(K-1)} to obtain P'. Each remaining point p with original c(p)=i<K has a deleted preceding same-row point x_i with L edge x_i->p; that edge can prepend to any cap, in particular a pure Bcap because L edges are B. Therefore no such p starts a pure Bcap of length b in P'. Top labels already have actual h<b. This proves unconditionally that P' has pure Bcap edge maximum at most b-1.

If the original true convex maximum is at most K, as assumed in the target sharp sector problem, then P' also has ordinary cap maximum at most K-1. For any K-cap beginning at a retained p of original c<K, prepend x_i to contradict the original cap bound. If it begins at a top p (c=K), an actual original K-cap ends at p. The established touching-cap lemma, sector-laced-cap-induction-bridge.md section 1, gives K+1 convex-position points from those two touching original caps, contrary to the true convex bound. This is the required valid replacement argument. It uses actual convexity and not merely the cap-only hypothesis.

## 3. Correct lifting statement and the single remaining source exception

Continue to assume the original true convex bound K. Let C be any (K-1)-vertex cap in P' starting p. The source p cannot occur strictly after q: the edge q->p must be L, since R would append p to the original K-cap ending at q. Prepending q to C by that L edge yields a K-cap starting at q. The touching lemma again contradicts the original convex bound.

Thus p<=q. There is one possible source exception p=q, since q is retained and an outgoing (K-1)-cap from q has not been ruled out. In particular the original unconditional source-order assertion must be weakened to this statement. If one adds the genuine hypothesis that q starts no (K-1)-cap in P' (or in P), the exception is removed. Alternatively the following transfer applies individually to caps whose source p is strictly before q, without any global hypothesis on the exceptional source.

For p<q, c(p)=i<K and p is not the deleted row-first x_i. The L edge x_i->p prepends to C to produce an actual K-cap. No L predecessor of x_i exists, since that would further extend the K-cap. Hence alpha(x_i)=1. Also alpha(p)=2: the edge x_i->p provides at least two, but a cap with at least three vertices ending at p in an L edge would concatenate with C to produce at least K+1 cap vertices.

For two interweaved (K-1)-caps in P' with sources p1<p2<q and ordered endpoints r1<r2, where p2<=r1, both source alpha ranks equal two. Thus their connecting edge is R and i1=c(p1)<c(p2)=i2. Their replaced sources satisfy x_i1<x_i2<p2<=r1<r2: the lifted K-caps are strictly interweaved.

For a cap with source p<q take a maximal incoming ordinary cap of P' ending at p. Its starting point z<=p occurs before q, hence c(z)<K. Prepend its deleted row-first by L, giving c(p)=c(x_i)>=c_P'(p)+1. The original outgoing Bheight at its endpoint is at least the height in P'. If the smaller cap was mixed-laced at budget b-1, i.e. c_P'(p)-1+h_P'(r)>=b-2, its lift is therefore mixed-laced at b. Applying this to both sources before q gives exactly the claimed pair conflict by the still-valid original section 2. No claim is made that an arbitrary pair using q as one of its sources can lift this way.

## 4. Independence of other sections and remaining premises

Original section 1, universal L/R extension labels and the injective ordinary rank plane, does not use any top-source cap-height identification. Original section 2, the actual mixed-lacing interweaving conflict, uses the previously proved true-convex non-first-top source suffix minimum and the fact equal top-row endpoints are B-related; it concatenates only explicitly witnessed pure-B tails after making the ordinary prefix pure B by a positive R edge. It does not suppose a cap starting at a top point is pure B.

Original section 4 concerns a surviving mixed rotated cup consisting of a genuine Bcap of length b-1 and a C successor. It needs only the valid pure-Bcap estimate of section 2 above (not the ordinary cap-height assertion). Its anchor p cannot be top because it actually has a C successor, which would append to an incoming K-cap. Its deleted same-row x_i gives an L B extension to a full b-edge Bcap. The injection into fullheight roots and the initial-wide-bank observation therefore remain valid.

The rotation defect remains unresolved, and the one-top stock counterexample still excludes an unqualified stronger interweaved pair existence theorem. Independently, the corrected conditional transfer has the additional possible single source q of a surviving shorter cap. None of these open premises should be silently removed.

This erratum does not change the independent universal-endpoint-anchor-sharp theorem, the two-cap height conflict, the exact lower-anchor enumerator, canonical core theorem, or the saturated-low rightmost-top direct proof. Those use only actual pure Bcaps when applying h and never assume that an ordinary cap starting at a top label remains entirely B.

A minimal actual illustration of the withdrawn general implication is p=(0,0), q=(1,2), r=(2,1). Both direct edges from p are B, so p has no C successor. Its pure Bcap height is one, but p,q,r is an ordinary cap of two edges with a B->C turn. This illustration need not make p a top label under the original additional hypotheses; it refutes the general inference used in the proof, not by itself the whole original conditional claim.
