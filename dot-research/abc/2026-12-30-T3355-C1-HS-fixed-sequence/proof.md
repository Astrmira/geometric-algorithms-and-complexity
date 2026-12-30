# The original full HS prefix template already contains symmetric guards; one fixed all-scale precursor can exclude every fixed-degree transfer

This is an important sharpening of the scope of the preceding double-line-guard obstruction. The one-sided w=0 singleton subtable by itself remains distinct, but the **original full prefix table of main note 75** includes precisely the two-sided guard tests needed by the arbitrary polynomial/rational theorem. We also give a fixed all-scale planar point sequence whose prefixes exclude every bounded-degree rational transfer of its designated strip family to genuine balls in three dimensions.

## 1. Interior singleton words give actual symmetric guards

Use the actual HS stock and notation of main [note 75](../../notes/75_strips_and_four_dimensional_scales.md), §1–2. Let \(D\) be its planar base stock from the grid \((i,j)\) of size \(kM/2,\ M=2^{ak}\), \(a=4\) or 6. For each base label and every m-bit word \(w=0,\ldots,2^m-1\), the actual planar child label is
\[
             X=i,\qquad Y=j/M+(2w+1)g,\qquad
                            g=2^{-m-3}/M.
\]
For a line \(j=bi+c\) and singleton prefix of length m with value v=1, the original strip is
\[
             |Y-(b/M)X-c/M-3g|<g .
\]
It hits exactly the w=1 children of the base labels on that line. At every such hit, the actual w=0 and w=2 children of the very same base are strict misses, displaced by exactly \(-2g e_y,+2g e_y\). These are genuine labels of the original complete prefix table, not newly added hypothetical guard points. The only requirement is \(m\ge2\). Off-line stock labels retain all original misses.

For a shared rational or polynomial map on this table, recenter the input by translating \(3g\) vertically, so the w=1 stock has precisely the original rational base coordinates \((i,j/M)\) of bit bound \(B=O(ak+\log k)\). Composition with a translation leaves the rational numerator/denominator degree bound unchanged, and the maps and their coefficients were allowed to vary with the finite table. The neighboring children are now the actual symmetric guards at distance \(h=2g\).

The six-jet/determinantal dual incidence theorem of the preceding arbitrary-rational-lift packet therefore applies to the **original interior singleton subset** itself. For each fixed degree bound e choose a sufficiently large constant multiplier in \(m=L a k\), so \(h<2^{-C_e(B+1)}\); for large k each requested rich line has enough pins. Its total incidence mass is superlinear in the base population, since there are more than \(kM/4096\) rich lines (transversal lower bound) and each has at least \(k/4\) base labels. Thus the degree-uniform theorem contradicts this original required strict table. In particular the full prefix incidence table cannot be transferred by any such one shared fixed-degree rational map into R³ followed by true balls. The same reasoning applies to any larger all-scale query family containing this interior singleton bank.

We do not assert that the original note's particular multiplier \(L=8\) is sufficient for the unspecified degree-dependent constants. We also do not claim exclusion of the *w=0-only single-sided* subset by the six-jet proof; indeed the previous physical one-sided control remains valid. The earlier double-guard theorem's caution concerned that selected one-sided subset, not the full original table which contains all interior words.

For the fixed real-analytic/quasianalytic-definable \(C^\infty\) theorem the same conclusion holds without translating the function space or requiring a family-uniform analytic constant. Normalize the whole stock to the small fixed compact input patch by a prescribed affine translation/scaling (as in the original planar nested construction), take the B-bit base labels p before their small common child-word displacement, and work with the actual fixed space U. At each actual hit \(p+3g e_y\) (in the scaled coordinates) the symmetric guards give \(|q|\le C g^2,\ |q_y|\le Cg\) there. The normalized function q has a uniform bounded Hessian on the fixed patch. On translating back along the short segment to p its y derivative remains \(O(g)\), and its value remains \(O(g^2)\). These are exactly the pin estimates used by the first compact tuple residual in the preceding analytic proof; no fixed-space hypothesis is lost. Choose \(L\) sufficiently large for that fixed analytic space. This also uses only the genuine full prefix table's w=0,1,2 labels.

## 2. Larger fixed word precision retains the original all-scale construction

The original main note 75 uses two staggered trees with \(a=4,6\), \(k_j=2^jk_0\), and \(m=8ak\). One may instead use *any fixed integer* \(L\ge8\), \(m=L a k\). The branching exponent is now \((L+1)ak+\log_2 k-1\). Define \(S_j=\sum_{i<j}(\log_2 k_i-1)\). For tree a the exponent of the number of current parents is
\[
                  p_a(j)=(L+1)a(k_j-k_0)+S_j .
\]
The original prefix argument covers all integer target exponents in
\[
\begin{split}
 A_a(j)&=p_a(j)+a k_j
            =(L+2)a k_j-(L+1)a k_0+S_j,\\
 B_a(j)&=A_a(j)+L a k_j
            =(2L+2)a k_j-(L+1)a k_0+S_j .
\end{split}
\]
The two trees still interleave without gaps. The starting order \(A_4(j)<A_6(j)<A_4(j+1)\) is immediate from the formulas. Their first overlap length lower bound is
\[
 B_4(j)-A_6(j)=(2L-4)k_j+2(L+1)k_0\ge0.
\]
The next overlap is
\[
 B_6(j)-A_4(j+1)=(4L-4)k_j-2(L+1)k_0-(\log_2 k_j-1)
                       \ge (2L-6)k_j-(\log_2 k_j-1)>0 .
\]
Thus the covered exponents are consecutive, and every such exponent z remains \(O_L(k_j)\), at least \(4k_j\). The same original group counting argument retains the full logarithmic lower factor up to a positive constant depending on fixed L. The extra selector precision is not a change in the combinatorial avoided-line argument.

The explicit original 4D physical lift in note 75 has residual \(+\theta^2(X^2+X^4+X^2Y^2)\) added to the strip power. Choose a smaller fixed-multiplier \(\theta=2^{-C_L k}\) so this residual is less than \(g^2/2\) on every node's finite stock. All coordinates, centers and square radii are still of bit length \(O_L(k)\), and true Euclidean boundary margins are bounded below by \(2^{-O_L(k)}\) on each local finite sign table. Descendant shrinkage \(2^{-C'_L k}\) with sufficiently large fixed constant gives the same original physical isolation proof. For the planar strip nesting use the same directional affine map from the note, decreasing its scalar shrinkage constant to dominate the smaller child separation \(2g/(16k)\). Its slope interval is unchanged. Successive k's are geometric, so cumulative depth coordinate bits remain \(O_L(\log(i+2))\) in the original address enumeration. Thus longer fixed precision does not destroy the original all-scale precursor or its log-bit nature. This gives one all-scale template variant for every specified degree bound, with the necessary constants covered.

## 3. One fixed strip precursor excluding every bounded-degree rational map across its prefixes

The preceding quantifier can be improved by adding sparse genuine guard blocks to the original fixed planar all-scale sequence. This avoids needing one particular fixed L to dominate every degree's bit constant at once.

Take the fixed planar strip point sequence of ordinary note 75, whose original witnesses have the stated full all-threshold lower bound, O(log(i+2))-bit rational coordinates, bounded physical patch, and bounded witness slopes/intercepts/widths (the original directional nesting puts slopes in a fixed interval, specifically [0,3]). Place its i-th label at the new odd index \(2i-1\). These original labels and their witnesses lie in a fixed bounded vertical region, and for bounded horizontal coordinates one may choose a sufficiently remote fixed vertical location that lies outside every original witness strip. Use the explicit values below after a fixed affine rescaling/translation of this original bounded construction, if needed.

Use even slots for additional distinct labels, mostly fillers at \((0,90+1/(\ell+1))\) in the \(\ell\)-th even slot (unless reserved below). Their bit lengths are O(log(\ell+2)) and their y coordinates are far from the original witness strips and from the additional guarded blocks. Reserve disjoint blocks of consecutive even slots as follows. For \(J=2,3,\ldots\), take \(k_J=2^J,\ a=4,\ M_J=2^{4k_J}\), a fixed good HS base stock D_J from note 75, and \(m_J=k_J^2\). Include just the three actual word children a0,a1,a2 (values 0,1,2), with \(g_J=2^{-m_J-3}/M_J\), at every base label. These are the symmetric singleton guards of §1. In the plane put this finite stock in its own small translated box by
\[
      X=s_Ji,\qquad
      Y=100+2^{-J}+s_J\big(j/M_J+(2w+1)g_J\big),\qquad
              s_J=2^{-J-4}/(16k_J).
\]
The box horizontal extent is less than \(2^{-J-8}\) and its vertical extent above \(100+2^{-J}\) is even smaller. Guard singleton query lines have nonnegative slopes at most \(1/(4k_J)\) and halfwidth \(s_Jg_J\). They strictly miss every other added guard box: for boxes J,J' the distance between their base heights is at least \(2^{-\min(J,J')-1}\), whereas their vertical spans, the extension of the queried small-slope line across the other box's bounded horizontal extent, and the strip width are much smaller than this separation. They also miss fillers and the bounded original stock. The original bounded-slope witnesses strictly miss every added guard label and filler because the new y coordinates are remote while the x coordinates are bounded (choose 90 and 100 merely as explicit sufficiently large offsets, or enlarge them by a fixed constant if using another fixed normalization of the original stock).

Reserve the \(3|D_J|\) even slots starting at even-slot index \(I_J=2^{16 k_J^2}\). Their count is of order \(k_J2^{4k_J}\ll I_J\), so all the blocks are disjoint; the next reserved index is \(2^{64k_J^2}\). Within each block use any fixed enumeration of the D_J labels and three word values. The actual guard coordinates and its singleton strip parameters have bit length \(O(m_J+4k_J+J+\log k_J)=O(k_J^2)=O(\log I_J)\). They are all distinct from other blocks and fillers, and the original labels remain distinct by their own construction. Thus the new infinite planar sequence is fixed before any transfer map is chosen and has O(log(i+2))-bit rational labels.

For every finite N prefix there are \(\lceil N/2\rceil\) original labels from their original prefix. All their original witness strips strictly miss the additional stock, so at any threshold \(r\le\lceil N/2\rceil\) that witness population gives the same lower bound \(\Omega(\min\{N,R(1+\ln R)\})\) up to absolute constants, \(R=N/r\). (For \(r\) near \(N/2\) both target bounds are only constant order.) For larger r a single sufficiently wide strip containing the whole fixed bounded sequence gives the required constant lower. Thus the new one sequence retains the all-threshold lower on every prefix. The designated finite query family on each prefix consists of the original witness strips needed for all its thresholds, the guarded rich singleton strips of every completely included guard block, and a whole-stock strip. All these relevant parameters are rational O(log N)-bit, as they are selected from original nodes of size exponent O(log N) or added blocks whose reserved index is at most N. All finite signs are strict by the isolation above.

Now fix **any** degree bound e. Choose J sufficiently large that the guard distance \(h_J=2s_Jg_J\), of bit exponent \(\Theta(k_J^2)\), satisfies the degree-dependent smallness threshold relative to its base label coordinates (prior to word displacement) of bit exponent \(O(k_J+J)\). Its rich lines have \(\Omega(k_J)\) actual on-line base labels and superlinear total incidence mass. Every subsequent prefix containing this block entirely has that same original required singleton sign table on those actual labels. The arbitrary rational-map double guard obstruction applies after common translation of each word-one stock. It follows that no shared rational map into R³ of degree bounded by e can transfer the entire designated strip family of any such prefix to true Euclidean balls, even if that map is chosen anew depending arbitrarily on the prefix. The finite obstruction uses only one of the included guard blocks. Because J can be increased independently of any fixed e, this holds for every fixed degree bound, on the **same** fixed planar all-scale sequence.

On the positive side, the preceding sharp four-dimensional quadratic lift applies to each finite prefix's complete designated strict strip bank, using one common map and actual unit balls, with O(log N)-bit rational mapped sites and centers by its bit estimate. This latter quadratic map may be chosen anew per prefix; no claim is made that it reproduces all the prefixes in one unscaled fixed 4D map. The source point sequence itself is fixed, unlike the auxiliary physical transfer maps.

This yields a fixed logarithmic-bit precursor with full simultaneous all-threshold hardness whose designated strip family cannot be reduced to three-dimensional balls by **any uniformly bounded-degree rational transfer**, although a degree-two transfer to real unit balls in four dimensions works. It is an obstruction to this transfer route only; it neither rules out arbitrary free nonrational 3D placements nor proves or disproves C1's main unrestricted three-dimensional all-scales conjecture.

## Exact controls

Four actual original template controls use word multipliers 8,8,20,40 and original grid-line/word coordinates, including selected boundary-near slopes, with m up to 1440. The replay independently checks 2,850 original interior-singleton strict strip signs, 190 genuine symmetric neighbor misses, 570 translations back to the small-bit word-one base stock, 2,850 original 4D physical ball-power identities and strict signs. Five staggered-tree choices \(L=8,9,15,40,100\) check 105 exact interval overlaps across eleven dyadic levels. Four added guard-box placement controls cover \(k=4,8,16,32\) with word precision \(k^2\), verify their huge reserved-index bounds, 18,240 actual inter-box/guard/original-region/filler sign checks, and 724 bit/index checks. The full HS good-stock existence and original all-scale lower follow from note 75, not by pretending that these small sampled controls have its asymptotic transversal.


**Fixed nonalgebraic analytic-map corollary for the same sequence.** The added guard boxes accumulate at the fixed point (0,100). For any one fixed real-analytic (or polynomially bounded definable (C^\infty)) map into R³ defined on an open neighborhood of the closure of the full source sequence, its restriction to a sufficiently small fixed patch around this accumulation point has the fixed function-space constants of the corresponding analytic theorem. Apply one fixed rational affine patch scaling, and use the small-bit bases of the subsequent guard blocks, whose bit size is still (O(k_J+J)). Their guard exponent (\Theta(k_J^2)) eventually dominates any of these map-dependent bit-linear constants. Thus the same fixed sequence's sufficiently long prefixes cannot all be transferred by that one fixed analytic/quasianalytic map either. This does not extend to maps singular at the accumulation point or arbitrary stock-dependent analytic maps; the uniform-degree rational argument above is the separate stronger map-family statement.
