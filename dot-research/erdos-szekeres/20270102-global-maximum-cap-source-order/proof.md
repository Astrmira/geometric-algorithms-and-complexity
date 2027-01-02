# Global maximum-cap source order and sign rigidity

This is an unrestricted structural observation in the same actual sector. It applies to all actual K-caps, not only those constructed by low-prefix and complete high-column appending.

Let A_K be the set of actual labels that start some ordinary cap of K vertices in the full P. Assume such caps exist, and let q1 be the earliest label with incoming cap cardinality K.

Use the exact ordinary rank ideals in rectangle [2]x[K-1]. For each s in A_K its outgoing ordinary ideal has full first column K-1. The ordinary complementary incoming/outgoing rank disjointness immediately implies

    I_P(s)=(r_s,0).

This is the same actual common-edge concatenation argument as in low-cap-source-incoming-rank-rigidity.md with the full rectangle: a complementary cup would have three edges or a complementary cap K edges. Thus every source is an incoming cap-only record: every earlier point p satisfies c(p)<c(s), every ordered triple ending s is cap, and the distinct incoming r_s increase strictly along A_K. In particular every source lies at or before q1. If a source s followed q1, one could append s to a K-cap ending q1 by its incoming cap-only property.

For any two distinct sources a<s, choose any actual K-cap starting s and write v for its second vertex. The strict turn a,s,v must be cup, because the alternative would prepend a to a K-cap giving K+1 vertices. Its final edge s->v is B by d<=1.

Consequently:

* If a is non-wide, a->s must be C. Otherwise a,s,v is B-only cup2 beginning a.
* If s is wide, a->s must be B (wide s has no C incoming), hence a must be wide too. In that case the prescribed actual B edge a->s supports a Bcup2, using the chosen real K-cap first edge through s.
* Thus the source order consists of an initial block of wide labels, followed by a block of non-wide labels. The former are an actual Bcap, and the latter are an actual Ccap. No wide source may follow a non-wide source.

In particular if a<s are two non-wide sources, then a lies above s. For any equality of their cap endpoints q with y(q)>y(s), the actual triangle a,s,q is a C-B lower cup. A K-cap from a to q could add s if absent, or contradict its own strict cap subsequence if present. Therefore such an endpoint cannot be shared.

More generally let h<j be two complete high columns with respective actual low-prefix K-cap sources s and a. If both sources are non-wide and a<s, the actual top-row argument forces s before and below q_j: otherwise non-wide q_j can prepend to C_h, or q_j is a strict lower vertex for C_h. As a->s is C, the actual triangle a,s,q_j is lower cup; apply it to the K-cap from a to q_j to get a contradiction. So distinct non-wide sources must occur in the opposite order to their completed column heights (the earlier source can only be the smaller height in this comparison).

For low-prefix sources, the stronger elementary O_S=(b,k) rank separation already makes at most one non-wide source possible when a higher top endpoint is used in the pair step: if k>0, its actual low cup2 gives a lower middle vertex for the cap as in paired-complete-column-conflict.md. The present result is independent of that smaller-grid assumption and concerns all physical K-cap source geometry.

This is a source-order restriction, not an injection between complete columns and sources. Several wide sources, or one shared source, can still support several completed columns; no unrestricted sharp sector conclusion is inferred.
