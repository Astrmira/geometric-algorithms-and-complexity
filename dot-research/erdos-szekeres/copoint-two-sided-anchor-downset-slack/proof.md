# Anchor reversion closure and exact local projection slack

Let J be the double-sided counted overlap triples of a stock of roots with genuine critical banks of sizes g0,g1,g2, and let B be any counted box whose own-cut raw root set
    T={x: l_B≤z_x≤h_B}
is nonempty. Put J_T={C∈J: some x∈T dominates l_C and some y∈T is dominated by h_C}. The proof below does not need score additivity; the comparison of local slack to global sigma uses the already proved Hamming connectivity of J, which holds for pair-consistent orders.

For any C∈J_T retain its witnesses x,y∈T. Replace any selected role-r arc of C by the corresponding arc of B. Its input is ≥x_r and ≥y_r because B is raw active at both, and its output ≤x_(r+1) and ≤y_(r+1). Thus the preceding overlap is preserved since the current lower coordinate from the preceding arc is ≤x_r; the following overlap is preserved since its current upper coordinate is ≥y_(r+1). The source and target remain valid, respectively by the new output and input inequalities. Therefore every such replacement stays in J_T with the same two witnesses. Iterating proves exact closure under arbitrary subsets of coordinate reversions to B.

Consequently J_T is a finite anchor downset: a box differing from B in some roles forces all boxes obtained by dropping any subset of these differences. In particular J_T is connected by Hamming paths to B. For each role r let g'_r be the number of distinct arc values in the projection of J_T. For every nonanchor value appearing in one coordinate, the singleton-difference box with that value exists. These are all distinct; they and B account for exactly 1+Σ(g'_r−1)=Σg'_r−2 boxes. Every remaining box differs in at least two coordinates, so the exact local projection slack
    sigma_T=|J_T|−(Σg'_r−2)
equals the number of boxes differing from B in two or three coordinates.

By global Hamming connectivity, traverse all J starting with a spanning-tree traversal of the connected J_T and then add other boxes adjacent to previous boxes. Each new box introduces at most one new projected arc value. Thus Σ(g_r−g'_r)≤|J|−|J_T|, equivalently sigma_T≤sigma=|J|−(Σg_r−2).

In particular at sigma=1, every nonempty raw group T has at most one counted box supported on at least two nonanchor coordinates; a three-coordinate difference would already force three distinct two-coordinate boxes by reversion, plus itself, violating sigma_T≤1. The only possible multiple-coordinate local departure is one two-coordinate box, forming its 2×2 square with the two singleton departures and B. This does not say that these are the only boxes in J_T, much less in J; arbitrarily many singleton departures may occur. Nor does it equate J_T with the genuine substock count J(T).

For completeness the score-boundary argument also works for any nonempty T subset of the raw root set of B, with its own retained witness sets. The local result is deterministic, and does not pay |T| by itself; its potential is to constrain how exceptional raw-root groups in the feedback cover can overlap other groups' paid box families.

Replay check.js independently derives all arc banks and double-sided boxes, enumerates each nonempty raw group and its J_T, tests all eight anchor reversions of every member, and compares exact local projection slack to the number of multiple-coordinate departures and to global slack. It includes actual as well as abstract pair-consistent stocks. The finite controls are not used in the proof.
