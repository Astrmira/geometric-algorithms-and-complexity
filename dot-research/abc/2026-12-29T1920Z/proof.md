# Exact trace mutations at a generic finite sphere event or affine infinity event

**Scope and result.** Ordinary exact Euclidean ball traces, no weights or artificial spherical models. Let a finite labeled stock in dimension d≥2 vary continuously through a single generic degeneracy, with strict affine/sphere GP on either side. The two generic event types below each exchange exactly one trace for one other trace, rather than changing many traces. In dimension three this identifies precisely the finite and infinite events that can affect pair/triple catalogues. We give an actual isolated-event proof and independent complete exact-catalogue controls, including four events with nonzero safe-five changes on the existing 16-label h6 residual line. This does not resolve H(16,3). The argument uses the prior/concurrent physical affine-circuit certificate for exact traces (see abc-c5-sharp-triple-unlockers-proof.md §1, §4); the mutation localization is a further consequence, not a claim that circuit certificates themselves are new.

## 1. Parameter and circuit facts

For label i use the affine power function in the d+1 ball parameters u=(c,s):
\[
 f_i(u,t)=\|p_i(t)\|^2-2c\cdot p_i(t)-s.
\]
An exact trace is exactly a strict negative/positive sign pattern of these functions (nonempty selected side supplies a positive squared radius \(s+\|c\|^2\)). For a generic stock, any infeasible sign pattern has a directed affine circuit on d+2 labels as an obstruction: its physical affine coefficients λ_i are all nonzero, sum to zero, and satisfy Σλ_i p_i=0. Write Δ=Σλ_i||p_i||². The side with larger weighted second moment is the forbidden selected side, and the other circuit side must be excluded for that obstruction to apply. In strict GP Δ is nonzero. This follows from the extreme support lemma (d+2 total support, since at most d+2 equality columns and no smaller physical affine dependence). In particular, if the list of directed obstructing circuits relevant to a sign pattern is unchanged, its feasibility is unchanged.

## 2. Isolated (d+2)-site cospherical event

Assume at t=0 exactly the labels in C, |C|=d+2, are cospherical, with all d+1 physical sites independent. No other circuit or affine orientation changes locally. The unique sphere parameter at zero is u*. No site outside C lies on that sphere (the isolated event assumption). Let I consist of the strictly interior labels outside C. The physical affine circuit of C has a locally continuous nonzero coefficient vector λ(t) whose signs do not change. Its norm sum Δ(t) changes sign transversely at zero. Put A,B for the two circuit sign sides (the naming need not distinguish which is forbidden before).

**Mutation theorem.** The one-sided exact trace catalogues differ in precisely the two masks I∪A and I∪B: one is gained, the other lost. All other exact traces remain unchanged. Which is gained is the side with smaller weighted second moment after crossing.

Only the directed circuit on C changes, so a trace that can possibly change must restrict on C to one of the two opposing sign sides. At any feasible witness for that pattern, its sign on C must be the one that is not forbidden. Equivalently all λ_i(t) f_i(u,t) have the same sign as Δ(t), since
\[
 \sum_{i∈C}\lambda_i(t) f_i(u,t)=Δ(t).
\]
Consequently |f_i|≤|Δ(t)|/|λ_i(t)| uniformly for every such witness: all d+2 powers tend to zero as t tends to the event from its feasible side. Choose any d+1 contacts. Their ball-parameter coefficient matrix is nonsingular at t=0 and remains so nearby. Its inverse is continuous. Thus every parameter witnessing that feasible circuit sign pattern tends uniformly to the unique u*, forcing the signs on all other labels to be exactly those of the strict interior set I. In particular no extension by another outside pattern can be feasible nearby.

Conversely the affine map u↦(f_i(u,t))_{i∈C} has full rank d+1 onto the hyperplane Σλ_i f_i=Δ(t). Prescribe
\[
 f_i=\frac{Δ(t)}{(d+2)\lambda_i(t)}.
\]
This is a point in that affine hyperplane, with the desired opposed circuit signs. Its unique inverse parameter tends to u*, so the outside signs are precisely I for sufficiently small nonzero t. This gives I plus the currently feasible side. The other opposed side is strictly forbidden by the circuit. Both directions follow, and other traces have unchanged certificates.

At a genuine cospherical event both sign sides have at least two sites: a singleton convex mean of distinct points on a sphere cannot be on that sphere by strict convexity of squared distance from its center. In d=3 every event split is therefore 2+3. Write |A|=2, |B|=3:
* I=empty: exactly the pair A and triple B exchange. The empty-sphere Delaunay 2→3 flip (new exact edge A, lost facet B) loses precisely one true triple, while its inverse 3→2 gains precisely one true triple. No other triple changes, even though several Delaunay faces change their status.
* |I|=1: exactly the triple I∪A and the four-trace I∪B exchange. True pair graph unchanged.
* |I|≥2: no pair or triple changes.

For the empty-sphere 2→3 direction safe-five count can only increase; for its inverse it can only decrease. More precisely, when triple B is lost, newly safe five-sets must be B plus two labels outside C. They cannot use a label of A, because every contact triple of C other than B is strictly true on both sides: at the event a nonopposed sign pattern on C can be realized with sufficiently small powers satisfying Σλ_i f_i=0 (both signs occur among λ_i f_i), keeping the exterior sphere gaps. Similarly with one interior label z, any safe-five change caused by the triple {z}∪A uses its two additional labels outside C∪{z}; adding any one B label would already contain a true triple {z,a,b} with a∈A,b∈B. These are maximum possible change counts C(n−5,2) and C(n−6,2), not claims of tightness.

## 3. Isolated (d+1)-site affine coplanarity (event at infinity)

Assume at t=0 exactly C of size d+1 becomes affinely dependent of rank d−1, with every proper d-subset independent, and the affine determinant crosses zero simply. No other label lies in their affine (d−1)-hyperplane Π at the event. Their unique signed physical affine relation λ on C has nonzero coefficients and Δ=Σλ_i||p_i||²≠0 (the coplanar contacts are not cospherical within Π). No other affine or sphere degeneracy occurs locally. Write S for the larger weighted second-moment side of that dependence, and B=C\S. Let O_+,O_- be the two sets of outside labels in the strict open halfspaces of Π at the event.

**Mutation theorem.** The only exchange is S∪O_+ ↔ S∪O_−, with the direction determined by the crossing. When outside labels exist, these are distinct. If no outside labels exist, the two masks coincide and no exchange is needed. All exact trace decisions remain unchanged outside these masks.

First, among the (d+2)-site directed circuits, only those C∪{j} for outside labels j change direction. The coefficient of j is (up to sign) the affine determinant of C, so crosses zero simply. On the C coordinates the limiting coefficients are a nonzero scalar multiple of λ, and their norm-sum is the same scalar times Δ≠0. Therefore for each such circuit its forbidden selected side on C remains exactly S, while the side occupied by j switches. All other five-circuit directions (d+2 general) remain unchanged by hypotheses.

A trace whose feasibility changes must restrict to S on C. For every j, the corresponding C+j obstruction on one side of the event is either selected-side S with blocker B+j, or selected-side S+j with blocker B. Avoiding it mandates respectively that j be included or excluded by the trace. Thus there is at most one feasible outside subset for C-pattern S on each side of the event, and these two outside subsets are complementary.

To prove feasibility and identify these subsets geometrically, prescribe finite powers η_i strictly negative on S and positive on B at C, and solve f_i(u(t),t)=η_i for u(t) on each nonzero side. The C ball-parameter coefficient matrix is invertible there, with determinant vanishing simply at zero. At zero the prescribed values violate the affine relation: λ·η has strict sign opposite to Δ, whereas every finite parameter at the event would give λ·f=Δ. The matrix inverse thus yields a nonzero first-order pole u(t)=v/t+O(1) (or v/t+o(1/t) for sufficiently smooth transverse motion), with v in the one-dimensional kernel of the coefficient matrix at zero. Equivalently v is a nonzero affine form vanishing exactly on Π. Every j outside Π therefore has f_j of nonzero leading sign proportional to this affine form times 1/t. Its strict sign for sufficiently small t is given by which halfspace contains j, and reverses upon crossing. The prescribed C-pattern is feasible on each side, with precisely I=O_+ or O_- as its outside selected subset. These are the two patterns previously identified by the circuit obstructions, proving the exchange.

For d=3 the four coplanar sites give either a convex quadrilateral split 2+2 (S is one diagonal pair) or triangle-and-interior-point split 3+1 (S necessarily the three triangle vertices by strict convexity). Hence |S|=2 or 3. Pair/triple decisions change only when either |O_+| or |O_-| is at most one for |S|=2, or one side is empty for |S|=3. Otherwise the exchanged traces both have size ≥4, despite their affine-order change. On sixteen labels at most one true triple changes at every generic event of either type, so every low-order event is an exact monotone update of the safe-five count.

## 4. Why useful for the ongoing C5 line

A generic rational one-point straight motion has affine orientation event polynomials of degree at most one (four contacts in 3D), and sphere lifted-determinant event polynomials of degree at most two (five contacts with one moving row). Provided each event is isolated and transverse, the above proof eliminates the need to rebuild any true triple catalogue at most such events: only empty/one-interior spheres or sufficiently sparse-sided affine events matter. At the remaining events update a single trace of size two or three (and its matching removed/gained trace). This is distinct from claiming a new complete global search algorithm or rejecting simultaneous/degenerate events without separate analysis. It sharpens the event interpretation, not the previously established full-space and joint-line exclusions. It is only a local structure and exact update rule, not a solution to H16.

## 5. Exact examples and replays

Small controls: four five-site cosphere crossings with 0,1,2,3 strict interior labels and additional outside labels. At the event the sphere is centered zero with integer radius 10000; move one pole's z coordinate by ±1. Five four-site flat crossings use the convex quadrilateral or interior-point planar combinatorics, with one movable z coordinate. Their outside halfspace populations include empty-side, singleton-side and both-sides nontrivial. For every control, exact polynomial interval dominance |c|>|a|+|b| excludes every non-target quadratic root on [-1,1]; corresponding linear bound excludes other affine roots. The target polynomial has the single strict root zero. Exact integer power-sign contact catalogues compare **all** exact trace masks on both sides; independent circuit classifications check all those masks again. Exactly the predicted two traces swap in each of the nine controls and all other masks are identical.

Four larger actual controls: move label 0 of the existing 16-site h6 joint-109 stock along a common integer direction (1564042199, −2769494860, −3542468317), parameter t. Locate and freeze four tiny rational isolating brackets. Independently reconstruct all relevant polynomials (455 affine orientation, 1365 sphere for each bracket). For scaled integer parameter k=10^8 t, a quadratic F(k)=a k²+b10^8 k+c10^16 cannot change sign over [l,l+h] if |F(l)|>|F'(l)|h+|a|h²; at the target we require opposite endpoint signs and |F'(l)|>2|a|h, giving exactly one transverse root. Thus each is rigorously isolated with no other event. Four stationary contacts determine the exact event sphere independent of the moving fifth; verify its powers to determine I exactly. At the rational endpoints compute all trace masks via exact lifted-power contact subsets (2,517 traces on each side), and independently test all trace masks through size four by affine circuits. Each event swaps precisely the two predicted masks, with the following actual C5 objective changes:

| interior count | true pairs before→after | true triple change | safe fives before→after |
|---:|---:|---|---:|
| 0 | 76→75 | add mask 81 | 113→109 |
| 0 | 77→76 | add mask 262 | 119→113 |
| 1 | 75→75 | lose mask 32792 | 109→113 |
| 1 | 75→75 | lose mask 1029 | 113→121 |

These are four actual single-event improvements/worsenings on a known geometry, not a new best stock or full unrestricted witness. The exact changed safe-five masks are retained; all contain precisely the one changed triple as required. The common direction was found by a discovery search, but the replay does not depend on any floating-point event localization, only the recorded rational brackets and exact polynomial bounds.

Replay: node small-audit.js small-input.json; node h16-audit.js h16-input.json. The former verifies nine controls and their exact event isolation. The latter verifies four sixteen-label isolated events, complete trace differences, independent low-order circuit checks, and exact safe-five changes.
