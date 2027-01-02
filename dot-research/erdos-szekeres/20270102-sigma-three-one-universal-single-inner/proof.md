# Sigma three, one universal and one inner pair: exclusion of a smallest counterexample

## Scope

Take any nonempty stage-generic pair-consistent three-order stock with sigma=3 and exactly one universal loop, rotate so it is Q=I2=O2 in role2. Let I_r,O_r denote the maximal-input/minimal-output extreme loops. For roles0 and 1, I≠O. Their adjacent compatibility relation with Q has all the base star pairs and let m be the number of inner pairs (role0 arc f≠O0, role1 arc g≠I1, with out(f)≤in(g)).

We prove: if m=1, then either some bank is all loops, or some single deletion lowers an ordinary maximum-chain height. Thus no smallest counterexample to J≥n can have these parameters. We do not assume every stock in this isolated scope satisfies the inequality independently of the other sigma-three branches. The proof gives a useful general obstruction to a one-inner-pair arrangement with only two additional non-Q boxes and simultaneous height robustness.

## 1. Shape of the two exceptions and endpoint chains

With one universal Q, the three extreme lines (E0,I1,Q),(O0,E1,Q),(I0,O1,E2) have union size Σg−1. Since sigma=3 means J=Σg+1, precisely two boxes are outside their union. For fixed Q every adjacent overlap f/g counts by the actual two endpoints as witnesses: g's output root is a source for lower (a_min,v,D), f's input root a target for upper (u,C,d_max). The inner pair (I0,O1) is already on line2. Since m=1 there is no other counted Q box beyond the extreme lines. Therefore both exceptional boxes have h≠Q.

Assume no all-loop bank and all maximum heights survive every single deletion. Both nonuniversal banks have at least two loops and a nonloop, hence g0,g1≥3. Let X be the set of possible first roots of maximum ordinary1 chains, Y the set of possible last roots of maximum ordinary0 chains. Each has at least two distinct elements by height preservation.

Because every role1 critical arc has input≥c_x for a first root x of a maximum ordinary1 chain, if any nonanchor f≠O0 had output≤c_x it would overlap all g1 arcs. With Q this makes at least g1−1≥2 inner pairs, contradicting m=1. Thus
   c_x < every output of E0 except O0.
Only O0 can be active at x in its role, and it is active since a root's own rectangle has rank≥1. O1 is active too, by its minimal output and the preceding input bound from the maximum chain. X is an ordinary2 chain: its members cannot compare ordinarily in role1 (prepend and exceed maximum height), or role0 (the low-c output prefix ranks one). They all have O0,O1 active.

Dually every last root y of a maximum ordinary0 chain has
   c_y > every input of E1 except I1.
Otherwise some nonanchor g would overlap all g0 arcs and give ≥2 inner pairs. Hence I1 is the only active role1 arc and I0 is active. Y is an ordinary2 chain by the analogous high-c input suffix rank-one argument and endpoint maximality. They all have I0,I1 active. The strict threshold inequalities imply every x∈X has c_x<c_y for every y∈Y: for example c_x<out(I0)≤in(O1)<c_y, using the guaranteed unique inner pair.

Each chain's spanning ordinary2 rectangle counts at least its length many h arcs with its common two partners, using its last root as actual lower source and first as upper target. The pair (O0,O1) has only h=Q from the extreme lines; thus X requires an additional box with a non-Q arc h_X at this pair. Similarly Y requires an extra non-Q h_Y at pair (I0,I1). These pairs are distinct as I0≠O0,I1≠O1. Both exceptions are thereby used, exactly one each. In particular X,Y have exactly two roots each, and the only two role2 arcs in their respective spanning rectangles are Q and their respective h_X,h_Y. (The lower bound follows from chain length two; any additional h would give a third exception or a second exception at one pair.)

## 2. The two additional arcs cannot coincide

Suppose h_X=h_Y=h=(E,A). The counted triple (O0,O1,h) has an upper target x0 with a≤in(O0),c≤in(O1),d≤E. The counted triple (I0,I1,h) has a lower source y0 with a≥A,c≥out(I0),d≥out(I1).

Combine these witnesses for the triple (O0,I1,h). The lower bound in the c-coordinate has weakened to out(O0)≤out(I0), so y0 is still a source, with the same a and d requirements. The upper bound in the c-coordinate has weakened to in(I1)≥in(O1), so x0 is still a target. All overlaps hold: A≤in(O0) from the first original box, out(I1)≤E from the second, and out(O0)≤in(I1) by global extrema. Thus (O0,I1,h) is an actual counted third extra (h≠Q, and its pair differs from I0,O1; it is not on any extreme line). Contradiction. Hence h_X≠h_Y.

## 3. The two endpoint chains have nested crossing rectangles

No ordinary2 comparison can occur between x∈X and y∈Y. If it did, because c_x<c_y it must be y→x ordinary2, i.e. d_y<d_x,a_y<a_x. Their role0 active sets are nested (the later x F0-dominates y), with O0 common since x has singleton role0 activity O0. Their role1 sets are nested in the opposite direction (the earlier y F1-dominates x), with I1 common since y has singleton role1 activity I1. The role2 spanning rank is at least two, so a non-Q arc counts with fixed pair (O0,I1), using source x and target y. This box lies on neither extreme line nor either already used exceptional pair, contradiction.

By pair consistency all X–Y cross comparisons are now in F2 (strict opposite order of the stage2 input d and its output a), where a root increases in d and decreases in a as it succeeds another. Within X, and within Y, the ordinary2 chain is an antichain of F2. Complete cross comparability between two antichains of a poset must have a uniform direction. Indeed for any fixed y∈Y, if one x∈X precedes y but another x'∈X succeeds y, transitivity compares x with x', contradiction. Thus every fixed y has uniform direction relative to X; if these directions varied between y,y', transitivity via any x would compare those two Y roots. So all X precede all Y in F2 or all Y precede all X.

If X precedes Y, every X root has d less than every Y root and a greater than every Y root. Their ordinary2 spanning rectangles use thresholds (minimum d, maximum a), so the Y rectangle is contained in the X rectangle: any arc with input≥min d of Y and output≤max a of Y also satisfies the corresponding (weaker) thresholds of X. In particular the actual h_Y belongs to the X rectangle. With common active O0,O1 at the X roots, this h_Y gives a counted box at pair (O0,O1), using X's true chain endpoint witnesses. But h_Y is neither Q nor h_X; these were the only two possible arcs at this pair. Contradiction. The reverse F2 ordering gives the symmetric contradiction h_X in the Y rectangle.

This proves the claimed impossibility under simultaneous height robustness.

## 4. Replay

Run node check.js. It enumerates all normalized-first-order pair-consistent stocks through six roots and bounded actual/abstract orders. It filters exactly one universal, sigma=3, one inner pair, and no all-loop roles. It reconstructs both endpoint sets with true longest-chain rank recurrences, verifies their strict thresholds, ordinary2 ordering and common active anchor pairs. Whenever one set has at least two roots, it checks the forced extra pair and spanning h-arcs. It verifies that both endpoint sets cannot have at least two roots in the actual qualifying stocks, and independently checks the count and shape of the two exceptions. The arbitrary-size impossibility is the analytic nesting proof, not the finite search.
