# Phase-polytope identifiability and arbitrary rational saturation domains
Uses the earlier generic local strong-net allocation dual and universal real downset theorem. Same local fixed-cluster/fixed-anchor scope; no unrestricted C1/C3 or H16 theorem.

For an integer run downset D⊂{r≥0:Σr≤m} containing zero and all units, put K=conv D. K is coordinatewise downward closed on the nonnegative real orthant: each box [0,r] is in K (D contains its integer corners), and any point coordinatewise below a convex combination Σλr is a convex combination of points in the individual boxes (scale each coordinate uniformly by the desired ratio). Define
P={s≥0 : r·s≤1 all r∈D},
T={x≥1 : Σ_i r_i/x_i≤1 all r∈D}.
The reciprocal map x_i=1/s_i identifies T with P on its strictly positive coordinates. T is nonempty closed convex and upward closed: each constraint convex in positive x, units ensure x_i≥1. The phase primal/dual is
C_D(w)=inf_{x∈T}w·x = min_{s∈P,s>0}Σ_i w_i/s_i
for w>0, and the dual max_{z∈K}(Σ√(w_i z_i))² extends this continuously to w≥0. Treat nonnormalized weights by homogeneity.

## 1. Complete identifiability of phase polytope
For each x∉T, a strict separating linear functional gives w·x<inf_{y∈T}w·y, with nonzero w necessarily coordinatewise≥0 by upward closure (a negative coefficient would make the infimum −∞). Hence
T=∩_{w≥0}{x:w·x≥C_D(w)}.
For boundary w≥0 the infimum formula agrees with continuous extension: given any feasible x the limit from positive w gives upper bound w·x, while monotonicity as w+ε1↓w gives lower bound by the infimum, so equality. Thus values on strictly positive weights also determine the needed supporting values. Knowing T recovers P as closure of coordinatewise reciprocals, since strict-positive feasible s are dense in P by convex combination with a small positive vector. Knowing P recovers K via the nonnegative bipolar:
K={z≥0:z·s≤1 for every s∈P}.
To see the reverse inclusion, separate z≥0 outside compact convex K; the separating normal can be replaced by its positive part because K downward closed, sup_K h^+=sup_K h, and h^+·z≥h·z. Its positive part is nonzero; all units in K imply positive support, so rescale it to a member of P separating z. Therefore C_D(w) for all weights determines exactly conv D. Conversely the dual shows same conv D implies same phase. This classifies phase-equivalence completely, not every integer trace distinction: e.g. q=2,m=2, D with 0,e1,e2,2e1,2e2 versus D additionally containing e1+e2 have same K and same phase despite a different actual compatibility edge. Both are physically realizable by the universal downset theorem.

## 2. Concavity and smooth first derivative
The infimum of linear forms w·x is concave. For strictly positive w, optimum s unique because Σ w_i/s_i strictly convex on the positive orthant. Existence follows from P⊂[0,1]^q, feasible small positive s, and divergence when any coordinate tends to zero. Locally in w>0, optimal s remains uniformly away from zero (weights bounded below, fixed feasible objective upper bound); compactness and uniqueness yield continuity s(w), hence x(w). The two inequalities
C(w+h)≤C(w)+h·x(w);
C(w+h)≥C(w)+h·x(w+h)
then imply C is differentiable with continuous gradient ∇C(w)=x(w). First derivative continuous even at changing active contact types; second derivative need not be. C is a concave positively homogeneous allocation phase function with fully recoverable exact K.

## 3. Full phase weights can be any rational convex polytope
For normalized probability weights w, by Cauchy (Σ√(w_i z_i))²≤Σ z_i≤m. Equality iff Σz_i=m and z=m w. Compactness ensures maximum attained. Hence
{w in simplex:C_D(w)=m}=(1/m) conv{r∈D:Σr=m}.
This remains true on the closed simplex, not only positive weights. For any nonempty rational polytope Q⊂{w≥0:Σw=1}, choose integer m≥2 clearing all vertex denominators, and let D be downward closure of the integral vertices mQ plus all units. Its only top vectors are these chosen vertices; so Q is exactly the full phase weight set. By actual D universality in d=2m−1 (or even dimension2m), every rational polytope in a probability simplex occurs as exact saturation domain of a real local ordinary-ball strong-net phase at some fixed ambient dimension. For fixed d, this gives every convex hull of normalized m-fold integer multisets, including arbitrary finite uniform hypergraph/degree polytopes of that degree. Nothing asserted about arbitrary dimension-free stock phase.
If all r∈D are dominated coordinatewise by some top r', then objective monotonicity allows optimization restricted to Σz=m: every combination can be lifted coordinatewise to top vectors. Thus C_D(w)=m max_{v∈Q}(Σ√(w_i v_i))², the squared Bhattacharyya fidelity to the saturation polytope. This is equivalently the Hellinger closest point formulation. In nonpure D the full K allows a tradeoff between total mass and fidelity: write z=t v, then objective t (Σ√(w_i v_i))², t≤m. The graph Hall deficiency law is the explicit degree-two case.
