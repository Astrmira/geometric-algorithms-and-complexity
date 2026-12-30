# Adjacent suffixes have a fixed tangent-parameter threshold order

Retain all assumptions and pair-midpoint guard points from proof.md, and now choose the tangent parameters u_i pairwise distinct. The earlier rich-line genericity conditions permit this (a finite additional family of strict inequalities). Let

    gamma=min_{i!=j}|u_i-u_j|>0.

Choose delta even smaller so P_ij delta<gamma/2 for every pair, where P_ij is the explicit bound in proof.md.

At any support with positive d^T H d, normalized to one, define the real unconstrained minimizing index of the suffix quadratic at macro i:

    z_i=-partial_d q(p_i)/(2delta)-u_i.

For every contacted interior original A_it, the adjacent inequalities are exactly |t-z_i|<=1/2. If i,j are two contacted distinct macros and u_i<u_j, their pair guard bound gives

    z_i-z_j = (u_j-u_i)+(D_j-D_i)/(2delta)
             >= gamma-P_ij delta >0.

It follows that every contacted suffix at i is at least every contacted suffix at j. If not, there would be integer t<s with z_i<=t+1/2<=s-1/2<=z_j, a contradiction. This applies even if one index is exactly a half-integer minimizing tie.

Since the pair-midpoint theorem already proves all interior suffix contacts occupy at most two consecutive integer values, the entire contact set is therefore split by one threshold in the fixed increasing-u order: the lower-u macros take the larger suffix, and higher-u macros the smaller suffix. If one macro i has both consecutive contacts t,t+1 then z_i=t+1/2 exactly. Every other contacted lower-u macro has suffix t+1 and every higher-u macro has suffix t. In particular at most one distinct macro can have both suffixes in any such support.

For the DHJ planar stock choose a generic linear planar functional w taking distinct values at all macros (and therefore strictly monotone, in one orientation, along each macro line). Choose u_i initially a small positive affine multiple of w(p_i), lying in (-1/4,1/4), and then perturb the finite u-bank within the open strict-order chamber to satisfy all determinant genericity conditions of the original blocker. The latter holds because the finitely many nonzero polynomial exclusions have dense complement. On any exposed face with three or more distinct interior macros their macro points are collinear by proof.md, so their suffix threshold is monotone spatially along that line. This replaces the former arbitrary mixture of suffix choices by a single contiguous staircase split, independent of the number of suffix copies.

This still does not settle the mixed auxiliary-edge plus three-original case; it is a new exact structural restriction on all such candidates. The replay is independent of the inequality proof and re-enumerates the two physical small augmented stocks, checking every pair of contacted macros and every repeated-macro threshold.
