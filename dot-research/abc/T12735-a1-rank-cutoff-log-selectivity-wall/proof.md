# Dimension-five logarithmic obstruction for cutoff rank-halving graphs

Let n labelled Euclidean sites be ranked at each query by squared distance and then fixed ID. A cutoff halving graph, for integer s≥1, must have an outgoing edge from EVERY source of rank R>s into the first floor(R/2) labels. Here the query set is an affine k-flat. The previous sharp bounds are Θ(n log(2+n/s)) when k=1,2 and Θ(n²/s) when k=3,4. A universal strong halfspace net gives upper

    O_k(min(n², (n²/s) log(2+n/s))).

**Theorem.** For every sufficiently small fixed ε>0, for every sufficiently large N≥N₀(ε), there exists a stock of n=2N distinct rational Euclidean sites in ambient 6 with queries restricted to a 5-flat, and cutoff s=floor(εN), such that every cutoff halving graph has

    Ω((n²/s) log(n/s))

directed edges. Constants absolute; the construction embeds in all query dimensions k≥5 with arbitrary ambient stock. Thus the logarithmic selectivity penalty is real from dimension five onward, along sufficiently-large stocks in each small fraction regime. No claim is made that this lower holds for all (n,s), particularly s=O(1) or n below the hard-net threshold.

## 1. Known strong halfspace-net hard stock

Use János Pach and Gábor Tardos, *Tight lower bounds for the size of epsilon-nets*, Theorem 3, https://arxiv.org/abs/1012.1240 and author copy https://cs.nyu.edu/~pach/publications/EpsilonNetAMS041311.pdf. For every ε>0 and all sufficiently large N, a point stock X⊂R⁴ of size N has a finite family of halfspace traces H, each with |H|≥εN, whose minimum strong hitting set has size at least (1/(9ε))log₂(1/ε).

The following argument applies to any such hard family, not just their construction. For each distinct nonempty heavy trace fix a halfspace witness u_H·p<b_H, with strict separation for every p∈X (move the threshold slightly if required). We can ensure b_H≠0, since the finite strict margin is positive. Divide the witnesses into the positive-threshold and negative-threshold classes. The union of hitting sets for the two classes hits their union, so one class has hitting number at least half the original. Fix this class, denote its common sign by σ∈{−1,+1}, and discard the other one. We may take the retained stock and witnesses rational by simultaneously approximating the finitely many strict inequalities. In fact the original paper's construction via Lemma 2.3 uses positive thresholds already, so the sign split is optional for that particular hard family.

## 2. An extra degree of freedom isolates each graph source

Use a query space R⁵ with coordinates (u,t), where u∈R⁴. There are N target labels indexed by the retained stock X, whose scores are

    f_p(u,t)=u·p−σt,   p∈X.

There are also N source labels i=1,...,N. Choose distinct rational t_i∈[1,2]. Their scores are

    g_i(u,t)=a(t_i²−2t_i t),

where a>0 is a small positive rational independent of i,H. At t=t_i,

    g_j−g_i=a(t_j−t_i)²>0 for every j≠i.

For each retained halfspace H and each i, set the witness query

    u=(t_i/|b_H|)u_H,  t=t_i.

At this query f_p<0 exactly for p∈H, and f_p>0 exactly outside H, with strict finite minimum absolute score m>0 across the finitely many (i,H,p). Choose a small enough that every source has |g_j|<m/2 at every witness (the parentheses are uniformly bounded on [1,2]). Consequently at each witness all H targets precede all sources, then all sources precede all remaining targets. Within the source block i is uniquely first. Thus source i has total rank R=|H|+1>s. Its top floor(R/2) prefix lies entirely in H: for |H|≥1, floor((|H|+1)/2)≤|H|. A graph edge from i into this prefix must point to a target in H. Therefore the collection of target neighbors of each one of the N sources is a hitting set for the full retained hard family. It needs at least (1/(18ε))log₂(1/ε) members; summing over the N distinct sources gives the directed-edge lower.

For εN≥2, s=floor(εN) satisfies εN/2≤s≤εN, so N/ε=Θ(n²/s) and log(1/ε)=Θ(log(n/s)); constants do not depend on ε,N. The existence result holds for all sufficiently large N depending on ε by the cited theorem.

## 3. Physical rational Euclidean realization

Every affine score h_i(x)=A_i·x+B_i on R^k can be represented, up to the common query term ||x||²+C, as a squared Euclidean distance to a site in R^{k+1}. Choose common C so C+B_i−||A_i||²/4>0 for every i, and set

    z_i=(-A_i/2, sqrt(C+B_i−||A_i||²/4)),  query Q=(x,0).

Then ||Q−z_i||²=||x||²+C+h_i(x). In our k=5 model targets have distinct first-four coefficients; sources have distinct fifth coefficient by choice of t_i. Target/source labels are also different since source fifth coefficients may be chosen strictly smaller in magnitude than 1. All required order comparisons at the finite witness family are strict, so approximate the final square-root coordinates by sufficiently close positive rationals to preserve every group separation and every comparison g_i<g_j when i is the designated source. All sites remain distinct. Ties between arbitrary target labels inside a trace do not affect the forced outgoing target incidence. No affine-only surrogate claim is used: all witnesses survive in actual rational Euclidean six-space.

## 4. Scope and structural distinction

For k=3,4 the sharper shallow-cutting construction gives O(n²/s), so the source-isolation degree of freedom here is genuinely consequential. A single globally shared top-s landmark family may already need the log penalty at affine query dimension three; it is a different object and receives a separate theorem. The source-specific lower concerns the number of directed arc incidences under all-query/all-source rank-halving semantics, not a lower bound on bits needed by an implicit shared adjacency representation or on general approximate nearest-neighbor indexes. Source and target sets need not be distinct data types in the index; both are actual points queried under the same metric.

The standard halfspace-net lower is the known geometric input. The new transfer is the physical source-isolating reduction, which forces the log hitting number separately at linearly many sources.
