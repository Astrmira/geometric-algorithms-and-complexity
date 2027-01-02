# Unified critical-source threshold graph and exact row-cover implications

This extends fullheight-port-thresholds-and-dual-record-deletion.md to both kinds of longest caps and formulates a concrete sufficient rank-row deletion problem for the original zero-slack sector. The existence of a feasible row assignment remains open; this is not a completed cardinality proof.

Assume the signed sector at K=b+2: ordinary cup maximum two edges, negative-only cup maximum one edge, rotated cup maximum b, true convex maximum at most K. Use actual full-stock ordinary incoming ideals I(p)=(r,k) in [2] x [b+1]. A critical source is a label starting an actual K-vertex ordinary cap or a b-edge pure-Bcap (either or both).

## 1. Uniform geometric threshold for all critical sources

For any earlier t before a critical source a, the edge t->a supports an actual outgoing ordinary cup2. In the K-cap case, choose the first successor z of such a cap: triangle t,a,z is cup, else prepend t to exceed the convex bound. In the full-Bcap case this is the previous proof: C->B is cup automatically, and a B-cap turn would exceed the rotated budget. Hence a has no incoming ordinary cup2 (a witnessed predecessor cup could extend along this first cup turn to a forbidden four-point cup), so I(a)=(r,0). Its cap cardinality r+1 is a strict x-record.

For any critical source a_i not first x, put

    m_i=max_{t<a_i} slope(t,a_i),
    g_i(x)=a_i.y + m_i (x-a_i.x).

Order the union of both kinds of critical sources in x. For any two nonfirst ones a_i<a_j the proof from the fullheight case works verbatim, using **ordinary** outgoing cup2 supported on every predecessor edge into each critical source, even if that edge is C. Every t,a_i,a_j with t<a_i is cap (the edge a_i->a_j has cup2); every a_i,t,a_j with a_i<t<a_j is cap (the edge t->a_j has cup2). Weighted slopes therefore give

    slope(a_i,a_j)<m_i,   m_j<m_i,   g_j(x)<g_i(x) for x>=a_j.x.

This does not need both roots wide or of the same type. A nonfirst K-cap source's witnessed first edge is B: every earlier predecessor gives a two-edge cup along it, whose final edge must be B by the C-only-cup bound.

## 2. Exact bipartite graph of possible first edges

Let the right-side eligible ports be labels p with I(p)=(s,1) and at least one of:

* K-port: an actual ordinary cap of b edges starts at p;
* B-port: actual pure-Bheight at p equals b-1.

All B-port claims concern the full stock. A label can be both.

For each nonfirst critical source a_i<p, join it to an eligible p exactly when p.y>g_i(p.x). The same threshold lemma applies: this inequality says every t,a_i,p with t<a_i is cup. Hence a_i->p supports actual incoming cup2, whose exact incoming cap rank is one by I(p)=(s,1). Conversely either of these rank facts gives the threshold inequality since a_i is not first. The edge is B because it ends a two-edge cup. The actual incoming cup2 prevents any outgoing cup2 with that edge; it therefore prepends to every actual ordinary cap of p, and to every actual Bcap of p.

If p is a K-port the edge starts a real K-cap by appending the chosen b-edge suffix. If p is a B-port the edge starts a real full Bcap by appending the chosen b-1-edge B suffix. Conversely every actual K-cap or full Bcap from a nonfirst source has its second label of the indicated eligible type, in T1, and the threshold holds, by the previous dual deletion proof (including the global [2] x [b+1] complementary rank argument for second label of a K-cap). Thus this graph is exact for the possible first edges of maximal chains from every nonfirst critical source. Every edge produces at least one such full actual chain, not merely a compatible rank pattern.

As before all T1=(s,1) labels form a true concave cap (any edge between them has incoming exact cup rank one by first-column-only ideal separation). Filtering to either or both eligible types preserves a concave chain. The strict upper superlevel set of that cap relative to one affine threshold line is an interval; restricting to points following the source still gives an interval. Each eligible port's adjacent critical sources form a suffix among the nonfirst critical sources before it, by the strict threshold-line dominance. Both interval statements are exact geometric restrictions.

Deleting the first x label and any vertex cover of this bipartite graph consequently hits all original K-caps and full b-Bcaps. A graph cover is sufficient for that hitting problem; a general deletion could also hit a maximal chain at a later vertex and need not be a cover of its first edge.

## 3. Low rank rows and a sufficient one-per-row scheme

Now use the no-high-fullheight assumption from central-source-record-deletion-reduction.md: there is no non-wide fullheight label of c>=b+2. Every critical source is then low, with c<=b+1 and r<=b. For K-cap sources this follows from the cap-only record property plus the true-convex touching-cap lemma (all strictly before the earliest original top label); for fullheight sources, a wide one has incoming cap entirely B and a non-wide one is low by the hypothesis.

For each r=0,...,b, label the optional unique T0=(r,0) slot A_r and optional unique T1=(r,1) slot P_r, by incoming rank separation. P_0 is nonexistent and A_0 is the first x label. A high T1 label P_(b+1) may exist and may be eligible as a port; do not silently discard it.

Any mixed rotated b-cup surviving a deletion must start in original coordinates from a point p with actual Bheight b-1 and C successor in the full stock. Declare every such p a mandatory mixed root for the sufficient deletion scheme. It lies low since its C successor rules out incoming cardinality K, and its incoming second-column height is <=1 by the actual incoming/Bcap complement argument. Therefore it occupies one of A_r,P_r for r<=b.

At most one such mandatory root occurs in each fixed cap cardinality row r+1: an equal-c row has all edges B and universal L (it cannot be R, since that would increase c). Such an edge prepends to every Bcap at the successor. Consequently actual h decreases strictly along the row, and two labels of the same Bheight b-1 cannot occur.

Introduce x_r in {0,1} for r=0,...,b. If x_r=0, delete A_r if present; if x_r=1, delete P_r if present. Empty slots may be picked (then no deletion is spent). Force x_0=0. Force x_r=0 for each mandatory mixed root in A_r and x_r=1 for each in P_r, with no direct contradiction in the same row as just proved. For the high extra port set x_(b+1)=0 as a fixed auxiliary value: it is not allowed as an extra deletion slot under this budget.

For every actual graph edge from A_r to P_s, impose precisely the monotone implication x_r<=x_s. This is equivalent to covering that first edge by the chosen deletion: keeping A_r means x_r=1, and then P_s must be deleted, i.e. x_s=1. Edges from the first source need no extra rule, since A_0 is deleted.

The resulting finite implication system has an exact feasibility criterion: there is no directed path of implications from any variable forced to one to a variable forced to zero. Necessity follows by propagating ones. Sufficiency is the assignment with value one on the forward reachability set of all forced-one variables and zero elsewhere. This characterization refers to the sufficient one-per-row first-edge-cover scheme, not to all possible real deletions.

A feasible assignment deletes at most b+1 labels. It hits every K-cap and full b-Bcap by sections 1–2, and every original mixed rotated b-cup by removing its mandatory root. The remaining stock then has ordinary cap maximum K-1 and rotated cup maximum b-1, with the ordinary and negative-only cup bounds inherited. Its cardinality, if the original exceeded binomial(b+2,2), still exceeds binomial(b+1,2). Any valid inductive numerical theorem at these reduced parameters would contradict the overage. The unresolved issue is to prove this real implication system feasible, or use slack/other hitting choices when it is not. The reduction does not assume a cap-only stronger laced-pair theorem.

## 4. A genuine directional restriction on direct conflict edges

Suppose a mandatory-zero row contains A_r=t (actual h=b-1 and C successor), and its T1 label P_r=p is eligible. The incoming ideals differ by the singleton second-column cell, so t precedes p, and their B edge supports actual incoming cup2 and prepends to every cap starting p. Thus p cannot be a B-port, otherwise t would have Bheight b. If eligible it must be a K-port, and t starts a genuine K-cap through p.

Consider an actual graph edge from a fullheight root u=A_s to this K-port p. Choose any actual b-edge ordinary suffix cap of p ending q. Both t and u can prepend, yielding real K-caps to that **same** q.

Since t has a C successor, q must be below t in y. Otherwise take any w with t->w C. If w is after q, q->w C extends the witnessed K-cap; if it occurs before q, t,w,q is C-B cup and w is a lower vertex for the K-cap from t to q (or its presence on the cap contradicts strict cap subsequences). Equality w=q cannot occur under the supposed q above t. Thus q.y<t.y. Since u is fullheight and cannot have C successor, q.y>u.y. If t<u, then t,u,q is C-B cup, and u lies strictly between the endpoints of the K-cap t..q. It gives the same lower-vertex contradiction. Therefore u<t, and their cap-record ranks satisfy s<r.

Consequently a direct implication edge from a fullheight source into a mandatory-zero mixed-root row is necessarily forward in rank. In particular no such backward direct conflict is possible. This does not exclude forward conflicts or paths passing through ordinary K-cap sources, which are exactly the outstanding geometry.

## Scope

The source thresholds, graph and row implications use actual common-edge rank witnesses throughout. No abstract instance is presumed realizable. Feasibility of the sufficient monotone implication scheme has not been proved for all real minimally overfull candidates. The no-high-fullheight hypothesis is explicit, high T1 ports are included as forced-kept, and deleting mandatory roots is stronger than an arbitrary mixed-cup path hitter. The evidence gives a concrete structured residual problem rather than claiming the central zero-slack bound from unproved Hall or matching assertions.
