# Correlated last-arc transport for actual run-flow path rounding

## 1. Domain and exact marginal preservation

Use the actual multi-signal occurrence paths and actual guarded-pod physical response factors from the earlier expanded-hit flow proof. Their objective is exactly signal switch cost plus the number of factors with no true guard, with disjoint physical owner packets and explicit private backfill. Consider any fixed rational nonnegative unit flow f_i on each path's acyclic run DAG. This can come from the expanded-flow LP or another verified source. Only arcs of positive flow are kept.

The earlier rounding law chooses outgoing arc according to its marginal fraction at each vertex, independently of the previous incoming arc. Enlarge this to Markov laws whose state is the previous arc. At each internal vertex v choose nonnegative transportation variables T_v(e,a) for incoming arcs e and outgoing arcs a with

sum_a T_v(e,a)=f_i(e),    sum_e T_v(e,a)=f_i(a).

On reaching v along e choose a with probability T_v(e,a)/f_i(e). At source choose the outgoing arc with its marginal (unit total); add a dummy incoming arc if convenient. Acyclic induction proves every arc has exactly its specified marginal. The product of outgoing distributions T_v(e,a)=f_i(e)f_i(a)/t_v, with t_v total flow through v, is the independent vertex law and gives a feasible initial transport.

Path laws remain independent across distinct signal paths. Within a path, last-arc state captures correlations created by these transports. Its expected switch charge is unchanged, because arc marginals are unchanged.

One may first contract a directed positive-flow arc u->v if u has only that outgoing arc and v has only that incoming arc in the positive support. Every path using either endpoint must traverse the arc, and contraction preserves a bijection of supported walks. Carry the arc's entire physical run sequence, cost and per-factor hit flags into any incoming macro arc at the merged vertex (or outgoing macro arc if source); parallel arcs remain separately labeled. Each expanded walk traverses the contracted physical segment exactly once. A source-terminal forced chain is simply a constant segment. Iterating such contractions is mechanical and polynomial. This allows an incoming branch ID to remain visible at an immediately following outgoing branch after a shared forced corridor. No unsupported walk is added.

## 2. Exact local optimization of true expected defect

Fix all transports except T_v at one vertex of one path i. For each incident factor p compute:

- A_p(e), killed-prefix probability mass of arriving along incoming arc e, with no actual p hit along the prefix including e.
- B_p(a), probability of no actual p hit from outgoing arc a through the end, conditional on taking a; this includes the hit test on a.
- C_p, product of the exact no-hit probabilities on all other paths.

These are computed by ordinary forward/backward recursions on the last-arc Markov DAG. Acyclicity means the prefix and suffix recursions never use T_v. The probability of no hit on path i decomposes into the unchanged mass of no-hit walks avoiding v, plus

sum_{e,a} A_p(e) T_v(e,a) B_p(a)/f_i(e).

Thus the total actual expected physical defect is a constant, independent of T_v, plus the linear expression with coefficients

cost(e,a)=sum_p C_p A_p(e) B_p(a)/f_i(e).

All factors and flows are actual, all denominators are positive on retained arcs, and the switch contribution is constant. Solve this transportation problem exactly by rational min-cost flow (or an exact rational LP), retaining its row/column marginal constraints. The old transport is feasible, hence replacing it by an optimum cannot increase actual expected physical defect. This is not an optimization of separately coupled hit marginals; it directly optimizes a genuine joint path law. A prescribed single sweep over the actual vertices of all paths is polynomial and monotone; further sweeps may be used only within a specified polynomial budget, with no convergence-to-global-optimum assumption.

Bit lengths remain polynomial per fixed polynomial number of sweeps: transport supplies are the original rational arc flows. Choose a basic transport optimum, whose entries are sums/differences of fixed rational supplies and demands (the transportation constraints are TU after an overall common-denominator scaling). Thus all stored probabilities have polynomial-bit denominators independently of the number of updates. Forward and backward DAG products have polynomial-bit common denominator as before. Exact min-cost objective coefficients are consequently polynomial-bit.

The true expectation after all updates is still obtained by killed-DAG computation and factor no-hit products. Derandomize by revealing each path and each outgoing choice conditional on its last-arc state. The conditional expectation formula uses actual prefix hit flags and the suffix recursions of the current law. Choosing a positive-probability continuation with no greater conditional expectation is valid by exact averaging. Backfill actual physical private witnesses. If the initial flow came from a certified LP lower L, then

L <= OPT_phys <= D_returned <= E_after <= E_initial.

No generic strict improvement or small gap is claimed.

## 3. Strict actual restricted-bank improvement in both expectation and deterministic rounded cost

The following is a fixed analytic control, not a search for a favorable seed. On one signal path use the prefix

(0,1-p,0, p repeated six times, 1-p repeated four times, 1,0),

and the suffix

(1,1-q,1, q repeated twice, 1-q repeated eight times, forty zeros),

where p,q are Boolean. Main path length is 68. The prefix has four switches for either p, begins/ends at zero; suffix has four switches including its initial boundary from zero for either q, and ends at zero. The two prefix run-DAG paths only meet at state (14,1), after all ten p guard ports, and share the next arc to (15,0). The two suffix alternatives begin there and meet only at the final state (68,0). The union of these labeled maximal-run arcs has exactly four complete paths, one for each (p,q); direct exact enumeration verified four walks and eight switches in each. Contraction of the forced shared arc between (14,1) and (15,0) creates a separator with distinguishable incoming p and outgoing q branches.

Make ten fresh positive length-three guarded odd-cycle pods. Their unique failing phases (a,b) are distributed in the matrix

          b=0  b=1
 a=0       0    6
 a=1       2    2.

For each pod, assign one distinct prefix guard port equal to [p != a], one distinct suffix guard port equal to [q != b], and four distinct guards among the forty fixed zeros. The prefix has exactly six p ports and four 1-p ports, matching the first-index counts. Suffix has exactly two q ports and eight 1-q ports, matching the second-index counts. Hence the assignments consume all sixty relevant main-path ports exactly once. The eight remaining delimiter ports are assigned four each to two fresh dummy positive length-three pods, each with two further distinct guards on a second path restricted to its uniform-one four-bit word. This makes dummy factors always satisfied. All private roots are fresh, actual rows proper, and physical owner supports as in the genuine guarded pod completion. Thus exact actual defective rows after optimal local completion, including arbitrary private cheating in the lower, are eight plus the displayed failure count.

Put fair marginal mass on each p and q branch. Initially independent Markov gives expected failure count (0+6+2+2)/4=5/2, so expected physical cost 21/2. Deterministic conditional expectation at the first branch compares p=0 (future expected failures 3) with p=1 (future expected failures 2). It strictly chooses p=1, after which either q gives exactly two failed pods. Thus the prescribed conditional-expectation reconstruction returns physical cost ten (eight switches plus two pod defects), regardless of tie choice at q.

Contract the shared forced separator arc. Its transportation matrix has fair row and column marginals. All feasible matrices are convex combinations of the diagonal fair coupling and off-diagonal fair coupling. Expected failure count is respectively (0+2)/2=1 and (6+2)/2=4; exact min-cost transport chooses the diagonal. True expected physical cost falls from 21/2 to 9. Now conditional expectation at the first branch compares p=0, which forces q=0 and zero pod failures, to p=1, which forces q=1 and two failures. It strictly chooses p=0, so actual returned defect is eight, the exact restricted-bank optimum. Switch marginals are unchanged. This proves a strict improvement in both true expected cost and the actual deterministic rounded word, not merely an improvement of the fractional lower.

This is a proper ordinary source response layout of 12 pods, 72 source rows, two semantic signal roots and 36 private semantic roots, with actual occurrence completion available as previously proved. Its full physical signed exact-five compilation is analytic here, not rerun as a new raw benchmark. Unrestricted layout can choose uniform-one words satisfying all positive pods, so the scope is only the fixed verified run bank. There is no universal bound or arbitrary solver lower.
