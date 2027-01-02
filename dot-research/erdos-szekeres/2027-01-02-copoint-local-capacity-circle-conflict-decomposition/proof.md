# Bounded local capacity reduces to a sharp circle-graph conflict decomposition

This extends the preceding all-local-one three-rooted-forest theorem to an exact quantified class with arbitrary bounded local capacities. It also identifies the precise obstacle to a trivial k-color proper-conflict-graph argument. It does not establish unrestricted N<=|D^+|.

## Conflict graph and exact clique number

Fix role r in any strict consistent three-stage stock, abbreviate a_x=I_r(x), c_x=I_(r+1)(x). Its opposing NW order is x<y iff a_x<a_y,c_x>c_y. Let G_r be the graph on roots with edge xy iff these roots are NW-incomparable but have a common predecessor in that order (allowing equality). Distinct incomparable roots are role-r comparable, so a common predecessor cannot equal either.

Let M_x=max{c_z:a_z<=a_x}. This prefix maximum is nondecreasing in a. If x,y increase in both a and c, then their conflict edge occurs iff c_y<=M_x: the required common predecessor has a<=a_x,c>=c_y, and the maximum gives precisely such a witness. Opposite orders never give an edge.

Use distinct rational interval endpoints L_x=3c_x and R_x=3M_x+1+a_x/(n+1). The left endpoint order is exactly c and the right endpoint order exactly a; each L_x<R_x. If a,c both increase, the intervals strictly interlace L_x<L_y<R_x<R_y iff c_y<=M_x, including the equality case through the separating offset. If the orders oppose, the intervals are nested. Placing the ordered endpoints around a circle gives the exact crossing-chord graph G_r.

Let k_r=max_x q_r(x) be the greatest local role-r capacity, equivalently the largest width of a principal NW upper ideal. Then omega(G_r)=k_r. Any antichain in an upper ideal is a role-r chain whose pairwise roots have that common predecessor, hence yields a clique. Conversely sort a clique of size at least two by increasing a,c, and take a common predecessor of its first and last roots. These give the extreme a-minimum and c-maximum constraints of the entire chain, so that predecessor is below all its vertices. They are therefore an antichain in its NW upper ideal, of size <=k_r. Singleton cliques satisfy the bound since k_r>=1.

## Proper-color forest decomposition

Choose any proper vertex coloring of each G_r with m_r colors, and partition roots by their triple of colors. In each induced part, each NW principal upper ideal is a chain: any two incomparable successors would have its root as common predecessor, contradicting proper coloring of their graph. Thus the part is all-local-one. The established three-forest leaf theorem yields

  n <= sum_{nonempty parts A} (g_0(A)+g_1(A)+g_2(A)-2)
    <= (m_0*m_1*m_2)(g_0+g_1+g_2-2).                     (1)

Here g_r(A)<=g_r is the full chain maximum. The axis-stick factor is <=|D^+|, so also n<=(product m_r)|D^+|. This does not assume the parts' bodies can be packed disjointly.

Use the primary theorem of James Davies, *Improved bounds for colouring circle graphs*, arXiv:2107.03585v2 (2022), https://arxiv.org/abs/2107.03585: a circle graph with clique number k>=2 has chromatic number at most 2k log_2 k + 2k log_2(log_2 k) + 10k. Set B(k) to the ceiling of this bound for k>=2, and B(1)=1. The exact conflict-graph identity gives

  n <= product_r B(k_r) * (g_0+g_1+g_2-2).

In particular when all three local capacities are bounded constants, the number of roots is linear in the sum of the three global chain maxima, not just the ordinary cubic rank-product bound. The exact all-local-one theorem is recovered when all k_r=1. No unrestricted direct count bound is inferred from the variable-k coefficient.

## Universality of the individual conflict graph

Every finite circle graph occurs as one of these G_r up to adding one isolated vertex per chord, even in true additive rank geometry. Represent its chords by intervals after cutting the circle outside the endpoints; make the endpoint labels distinct integer ranks. Write [l_i,r_i] in increasing r_i order. Create two actual roots per interval in stage-r order: a recorder z_i whose stage-(r+1) score is r_i, immediately followed by chord root x_i whose score is l_i. Choose stage-r scores as increasing multiples of an integer larger than the endpoint rank range, and define the remaining score as minus their sum. All three score orders are strict and the third decreases; these are genuine additive triples.

At z_i and x_i the prefix maximum equals r_i. The recorder is isolated in G_r: every earlier prefix maximum is below r_i, and a later root either has c<r_i (opposite a,c order) or exceeds its maximum bound. For two chord roots in increasing r_i order, the edge condition is l_i<l_j<=r_i, equivalent to l_i<l_j<r_i<r_j because endpoints are distinct. Exactly the original crossing-chord graph is induced.

In particular nonperfect circle graphs can occur and the classical asymptotic chromatic/clique gap of individual G_r cannot be eliminated merely by requiring actual additive coordinates. This is a statement about *proper conflict-graph coloring*, not a lower bound on every possible partition into forest orders: a same-color incomparable pair causes an induced forest violation only if its common predecessor is also in that part, which proper coloring forbids more strongly. Exploiting this weaker triple condition is a separate direction.

## Exact controls

The deterministic checker compares all witness-of-common-predecessor tests against prefix maximum and chord interlacing on 900 real additive stocks n=1..30 (404,550 pair checks). For n<=9 it independently exhausts clique subsets, verifying the exact k_r equality in 810 role graphs. A simple greedy proper coloring then yields 11,260 nonempty three-color parts, all checked to have forest upper ideals and the exact leaf lower bound. Separately, 480 arbitrary chord diagrams n=2..25 are converted by the explicit real doubled-point construction; all 214,480 pair tests match the original chord graph and isolated recorder description. These are controls of the proved reduction and representation; the universal chi-bound is the cited external theorem, not an inference from the greedy color results.
