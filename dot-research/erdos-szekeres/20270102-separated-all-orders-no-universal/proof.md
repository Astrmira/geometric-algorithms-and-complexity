# All separated stocks: exact J count without a universal-loop hypothesis

This strengthens the preceding separated-bank pressure theorem from the two-universal setting to every stage-generic pair-consistent three-order stock. The scope is not “stocks with zero universal loops”; no universal assumption is imposed, and the separated hypothesis in fact forces at least one of the two outer banks to have a universal loop (section 5).

Let a,c,d be the three stage orders and the ordinary colors 0=(a,c),1=(c,d),2=(d,a). Let E_r be the unit critical arc banks, g_r their sizes, and P_{rs} the raw adjacent compatibility counts (output threshold of role r at most input threshold of next role s). Let K count all cyclically overlapping triples of arcs, and J the triples additionally possessing an actual root above all lower bounds and an actual root below all upper bounds, potentially different.

Suppose a strict d-order cut splits the stock into nonempty L (low) and H (high) with no ordinary1 pair inside L and no ordinary2 pair inside H. Then, with C the number of ordinary0 critical arcs crossing from input in H to output in L,
  J = K = P_{01}+P_{20}−g_0 ≥ n+C.
The same assertion holds by cyclic rotation. This is the full L-shaped two-supply class: equivalently P_{12}=g_1+g_2−1, when both heights are at least two (see section 5). In particular the count requires no all-loop bank, no prescribed macro cross-comparison color, and no actual zero-sum realization assumption. It is not a general theorem for all stocks outside the stated class.

## 1. Every raw compatible adjacent arc pair extends to K

It suffices by cyclic symmetry to take f∈E0 and g∈E1 with out(f)≤in(g) in c. Let z be the input root of f and w the output root of g. Because every arc either is a loop or joins an ordinary ordered pair,
  c_z ≤ out(f) ≤ in(g) ≤ c_w.
The missing role2 rectangle asks for d≥d_w, a≤a_z. If d_z≥d_w, z belongs. If a_w≤a_z, w belongs. If both conditions fail then z≠w and a_z<a_w,d_z<d_w,c_z≤c_w. Strict distinct-stage orders force c_z<c_w, contradicting pair consistency. If z=w it already lies in the rectangle. The rectangle is therefore nonempty, so its critical-arc rank is at least one and some h∈E2 has all the missing compatibility bounds. Thus (f,g,h) is a genuine overlapping K triple. This proof applies to every pure pair-consistent stock, not merely the separated class. In particular all three pair projections of K are exactly the respective raw compatibility matrices.

## 2. No coherent ordinary-color triangle implies K=J

For completeness this previously established criterion has a short direct proof. A coherent triangle has directed ordinary colors 0,1,2 in cyclic order, or a cyclic rotation thereof.

Take any overlapping triple f,g,h. For the lower witness, suppose no root lies above all three lower thresholds (out(h),out(f),out(g)) in a,c,d. Let x,y,z be the respective output roots of f,g,h. The output root x meets both the a and c lower thresholds: its a is at least in(f)≥out(h), its c equals out(f). Therefore x.d<y.d=out(g). Similarly y meets both c,d lower bounds and must have y.a<z.a=out(h), while z meets a,d lower bounds and must have z.c<x.c=out(f). Also c_x≤c_y, d_y≤d_z, a_z≤a_x by the arc ordinary or loop conditions together with the overlaps. The three roots are distinct (each displayed missing bound is strict), and stage strictness makes the other inequalities strict too. So x→y ordinary1, y→z ordinary2, z→x ordinary0, a coherent triangle.

Dually if no root lies below all upper bounds (in(f),in(g),in(h)), take their three input roots x,y,z respectively. Each meets the upper bounds in its own two role coordinates, so d_x>d_z, a_y>a_x, c_z>c_y. The other upper-coordinate inequalities give c_x≤c_y,d_y≤d_z,a_z≤a_x. Thus x→y ordinary0, y→z ordinary1, z→x ordinary2, again coherent. These contradictions prove that in a stock with no coherent triangle every K triple admits both actual witnesses and hence K=J.

The separated hypothesis forbids every ordinary1→ordinary2 path z→x→y. If x∈L, its ordinary1 predecessor is also in L (d increases), forbidden; if x∈H, its ordinary2 successor is also in H, forbidden. A coherent triangle contains such a path. Therefore K=J here.

## 3. The raw E1/E2 star and the exact two-pair count

The full ordinary1 output prefix through the low block L has rank one. Its critical cumulative count shows exactly one output endpoint of E1 lies in L, namely its globally earliest output O1. All other E1 outputs lie in H. Likewise the ordinary2 input suffix consisting of H has rank one, so exactly one E2 input endpoint is in H, its globally latest input I2. All other E2 inputs lie in L. Consequently the raw adjacency relation of g∈E1,h∈E2 is exactly the star
  ({O1}×E2) ∪ (E1×{I2}).
Indeed O1's output is the global minimum d so compatible with every h, I2's input is the global maximum d so compatible with every g, and any other pair has output in H strictly beyond input in L. Its size is g1+g2−1.

Fix any arc f∈E0. Let G_f be its compatible E1 neighbors and H_f its compatible E2 neighbors. Both are nonempty: the extreme output/input respectively guarantee at least one compatible arc. Section 1 ensures that every f,g and every h,f compatible pair extends an overlapping triple; section 2 makes every such triple counted in J. If O1∈G_f and I2∈H_f, the star gives exactly |G_f|+|H_f|−1 boxes at f. If O1∉G_f, extension of each h,f pair means H_f can contain only I2; hence H_f={I2}, and exactly |G_f| boxes still give the same formula. The dual case I2∉H_f is identical; both absent is impossible. Summing over f proves
  J=∑_f(|G_f|+|H_f|−1)=P01+P20−g0.
This exact identity needs neither an external shell theorem nor an unproved universal-loop extension.

## 4. Apply the displacement pressure bound and two-color codes

The preceding packet **Separated critical banks: exact cross-cut pressure and a full two-universal count theorem**, sections 1–3, established for every strictly d-partitioned stock, independently of universals and of block colors,
  P01(S)+P20(S)−g0(S) ≥ P01(H)+P20(L)+C.
Recall its elementary mechanism: every global ordinary0 output rank jump that moves strictly earlier from its H-local threshold lands at an L root y. That root has lower c and d than every H root in the former critical suffix, so it prepends to an ordinary1 longest suffix chain and adds one off-axis P01 unit. The exact number of displaced jumps is g0(H) minus the number of global H→H arcs. The dual ordinary0 input shifts to H add P20 units by appending to L ordinary2 prefixes. Adding removes one shared axis and leaves one exact extra unit per H→L arc. The whole proof uses only ordinary orders.

H has only ordinary colors0/1; the ending ordinary0 and starting ordinary1 rank pair at each shared c threshold is injective on roots and belongs to the raw P01(H) pair diagram. Hence P01(H)≥|H|. Similarly L has colors2/0 only, so P20(L)≥|L|. Substitution into section 3 gives J≥|H|+|L|+C=n+C.

## 5. Equivalence to the star condition; automatic one-universal fact

For any stock, raw E1/E2 compatibility contains the minimum-output row and maximum-input column, so its size is at least g1+g2−1. If g1,g2≥2 and equality holds, all other outputs are strictly greater in d than all other inputs, since any other overlap would add one raw pair. Choose a strict d cutoff between the maximum non-I2 input and minimum non-O1 output. More explicitly the maximum among E2 non-I2 input values is strictly below the minimum among E1 non-O1 output values. Any cut between them puts exactly one E1 output in L and exactly one E2 input in H, hence ordinary1 prefix rank1 and ordinary2 suffix rank1. This is exactly the separated hypothesis. The case of a height-one bank is an already solved all-loop class; the direct cut theorem still applies whenever the two nonempty blocks of its hypothesis exist. Here “nonanchor” means other than these particular extreme arcs, not necessarily a nonloop.

Finally the condition implies at least one of the outer universal loops actually exists. Inside L, d min coincides with max c (L has no ordinary1 pair), and inside H d max coincides with min a (H has no ordinary2 pair). If neither of these roots were the corresponding global universal, global c max would be an H root x and global a min an L root y. Then a_y<a_x,c_y<c_x,d_y<d_x, forbidden unanimity. Thus at least one of roles1,2 is universal. This fact was not used anywhere in the exact count proof; in particular the result extends the earlier two-universal version to the genuinely larger one-universal class.

## 6. Exact replay

Run node check.js and compare expected.json. The fixed control run comprises 2,350 actual or pure pair-consistent stocks, checking 57,171 raw adjacent compatible pairs for an actual K extension and checking K=J on all 1,090 stocks without a coherent rainbow. There are 855 separated stocks, including 450 genuine integer zero-sum stage-generic GP and 405 pure order stocks. They include 238 with exactly one universal, 536 with two and 81 with three. All satisfy the exact star, exact J=P01+P20−g0, and strengthened J≥n+C; 146 exhibit all three cross ordinary colors, and C totals 249. The retained actual fixture has only one universal, all three cross colors, n=10, J=17. The proof's larger general raw-pair-extension claim is also directly replayed on the stocks not separated; separated and nonseparated controls are kept separate.
