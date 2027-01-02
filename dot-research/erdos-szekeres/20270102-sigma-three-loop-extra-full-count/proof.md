# Full no-universal sigma-three count in the loop-only exceptional case

## Theorem

For every nonempty finite stage-generic pair-consistent three-order stock with no universal loop and projection slack sigma=3, the exact counted two-sided critical-triple number satisfies J≥n. The previously proved nonloop-bearing exceptional-box case supplies one branch, and this addendum closes the loop-only branch. As always this does not settle stocks with larger slack, nor the sigma-three branches having universal loops.

Recall the established classification: all three loop banks consist of exactly two loops O_r,I_r. The three disjoint extreme lines contain Σg boxes; the unique extra box is either nonloop-bearing, the all-O loop triple, or the all-I loop triple. The seven-core theorem for an all-O extra defines W as all roots simultaneously raw active at O0,O1,O2, and partitions S minus W into three actual ordinary-r chains C_r. Each x∈C_r has the precise loop activity pattern both at r, I-only at r+1 and O-only at r−1, in particular x_{r+1}>in(O_{r+1}). The core theorem also gives ordinary rank at most two inside W in each role. We now identify its exact additional size allowance.

## 1. Distinct O roots and two basic order facts

Write o_j for the root of loop O_j. Thus its stage j+1 coordinate is the global minimum at that stage, and its stage j coordinate is in(O_j). The three o_j are distinct. If two of them coincided, rotate so o_j=o_{j+1}; this root globally minimizes stages j+1 and j+2. Any other root is larger in both coordinates, so by pair consistency it is strictly smaller in the third stage j. The root is then globally maximal in stage j and globally minimal in stage j+1: O_j is universal, contradicting the hypothesis. For n=1 every role would be universal, so that case is absent.

For every i, the root o_{i+1} is automatically active at both O_{i+1} (its own loop) and O_{i+2}: its stage i+2 is a global minimum, hence ≤in(O_{i+2}), and its stage i is ≥out(O_{i+2}), the global minimum of that stage. It may or may not also be active at O_i.

Define eta_i=(o_{i+1})_i (the third-stage coordinate of that anchor). Let w be a root in W different from all three o_j, and define
   beta_i(w) = 1 iff w_i>eta_i.
All comparisons are strict because w and o_{i+1} are different labels and stage-generic.

If beta_i=0 then w→o_{i+1} in ordinary role i: the input stage i inequality is exactly w_i<eta_i, and being in W gives w_{i+1}≤in(O_{i+1})=(o_{i+1})_{i+1}, strictly because they are different roots.

If beta_i=1 then o_{i+1} itself belongs to W. Indeed eta_i<w_i≤in(O_i), and its stage i+1 output coordinate relative to O_i is at least the globally minimal out(O_i), so O_i is active there; it already has the other two O loops active by the preceding fact. Also o_{i+1}→w in ordinary role i+2: stage i+2 increases strictly from the global minimum at o_{i+1}, and stage i increases strictly by beta_i=1. All indices are cyclic.

## 2. A third ordinary point is forbidden with two fixed O partners

If an ordinary role-j chain uses three roots all active at O_{j+1},O_{j−1}, its spanning role-j rectangle has rank≥3. Every critical arc in that rectangle yields a counted triple with those partners using the first root as upper target and last as lower source. But with the two other O coordinates fixed, the only two counted boxes in the present complex are the all-O extra and the line j−1 box with I_j as the varying arc. Thus such a chain is impossible.

In particular if w∈W is not an O-root and is the last root of any ordinary role-i pair x→w inside W, then beta_i(w)=1. Otherwise append o_{i+1} by the first order fact of Section 1. The three roots are distinct (if x were o_{i+1}, the ordinary strict order could not also go back to it), and share the two indicated O partners: the first two are in W, and the last anchor o_{i+1} has its own O and next O active automatically. This would give the forbidden three-chain.

## 3. At most one non-O core root

Take a non-O root w in W. If any beta_i=1, Section 1 gives an ordinary role-(i+2) pair o_{i+1}→w entirely inside W. Section 2 then forces beta_{i+2}=1. Cycling this implication makes all three bits one, and gives an ordinary predecessor inside W in each role r. Every corresponding two-chain spanning rectangle with the two fixed O partners has rank≥2; the only two available arcs in varying role r are O_r,I_r, so I_r belongs to that rectangle. Its global maximal input and output at most w_{r+1} make I_r raw active at the last root w. Thus all three I loops are active at w, and the all-I raw box counts. This is impossible: the only extra loop box is all O.

Hence every beta_i of any non-O core root is zero. If two such roots existed, they are ordinarily comparable in one role by pair consistency. The later one is a non-O core root and is the last member of an ordinary pair inside W, so Section 2 forces a beta bit one, contradiction. Therefore W has at most one root other than the O anchors themselves.

Put k=|W∩{o_0,o_1,o_2}|. We have proved |W|≤k+1. This strengthens the earlier uniform seven-core bound, and is the key to the exact count.

## 4. Charge all in-core O anchors to the three outside chains

For each o_j∈W, prepend that root to the already proved ordinary-(j+1) chain C_{j+1}. Its input coordinate in role j+1 is the global minimum (it is O_j's globally minimal output). This is strictly smaller than each C_{j+1} root. Its output coordinate is stage j+2, which is at most in(O_{j+2}) because o_j∈W. By the exact outside-core activity pattern, O_{j+2} is inactive at every member x of C_{j+1}; its globally minimal output means inactivity requires x_{j+2}>in(O_{j+2}). Thus the output comparison is also strict, proving the prepend is actual ordinary in that role. Empty C classes, if any, are handled by inserting the singleton.

These k prepends are distinct and go to different role chains; no o_j∈W belonged to any original C_r. Thus the sum of lengths of the three resulting ordinary chains is Σ|C_r|+k and is at most Σg. Since W and the C_r partition S,
   n=Σ|C_r|+|W| ≤ Σ|C_r|+k+1 ≤Σg+1=J.
This proves the all-O case. For the all-I case, the simultaneous order reversal and cyclic reversal of stages (a,c,d)→(−a,−d,−c) exchanges all O and all I, reverses each ordinary orientation and the two witness roles, and preserves counts. Apply the all-O proof to it, or dualize the argument using successors and appending.

Together with the earlier nonloop-exception subcase, this resolves the full no-universal sigma-three class.

## 5. Exact replay

Run node check.js. It uses the same complete normalized order census n=2..6 and independently reconstructs the critical banks, raw activity and counted triples. For qualifying all-O/all-I stocks it forms the outside ordinary chains, W, and the O anchors; checks distinctness, |W|≤k+1, every non-anchor beta bit zero and its ordinary comparison with each opposite O anchor, each strict prepend and augmented chain height, and the exact J count. The all-I stocks are tested via the exact order involution. The bounded controls include actual GP stocks and abstract pair-consistent stocks. The proof applies to all sizes, not just those controls.
