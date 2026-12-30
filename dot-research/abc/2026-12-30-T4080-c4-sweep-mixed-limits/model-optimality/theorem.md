# Exact optimality obstruction for three finite angular-sweep word models

## Result and why it matters

This is a **negative model-specific result**, not a bound for all actual C4 congruent ellipse pair graphs. The preceding geometric packets realized every finite generic row-update word, and every finite mixed word that allows single-row and full simultaneous updates with a proper (not all-reverse) diagonal mask, by actual strict circle ellipse pair traces. Those models were used to find explicit low-independence periodic words and lower strong-net constants.

Here we exhaust the relevant finite active-state dynamics, with exact integer potentials, and show those existing periodic word ratios are already optimal in the following models:

| Explicit finite word model | Minimum asymptotic independent-set fraction |
|---|---:|
| five consecutive rows forming a path; generic single-row updates only | 5/18 |
| full 5-cycle of rotation rows; single-row + all proper simultaneous diagonal masks | 3/11 |
| full 6-cycle of rotation rows; single-row + all proper simultaneous diagonal masks | 10/37 |

In particular, merely searching more complicated finite words in these same models cannot make the strong-net lower reach 3/4. To improve the geometric lower beyond the corresponding 13/18, 8/11, 27/37, a genuinely different configuration is needed, such as a multi-scale stagger where a wide transition overlaps several tiny events, or another mechanism not covered by the word realization. These are exact limitations of the specified combinatorial construction families; they **do not** imply any obstruction for general unit-circle ellipse pair graphs.

## 1. Active-state dynamics and exact subset dominance

For one of the three fixed row graphs (path or cycle), an active state is an independent row subset S, meaning exactly its currently active vertices are selected. Write D(S) for the greatest independent-set cardinality among all vertices so far with that active choice. The previously proved single-row recurrence is

      when r in S:  D_new(S)=D_old(S minus r)+1;
      when r not in S: D_new(S)=max(D_old(S),D_old(S union r) if valid).

For a full-cycle mixed layer with one diagonal chosen per neighbor strip, the new active set S must be compatible with old active set A:
* A and S disjoint (old-new same-row edges);
* reverse strip j prohibits old j with new j+1;
* default strip j prohibits new j with old j+1.

Then D_new(S)=|S|+max_compatible A D_old(A). The row-cycle restriction on S is inherent. Path5 here uses only single-row events. A single-row event adds w=1 vertex; a full simultaneous event in a q-cycle adds w=q.

These transitions commute with additive shifts of the entire active-value vector. There is also an exact dominance rule: if T is a proper subset of S and D(T)>=D(S), state S can be removed for the objective of **final maximum cardinality**. To verify, the active set T contains fewer selected constraints than S and at least as good a count. For a single-row event, using the same new-label choice is feasible from T whenever it is feasible from S, and it produces a new active subset T' contained in S' with no smaller value gain. (Old vertices outside the active bag have no future edges.) For a full simultaneous event, any new state compatible with S is also compatible with T, with identical new-label gain. Thus domination persists under every update, in the sense that every continuation starting from the dominated state can be matched in value by one starting from the dominating subset. Repeating this across all states proves that after removing all dominated states, the maximum reachable D at any future time is unchanged.

Equivalently maintain the invariant: for every actual active state S there is a stored subset T contained in S with stored cardinality at least D(S), and every stored state value itself is the value of a genuine independent set of the partial graph. This ensures the stored maximum is exactly the actual maximum. The update transitions preserve the invariant as just described, and Pareto removal does too by repeatedly replacing a removed state by a smaller dominating one. The empty state is never dominated by a proper subset.

Normalize all stored values by subtracting their current maximum M; use -infinity for removed states. The state space is finite: deleting all active selected vertices from a true independent set with active state S gives value >=D(S)-|S| at empty state. In particular D(empty)>=M-q since |S|<=q. Any nonempty state with value <=D(empty) is dominated by empty state and is removed. Hence every normalized retained integer is in [-q,0]; the rest is -infinity. The index list of independent row subsets is fixed. Each event therefore induces a deterministic transition on these finite normalized vectors, recording its genuine increase g in maximum cardinality (0<=g<=w).

The implementation checks every reached normalized vector is in this finite domain. It uses a large negative sentinel for -infinity and sets all sentinel-near values to sentinel after normalization. Since q<=6 here, sentinel arithmetic cannot interfere with genuine retained values in [-q,0]. Proper subsets always have smaller integer masks; pruning in ascending mask order and checking all proper subsets leaves a true dominating subset even when an immediate subset has itself already been removed. No approximate state pruning occurs.

## 2. Exact rate certificate by integer potential

Construct the reachable directed state graph from the normalized initial D(S)=|S|. Enumerate all legal events from every reached state until no new state exists; for the full-cycle mixed models, all q single-row events and all 2^q-1 masks excluding all-reverse are included. For path5 only its five single-row events are included.

For a candidate independence-rate fraction a/b, weight each directed transition of max-increase g and newly added vertices w by the integer c=b g-a w. If an integer potential P exists with

      P(v) <= P(u)+c(u,v) for every directed transition u->v,

then sum along every word of length L (with whatever event sizes) gives

      b sum g - a sum w >= P(final)-P(start)
                         >= min P-max P.

Therefore every graph generated by the given word model has maximum independent set at least (a/b) times its vertex count minus an absolute constant for that model, since the initial q vertices and initial maximum give a fixed offset. This certificate excludes any better asymptotic strong-net lower from the specified word model. The proof does not depend on whether the event word is periodic or how it is selected. It is a finite invariant on the explicit construction, not a graph-general complexity assertion.

Our replay enumerates all reachable normalized states, constructs potentials by deterministic integer queue relaxation initialized to zero, then independently verifies **every single transition inequality**. Once inequalities have been verified the search method for obtaining the potential is irrelevant to the proof; no unverified minimum-cycle claim is needed. Its exact checked results:

| Model | Candidate a/b | States | Directed transitions | Potential min..max |
|---|---:|---:|---:|---:|
| mixed 5-cycle | 3/11 | 244 | 8,784 | -16..0 |
| mixed 6-cycle | 10/37 | 4,745 | 327,405 | -77..0 |
| generic 5-path | 5/18 | 505 | 2,525 | -39..0 |

The code recomputes each finite graph; it does not trust a previously saved count or potential. It checks the listed state/transition counts, the normalized domains, each genuine increase bound, every final potential inequality, and the potential extrema. Thus the numbers are machine-checkable finite certificates.

## 3. Matching periodic words, already geometrically realizable

The other direction comes from the independently checked unpruned periodic-state recurrences, also repeated in this replay.

* Mixed 5-cycle: its allowed single-row word W5=[1,0,1,3,2,2,4,0,1,0,2] has independence increase 3 per 11 new labels after its finite prefix.
* Mixed 6-cycle: the earlier explicit word [(r,1),(r,2),(r,3),(l,0),(r,5),(r,0),(r,5),(l,11),(l,0),(l,18),(l,0),(r,0)] has increase 10 per 37 labels. Each simultaneous mask is legal.
* Generic 5-path: WP=[1,0,2,1,3,4,3,2,1,3,2,1,0,1,2,1,3,2] has increase 5 per 18 labels.

For these matching words the replay uses all active-state DP values, explicitly **without dominance pruning**, until an exact normalized vector repeats, then checks the periodic gain/event ratio. Adding a common constant to all active values commutes with future transitions, so repeat proves the indefinite ratio exactly. There is no asymptotic extrapolation from a finite sample.

The previous geometric realization proofs apply to all finite repetitions of the matching words (generic or mixed respectively), and their actual strict ellipse controls remain independent companion packets. Thus these bounds characterize the best asymptotic independent-set ratio among the three finite-word families, not just arbitrary abstract states unreachable by an actual constructed word.

## 4. Limitation and next genuine geometry

The full circle exact-pair graph need not be generated by either a generic sequential sweep or a sequence of entire simultaneous proper-mask layers. In particular, root-order monotonicity only forces each adjacent strip relation to be noninverted, not a single coherent global event order. A wide pair-root transition can induce an O(gap²) disparity in its effective boundary times as seen from its preceding/succeeding strips. Many tiny boundaries on another row can lie in that disparity. Such multi-scale or cyclic partial-order components with more than one event per row are **not** represented by the finite family certified here, and could possibly improve the true geometry. This is precisely why the negative result is a useful research boundary: it rules out spending another long search improving only the simpler mixed-event words, without pretending that the broader C4 problem is settled.
