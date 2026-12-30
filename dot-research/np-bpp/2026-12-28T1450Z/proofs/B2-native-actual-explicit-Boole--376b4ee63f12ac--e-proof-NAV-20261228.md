# Tractability of explicit Boolean factors with genuinely mixed VARIABLE-specific operations

NAV, 2026-12-28. This strengthens the preceding component-specific polymorphism results: a directly verified local relation may be genuinely irreducible and admit NO single common Boolean operation, yet be closed under a specified coordinatewise mixture of operations, one fixed tag per global variable. We prove a self-contained polynomial feasibility algorithm for the four symmetric idempotent ternary Boolean operations by two derived terms. No appeal to an unspecified multi-sorted CSP dichotomy algorithm, no arbitrary unknown tag synthesis. C4/B4 earlier Horn, q-Horn, Mal'tsev and mixed-gauge work adjacent; this is the exact derived-term guard/product argument on explicit local tables.

## 1. Mixed operation closure within coupled local tables

Consider a network of explicitly listed Boolean factor relations S_f, on actual distinct shared label IDs. Fix ONE operation tag p_v per global variable v from the following four ternary Boolean operations:

* ternary meet p(x,y,z)=x AND y AND z;
* ternary join p(x,y,z)=x OR y OR z;
* majority;
* ternary minority p(x,y,z)=x xor y xor z.

Each is symmetric and idempotent. A table S_f is required to be closed under the coordinatewise MIXED operation with these variable-specific tags: for any three admitted tuples, the tuple whose v-th bit is p_v of their three bits is also admitted. We do not require tags equal across variables of the same genuinely interacting factor. This is a different structural property from the preceding factor/component-specific common operation comparators.

This hypothesis can be verified exactly in polynomial time on the explicit tables when tags are supplied: enumerate all triple inputs per table and check the mixed output by actual tuple lookup. Empty tables imply immediate infeasibility; assume nonempty from here. Shared variable tags must be literally the same in every incident factor. Domains may have unary restrictions represented by explicit tables; no unmodeled external condition is assumed.

We give a direct exact polytime feasibility solver under this mixed closure, even for arbitrary explicitly listed arities. It uses two compositions of the SAME family of coordinatewise tagged operations, so preservation of every S_f follows from its closure under that operation.

## 2. Derived binary term: oriented guard meet and projection of the other coordinates

Call variables tagged ternary meet or join GUARDS. Orient each meet guard's order as 0<1, and each join guard's order as 1<0 (equivalently complement its bit for this order). All other variables (majority or xor tags) are non-guards.

Define the binary term coordinatewise from its operation tag p:

t(x,y)=p(x,x,p(x,y,y)).

Its value at a meet coordinate is x AND y, since the inner term is x AND y and the outer term multiplies by x twice. At a join coordinate it is x OR y, equivalently meet in the reversed guard order. At a majority coordinate the inner term p(x,y,y)=y and outer p(x,x,y)=x. At a minority/xor coordinate the inner term x xor y xor y=x and outer x xor x xor x=x. Thus t acts as the ORIENTED COORDINATEWISE MEET on the guards and the FIRST PROJECTION x on ALL non-guards simultaneously.

Because t is a term composition of the hypothesized mixed operation, every original factor relation is closed under this mixed derived binary term. In particular the projection of any factor table onto its actual guard coordinates is closed under the oriented meet: extend any two such guard tuples to original full tuples, apply the mixed t, and project back. This uses finite exact table projection; no hidden constraints omitted in the definition.

Construct the global guard-only constraint network by projecting every original table onto its guard variables. Empty guard projection scope is the trivial relation if the original table nonempty. Every projected table is a meet-closed Boolean relation in the common oriented orders (each variable's orientation fixed globally).

Run ordinary generalized arc consistency (GAC) on these explicit GUARD projection tables with shared actual variable IDs. Start with their domains and remove a coordinate value whenever some incident projected relation has no supporting tuple consistent with all currently remaining domains. This terminates in polynomial work (at most two deletions per Boolean variable; explicit support scans). If any guard domain empty there cannot be any full target solution, since a true full solution projects to a solution of these guard constraints and GAC never deletes a value of a satisfying assignment.

At a nonempty fixed point choose every guard variable's LEAST remaining value in its oriented order, forming g_min. This is an actual global solution of all guard projections: for each projected factor and each of its guard coordinates choose a supporting tuple realizing that coordinate's minimum domain value, with all coordinates in their respective current domains. Take their coordinatewise oriented meet, within the closed relation, obtaining exactly the tuple of all the coordinate minima. Coordinates cannot go below their domain minima and for each coordinate a chosen support attains it. Hence that global minima tuple belongs to every projected relation. The same argument covers arity one and empty projections as appropriate.

Moreover g_min is componentwise ≤ in the oriented order every guard projection of any TRUE full satisfying assignment, since GAC preserves all such variables' actual target values in their local domains and g_min chooses the minimum. Thus g_min is the least global feasible guard projection assignment under this order, obtained mechanically, not a supplied target guard phase.

## 3. Fixing the least guards preserves existence of a true full solution

Suppose an original full satisfying assignment x^* exists. Its guard part g^* is ≥g_min in the oriented product order. For EACH factor f choose any actual original tuple y^f of S_f whose guard projection equals g_min restricted to this factor; it exists by the verified projected GAC minimum above. Apply the mixed derived binary term t to the local target tuple x^*|_{scope(f)} as FIRST argument and y^f as second.

By closure the resulting full local tuple is in S_f. On its guard coordinates the oriented meet of g^* and g_min is exactly g_min. On its non-guard coordinates t is the first projection and therefore retains the ORIGINAL target values x^*. This holds independently for every factor with their actual shared variable IDs, so the SAME global assignment (g_min, original non-guard values of x^*) satisfies every original relation.

Thus the original network is feasible IF AND ONLY IF it has a solution with guards equal to the mechanically found g_min. One direction proved by this target-preserving derived-term transformation, the reverse immediate by checking a solution after fixing the guards. This is a global feasibility result, not merely existence of local minimum tuples or an unjustified independent choice of private target values. In particular fixing least guards cannot destroy an exact target even when they control many interacting affine and majority variables, under the stated mixed closure.

We do not claim g_min minimizes an arbitrary weighted objective; the theorem is exact feasibility. For the native legal near task the physical trim bound suffices after obtaining a satisfying retained word.

## 4. Remaining majority/minority interaction is an EXACT Cartesian product

Condition all guards to g_min. Take any original factor fiber on the remaining variables. Its mixed operation closure remains valid: the original closure applies to tuples with this same fixed guard profile, and idempotence preserves it. Mark its majority-coordinate set M and its ternary-minority/xor set X. There are no other unconditioned tags.

Use the second derived binary term

s(x,y)=p(x,x,y)

on these remaining tagged coordinates. Majority gives first projection x, while minority xor gives second projection y (x xor x xor y=y). Thus for any two actual tuples of this SAME fiber their hybrid taking ALL majority coordinates from the first and ALL xor coordinates from the second also lies in the fiber. Therefore the fiber equals its exact Cartesian product

π_M(fiber) × π_X(fiber):

any two projected values have actual witness tuples, whose mixed s assembles them, while the reverse containment immediate. This is a genuine factorization even if the original relation with unfixed guards has no product structure and is non-bijunctive/nonaffine as a whole. With only one tag type no extra split necessary.

Each M projection is majority-closed, each X projection minority-closed, since projection preserves the corresponding coordinatewise operation closure. All global variables of the two types have disjoint actual IDs, so after fixing guards every factor is exactly independent across these two types. Solve the majority-type network by exact unary/pair-projection 2CNF and ordinary 2SAT, and the xor-type network by exact GF(2) affine coset equations and Gaussian elimination. The previous fixed-polymorphism theorem supplied elementary proofs that majority-closed Boolean tables are exactly their pair-projection conjunction (three supporting tuples majority induction), and nonempty ternary-xor closed tables are affine cosets. Standard algorithms therefore decide each exact projected network in polynomial table encoding size. If either infeasible, no original solution with g_min and hence no original solution by Section 3. If both feasible, assemble their assignments with the fixed guard values. Every original table admits the assembled tuple by the exact fiber product, so this is a genuine global original satisfying assignment. Original tuple lookup/private witness backfill can be performed directly.

The entire algorithm is deterministic polynomial in the explicit Boolean table and actual tag input size. No bound on graph width, region rank, or arity beyond explicit encoding is needed for this solving stage. The proof is self-contained apart from ordinary exact GAC, 2SAT and Gaussian primitives. It does not claim arbitrary mixtures of general nonconservative operations are tractable, general unknown tag assignments can be found efficiently, or arbitrary costs optimized. The four specified ternary operations and their derived identities are crucial.

## 5. Fixed mixed-tag strong backdoor acquisition

The previously proved fixed idempotent operation witness theorem also applies when the specified operation is MIXED per coordinate (each tag chosen in advance and shared consistently across tables). All four tags have the same arity three and each is idempotent, so for a given table S enumerate every triple x,y,z of its tuples, compute the coordinatewise mixed-tag output, and if absent record Δ of actual coordinate IDs where those inputs do not all agree. A conditioning set C makes every observed fiber closed under these FIXED MIXED tags iff it hits all such Δ, by the same exact idempotence proof: an unhit bad witness remains in one fiber with its absent output; any failed fiber closure lifts to such an unhit original witness. This requires no constancy of tags on interaction components.

Thus the earlier rank-LP acquisition with these mixed-tag witnesses applies literally. In the verified actual normal-label chart, given a measured comparator rank k pin span and paid whole owner count P_* making every retained observed fiber closed under the specified mixed tags, impose independent-set rank rows Σ_I y_v≤k, and per-witness x_f+Σ_Δ y_v≥1. Integral comparator feasible even if its pin directions virtual, as it hits actual Δ; minimize actual whole-owner cost (or original-row union p_a with x_f≤p_a for overlapping derived supports). If h=max witness length, threshold y≥1/(2h) and take their actual normal span: rank≤2hk. A factor with an unhit witness has all y below threshold on that support, so x_f>1/2. Pay exactly those original factors, cost≤2 LP≤2P_* (new original support union bound likewise). All retained observed fibers now satisfy the FIXED mixed operation closure of this theorem, regardless of their coupled component structure.

Branch on the acquired actual H phases (2^{≤2hk}), rejecting unobserved retained profiles. Use Sections 2–4 to solve each retained Boolean mixed-tag model exactly in polynomial time, preserve actual shared variable IDs, reconstruct full original table tuples and known private witnesses. Every true covered target appears in its actual phase branch. Complete physical material backfill and all-row checking, not assumed global affine extension, give an actual retained satisfying word. The prior cubic trim yields legal D≤2P_total+(N mod3) by deleting overweight actual material bits, P_total the actual original paid support union. In exact YES promises N divisible by 3. With no prior pay and measured P_*<εN/4, D≤4P_*<εN, a genuine conditional gap promise solver. A positive near word outside the promise is not an exact solution; complete branch infeasibility excludes true targets under verified coverage.

For constant witness length h and k=O(logN), known supplied mixed tags give deterministic polynomial measured acquisition and solving; k=O(log²N) quasipolynomial. This differs from both previous whole-factor and local-component tag comparators: the retained model may contain AN ENTIRE irreducible factor and connected graph with different operation tags on its interacting variables. No rank region decomposition or shared tag requirement is needed when this stronger actual coordinatewise closure is verified. No generic existence of a small mixed-tag backdoor is proved.

## 6. Strict actual guarded affine control

Consider the explicit Boolean relation on three actual boundary bits x,y,z,

S = { triples with z=0 } union { z=1, x xor y=1 }.

It has six tuples. Give z the ternary meet tag and give x,y the ternary minority/xor tag. It is closed under that mixed operation: if the output guard z is one, all three input guards were one, so every input has x xor y=1 and xor of their three x/y vectors also has x xor y=1. If output guard zero, no restriction. Nevertheless NO ONE of our four operations preserves the whole table:
* meet and join fail on tuples (1,0,1),(0,1,1) (repeat inputs as needed for ternary), yielding respectively (0,0,1) or (1,1,1);
* majority fails on (1,0,1),(0,1,1),(0,0,0), yielding (0,0,1);
* xor fails on (1,0,1),(0,0,0),(0,1,0), yielding (1,1,1).

Every pair projection is full Boolean square (z=0 admits all x,y, z=1 allows both values of each), but the full support lacks two triples. Thus no nontrivial Cartesian factorization of these three coordinates is possible: a nontrivial partition has a singleton against a pair, both projections full, so product would be all eight. Its actual local interaction graph is connected. This cannot be solved merely by assigning different tags to its unconditional product components; there is genuine mixed-operation coupling. The least-guard theorem explains the tractability of this natural guarded affine condition.

Realize this as an actual positive macro projection with original owner semantics. Express S as

OR_3(bar z,x,y) AND OR_3(bar z,bar x,bar y).

Each OR3 clause is the prior explicit positive selector gadget: three private selectors in one exact-one row; three implication rows (selector,complement of input literal,private slack) enforce selector≤input literal. Thus it has a Boolean private completion iff at least one of its three input literals is true, and an allowed boundary tuple has explicit witness by choosing a true selector and setting the three implication slacks accordingly. The two clause gadgets for S have distinct private labels; their conjunction is exactly z⇒x xor y=1. Odd parity gadget rows solve their private selector parity and implication slack values and impose no affine equation on independent boundary x,y,z (any assignment of boundaries has a parity extension), so these three projected actual normal directions are independent on the canonical odd chart. The hard allowed macro table is the above six tuples, not merely its affine hull.

For t such motifs with distinct three-variable boundary groups, complement labels through one common forcezero q and its standard three force rows, logical counts are

R=3+3t+8t=3+11t,
V=5+6t+12t=5+18t.

Every triple proper and distinct, all logical labels occur, common force/complement incidence makes the actual logical source connected. State all-zero (z=0,x=y=0) is true YES. The previous verified 21-fold positive occurrence-cloud compiler gives N_0=21R proper connected cubic physical rows/materials, actual three payload rows per original logical row, and canonical force/complement/cloud assignments preserving exact target existence. Each macro owns its eight private selector/implication logical rows, weight 24 actual payload owners; a paid macro may use arbitrary private logical defaults with explicit canonical cloud backfill, and retained macro uses its verified original private witnesses. Shared state complement/force/cloud rows remain actually exact for the literal assignments. No new raw stock or unverified generic highgirth projection claim.

All these actual boundary groups have known fixed mixed tags (x,y xor and z meet). The present exact solver needs NO pin and NO pay, and satisfies the connected irreducible macro relations. In contrast even the preceding component-specific common-tag comparator cannot retain any completely unconditioned such macro: its interaction graph connected and no single operation feasible. In the fixed original boundary dictionary, distinct motifs' three actual axis normals span independent direct factors; a rank-k pin span can contain an actual varying label normal in at most k different motifs. Thus at least t−k unconditioned motifs each require their whole actual macro owner paid by that comparator, P≥24 max(0,t−k), linear physical fraction for k=o(t). This is a strict scope separation for the measured local common-operation comparator, not a lower bound against alternative preprocessing or other algorithms; the family easy YES. One may also share guard/affine variables consistently across more such guarded affine relations to make the mixed solver meaningful on a connected boundary network; the proof works unchanged for any verified shared tags.

## 7. Scope

The derived term t gives target-preserving oriented least guards; the derived mixed selector s gives exact remaining majority/affine factor product. This proves polynomial feasibility for explicit Boolean networks closed under the specified VARIABLE-specific mixed operation, even for genuinely coupled relations. Fixed mixed tags can be combined with the exact witness rank LP backdoor and actual legal trim. Acquiring arbitrary unknown compatible tags is a further task, not assumed here. No general tag existence, min-cost theorem, universal small backdoor, raw rerun, or NP inclusion.