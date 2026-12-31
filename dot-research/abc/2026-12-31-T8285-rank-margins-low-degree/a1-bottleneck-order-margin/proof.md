# A1: exact bottleneck order-cone decision margin and noise-disagreement small-margin law

## Scope and main results

Consider a fixed finite graph or deterministic terminating comparison-controlled search algorithm on n scalar scores. Its output F may be a complete semantic trajectory, terminal label, returned result class, or other finite output. On a strict total score order it depends only on the permutation of candidate IDs. An arbitrary fixed baseline tie rule is allowed. Quantization errors here are additive to the scalar scores; when noise has a density, post-perturbation ties have probability zero. This is not a model of arbitrary nonlinear measurements or of the actual physical distribution of quantizer errors.

For any score vector s (including ties), define the strict-output-change margin

    g_F(s)=inf{ ||e||_∞ : s+e has a strict score order
                            and F(s+e)≠F(s) },

with infinity if no strict-order output differs. This definition deliberately excludes changes that can occur only at an exact perturbed tie; such sets have no mass under continuous full-dimensional noise. It includes the actual baseline tie output if s is tied.

The following hold:

1. g_F has an exact combinatorial bottleneck formula over alternative strict total orders; interval-order consistency characterizes every achievable strict order under a box of score intervals. This incorporates all shared score constraints across an adaptive route, rather than treating comparison flips as independent.
2. For independent query distribution and full-dimensional score noise of scale ε, with density bounded below on a fixed inner coordinate cube and bounded support, the probability of output disagreement is sandwiched between constant multiples of two small-margin sublevel probabilities. The constants depend on the finite score dimension but not query geometry, actual query or score gaps. This requires no smooth query manifold or transverse score interfaces, and handles tangencies, atoms and delayed coalescence through the exact output margin.
3. For strict true scores and ordinary greedy navigation, the path-change margin is exactly half the smallest local winner-versus-other-action score gap along the actual exact path. The terminal-change margin can exceed this arbitrarily; it depends on whether alternative paths end in the same result.

This gives a robust mathematical reduction from arbitrary adaptive comparison executions to a small-margin distribution. It complements the first-order interface theorem: when regular faces apply, the latter gives exact coefficients; at degeneracies this margin law still works under its full-dimensional noise hypothesis.

## 1. Exact L-infinity bottleneck to a strict target order

For a strict permutation π=(π_1,...,π_n) in decreasing score order, define

    I_π(s)=1/2 max_{a<b} (s_{π_b}−s_{π_a})_+.

Any perturbed scores y satisfying y_{π_a}>y_{π_b} for a<b and |y_i−s_i|≤t must satisfy s_{π_b}−s_{π_a}<2t whenever that difference is positive. Thus the infimum t is at least I_π(s).

Conversely set t0=I_π(s) and construct a weak target order explicitly:

    y_{π_a} = max_{b≥a}(s_{π_b}−t0).

These suffix maxima are nonincreasing in a. Each one is at least s_{π_a}−t0 and at most s_{π_a}+t0 by the definition of I_π. Hence ||y−s||∞≤t0. Arbitrarily small strictly decreasing rank offsets make this order strict, with arbitrarily small additional perturbation. This proves the exact infimum I_π (it may not itself admit a strict order).

Consequently

    g_F(s)= min_{π : F_π≠F(s)} I_π(s),

where F_π denotes the algorithm's output on strict order π. There are finitely many orders; if none changes output take infinity.

A useful related form for an arbitrary independent interval box [l_i,u_i]: a strict permutation π is achievable iff

    u_{π_a} > l_{π_b} for every a<b,

and every individual interval is nonempty. Necessity is immediate. For sufficiency pick δ>0 small enough that u_{π_a}−l_{π_b}≥(b−a)δ for every earlier/later pair; then choose y_{π_a}=max_{b≥a}[l_{π_b}+(b−a)δ]. These values lie in their individual intervals and have adjacent gaps at least δ. Therefore feasible strict orders are precisely the linear extensions of the forced interval relations (including equality endpoint boundaries that prohibit a strict inversion). In the uniform-radius t model all strict orders with I_π<t are feasible; boundary equality cases may require a weak/tie-specific witness and are treated by infimum.

This is an exact combinatorial characterization, not a claim that enumerating all output-changing total orders is computationally efficient. It emphasizes that feasibility of a collection of comparisons is constrained by their shared scores; simply choosing unrelated flips can give a spurious terminal change.

## 2. Noise-error probability from the margin distribution

Let Z be independent of the query and supported in [-1,1]^n, with an absolutely continuous distribution whose density is at least d0>0 everywhere on [-1/2,1/2]^n. Its coordinates need not be independent; the lower joint-density condition is what matters. Perturb by e=εZ, ε>0. Let μ be *any* probability law over true queries, including discrete, degenerate, curved or singular supports, and let s(q) be their score values. Then

    c_n μ{ q : g_F(s(q))≤ε/4 }
       ≤ Pr[F(s(q)+εZ)≠F(s(q))]
       ≤ μ{ q : g_F(s(q))≤ε },

    c_n = d0 (1/(16n))^n.

The upper bound follows directly from the margin because ||εZ||∞≤ε, and the noisy scores have a strict order almost surely. Conditional on q the finite tie hyperplanes have Lebesgue measure zero under a density.

For the lower bound take any s with g_F(s)≤ε/4 and a minimizing different-output order π. Its explicit weak order y0 from section 1 has ||y0−s||∞≤ε/4. Let δ=ε/(8n) and set y'_{π_a}=y0_{π_a}+(n−a)δ. Then ||y'−s||∞≤3ε/8 and every consecutive gap in the target order is at least δ. Every vector within coordinatewise distance δ/4=ε/(32n) of y' still has that same strict order and hence the different output. Moreover its perturbation relative to s lies in the inner box [-ε/2,ε/2]^n because 3/8+1/(32n)<1/2. In normalized noise coordinates Z this sub-box has volume (1/(16n))^n, and the joint density lower bound gives the stated probability. Integrate over μ.

For an unbounded noise law, the upper bound instead is

    E_Z μ{q : g_F(s(q))≤ε ||Z||∞},

and the same lower bound holds if the law has the displayed positive density on the inner cube. These are exact probabilistic inequalities. They do not assume a smooth margin distribution, no hidden ties, independent comparison flips, or a particular query manifold.

For example if a margin sublevel law has two-sided power/log growth

    μ{g_F≤t} = Θ(t^α (log(1/t))^β) as t↓0

(with the expression interpreted only when it describes an actual bounded probability law), then the bounded-noise error probability has the **same Θ exponent and log power**, because multiplying t by the fixed constant 1/4 leaves that order unchanged. This is a consequence of a known sublevel law, not a new theorem asserting such a law for every query distribution. It makes clear why degeneracies can change noise exponents and why covariance/density constants can affect leading values without necessarily changing the geometric exponent. A full-dimensional independent-box noise family is a particular score-space model; highly correlated or low-rank score errors may violate the inner density condition and have different susceptibility.

## 3. Exact trajectory stability radius for ordinary strict greedy

Assume true scores are all distinct. Fix a directed graph and start. At each state s include self as a candidate action (if it wins, stop); otherwise move to its highest-score outgoing neighbor. The actual exact route visits some states, ending at its sink. Let a(s) be the exact winning action candidate of each visited state. Define

    M_path(s) = 1/2 min over those visited states
                           min_{b≠a(s) among candidates at that state}
                               [ score(a(s))−score(b) ],

where an empty minimum is infinity. For the ordinary vertex/action trajectory (not necessarily internal heap implementation operations),

    g_path(s) = M_path(s).

If a perturbation has norm strictly smaller than M_path, every exact path-local winning action remains strictly best at its original state, so induction preserves the whole route. Conversely take a pair attaining the minimum, perturb the exact winner and its competitor oppositely by any value slightly above half their gap. Make an arbitrarily tiny extra perturbation to obtain a strict global order while preserving that strict reversal. Either the changed algorithm already differs at an earlier state (the path has changed), or it reaches the selected original state and can no longer choose its former winning action. So the infimal error to change the route is precisely M_path. This is the actual graph/action semantics, not an assumption that future comparison sets remain fixed after divergence.

The terminal margin g_terminal is at least g_path because terminal output is a function of the trajectory; it can be much larger. A natural true normalized score example has four labels s0,a,b,r of scores respectively −1/2, 0, t>0 small, and 4/5 at a fixed unit query. Such scores have actual distinct unit-vector realizations via separate orthogonal residual axes. Install outgoing arcs from s0 to a,b, and from a,b to r, with no other outgoing edges. The exact path from s0 visits b and then r. Its first-divergence margin is t/2 because the a-vs-b choice has that gap. But every perturbation of norm <1/4 preserves that s0 moves to some a/b and that either moves onward to r (take t<1/10); its terminal remains r. Thus g_terminal/g_path→∞ as t→0. Path instability need not imply terminal instability even under arbitrarily small score noise, consistent with the earlier basin/reunion invariant.

## 4. Geometric small-margin spectrum as a research interface

When score functions are affine in query coordinates, g_F is given piecewise by finitely many max/min of linear score differences on each exact order cell. Its small values mark actual output-changing order cones; benign trajectory changes can have no bearing on the terminal margin. On a curved or singular query support this piecewise affine score-space margin is composed with the true query map, not implicitly replaced by a Euclidean distance to the original score-equality hyperplanes. For example distinct normal perturbations can change a grazing score equality at a scale sqrt(ε) rather than ε, as the preceding interface theorem illustrated.

The margin sandwich suggests a concrete next mathematical research interface: characterize sublevel volume exponents of these output-changing order-cone bottlenecks on actual semialgebraic or analytic query/manifold supports. General singular-geometry volume results may be relevant, but we do not claim a universal exponent formula or confuse such a future geometric conjecture with the elementary decision-margin theorem proved here. The present exact reduction already separates terminal margin, first divergence margin, and arbitrary comparison noise.

## 5. Controls and exact engineering scope

The verifier uses actual Pythagorean unit-score stocks and true normalized queries, exhaustively enumerates strict orders of tiny fixed graphs, checks the bottleneck radius and constructive weak/strict score perturbations, independently tests interval-order strict feasibility on heterogeneous finite boxes, and checks the path-radius formula against the full order enumeration. It also verifies the four-vertex terminal-margin buffer by exact scores and the inner noise sub-box's strict-order gap construction. This is robust score-space theory, not a measured model of physical pages or actual quantizer noise. A full-dimensional score-noise density should not be inferred from a shared low-bit vector quantization process merely because its individual marginal errors look continuous.

Native replay: 260 actual normalized unit-score graph stocks (239 strict), 63,366 complete strict order enumerations with exact weak and strict perturbation witnesses, 240 independent strict greedy path-radius formula comparisons, 247 explicit inner noise cubes, 300 heterogeneous interval banks with 56,784 order checks (4,120 feasible, 52,664 incompatible), 240,528 assertions. The true four-label buffer scores [-50,0,1,80]/100 have exact path margin 1/200 and terminal margin 51/200 (factor 51); analytical parameter family gives unbounded factor. No full noise-density distribution is sampled or assumed for an actual quantizer.
