# Sigma two with precisely one universal loop: exclusion of a minimum counterexample

## Scope

Let S be a nonempty stage-generic pair-consistent three-order stock; E_r its genuine unit critical arc banks, g_r their sizes, J its count of two-sided witnessed overlapping triples, and sigma=J−Σg_r+2. Write I_r for the critical loop with globally maximal input and O_r for the one with globally minimal output. They agree iff role r has a universal loop.

Suppose sigma=2 and exactly one role has a universal loop. We prove that **either some bank is all loops or some single root deletion lowers an ordinary maximum-chain height**. Together with the earlier all-loop-role theorem and maximum-height preservation of any smallest counterexample, this excludes a minimum counterexample with sigma=2 and exactly one universal. This is not a claim that all such individual stocks satisfy J≥n independently of the still-unresolved universal-count branches. The proof uses only pair-consistency and true ranks.

## 1. One exceptional box, and the two inner-area possibilities

Rotate roles so role2 has the sole universal loop Q=I2=O2. Then I0≠O0, I1≠O1. The three extreme lines with every arc in their varying role are
   L0=(E0,I1,Q),    L1=(O0,E1,Q),    L2=(I0,O1,E2).
Their boxes are counted by the extreme-line proof: for each varying role take the maximal next-input root and the minimal preceding-output root as the two witnesses. The fixed third-stage outputs/inputs overlap by pair-consistency. Lines L0 and L1 intersect in one box, and L2 is disjoint from their union. Their union has Σg−1 boxes. Since sigma=2, J=Σg and exactly one counted box B lies outside the union.

At fixed h=Q, every overlap pair f=(u,v) in E0, g=(C,D) in E1 with v≤C extends to a genuine counted triple (f,g,Q). Indeed the lower corner is (a_min,v,D), upper (u,C,d_max). The output root of g is a source witness (its c≥C, d=D), and the input root of f a target witness (a=u,c≤v). All pairs with f=O0 or g=I1 occur. Call any remaining pair an inner pair; their number m is thus 1 if B's role2 arc is not Q, and 2 if B's role2 arc is Q, since (I0,O1) is always an inner pair on L2.

We will repeatedly use this crossing-rectangle fact. For an ordinary role-r chain, fix two other-role arcs raw active at every chain root. Each role-r critical arc in the rectangle spanning the chain (input threshold its first input, output threshold its last output) forms a counted box with those two arcs, using the chain's last root as lower source and first as upper target. The number of such arcs is at least the chain length. If two roots are ordinary comparable in role r, their active sets in either other role are nested by F-order and have at least one common arc.

## 2. The m=1 case: incompatible maximum-chain endpoint demands

If a bank is all loops, its earlier full count theorem gives J≥n. Otherwise both nonuniversal roles have at least two loops and at least one nonloop, hence g0,g1≥3. Indeed a sole F-maximal root would dominate every root in that F order and be universal, whereas the loops in a bank are exactly the F-maximal roots.

Assume maximum-chain heights survive every individual root deletion, as is necessary in a smallest counterexample. This entails at least two distinct possible last roots for a maximum ordinary chain in each role and at least two distinct possible first roots: deleting the sole endpoint would otherwise lower the height.

Take any last root y of a maximum role0 chain. Its spanning rectangle (first input, c_y) contains all g0 critical arcs, so every such arc has output≤c_y. If a nonanchor role1 arc g≠I1 had input≥c_y, that g would overlap every role0 arc. At the universal Q these yield at least g0−1≥2 inner pairs (all f except O0). This contradicts m=1. Therefore
   c_y > max {in(g): g∈E1, g≠I1}.
In particular I1 is the only possible active role1 arc, and since any root has an active arc it is active. Also I0 is active because its input is globally maximal and its output≤c_y.

Any two last roots of maximum ordinary0 chains cannot themselves be ordinarily comparable in role0, or append the larger one to a maximum chain ending at the smaller. They cannot be ordinarily comparable in role1 either: the high-c input suffix containing them has only I1 among available role1 critical arcs and hence rank one. Thus these last roots form an ordinary2 chain by pair consistency. There are at least two of them by height preservation. They all have I0,I1 active. The crossing-rectangle fact yields two distinct role2 arcs forming counted boxes with fixed (I0,I1). Since I1≠O1, this pair occurs in the extreme lines only at h=Q (line0). Necessarily the unique exceptional box B has its first two coordinates (I0,I1).

Now take any first root x of a maximum role1 chain. Its spanning rectangle contains all g1 critical arcs, so every role1 arc has input≥c_x. If a role0 arc f≠O0 had output≤c_x, it would overlap all g1 role1 arcs at Q, giving g1−1≥2 inner pairs. Thus
   c_x < min {out(f): f∈E0, f≠O0}.
Only O0 can be active in role0, so it is active. O1 is active since its output is globally minimal and its input≥c_x. Any two such first roots cannot be ordinarily comparable in role1 (prepend the smaller to a maximum chain starting at the larger), nor in role0 (their low-c output prefix has rank one). Hence they form an ordinary2 chain and there are at least two of them. With the common active pair (O0,O1) they give at least two distinct counted role2 arcs. The extreme lines provide only Q for this pair; because O0≠I0, line2 cannot provide another. The unique exceptional B must therefore have its first two coordinates (O0,O1). This is distinct from (I0,I1), a contradiction.

Consequently in m=1, if no bank is all loops, not all maximum heights survive single deletions. For context, the previously proved monotone two-sided rank-replacement argument shows in a smallest counterexample J=n−1 and all single deletions leave J unchanged; a drop of any ordinary maximum-chain rank loses a full-height fixed-other-pair bucket (take the two witnesses at the ends of an old maximum chain). The later bank and witness restrictions cannot increase J. Thus this impossibility of simultaneous height preservation excludes m=1 for a smallest counterexample.

## 3. The m=2 case: an inner-isolated arc forces a unique maximum-chain endpoint

Here B's role2 arc is Q. Every counted triple with h≠Q lies on line2, so its first two coordinates must be (I0,O1). Assuming again no bank is all loops, we have g0,g1≥3, giving at least two nonanchor f-arcs (all f≠O0) and at least two nonanchor g-arcs (all g≠I1).

Order the nonanchor f-arcs by increasing output v, and nonanchor g-arcs by decreasing input C. The inner compatibility relation v≤C is a Ferrers downset in the product of these linear orders. A downset of cardinality exactly two is a domino: its two cells share their f-coordinate or share their g-coordinate. In the former case there is some nonanchor f_0 with no inner neighbor; in the latter case there is some nonanchor g_0 with no inner neighbor. This uses both nonanchor bank sizes at least two. All inequalities are finite ordinal ones, including equality in the definition of compatibility.

If f_0 has no inner neighbor, then out(f_0)>in(g) for every g≠I1. At the last root y of a maximum role0 chain, all role0 arc outputs are ≤c_y, in particular out(f_0)≤c_y. Hence c_y is strictly above all nonanchor role1 inputs. By exactly the endpoint argument of Section 2, all such last roots have I0,I1 active; they form an ordinary2 chain (ordinary0 comparability would increase the maximum height, ordinary1 comparability contradicts the high-c suffix's rank one). Two distinct such roots would, by their crossing rectangle and actual endpoint witnesses, give at least two h-arcs at fixed (I0,I1), impossible: only h=Q occurs there, because a non-Q h must have pair (I0,O1). Therefore the maximum role0 chain has a unique possible last root, and deleting it strictly lowers g0.

Dually if g_0 has no inner neighbor, then in(g_0)<out(f) for every f≠O0. At the first root x of a maximum ordinary1 chain, c_x≤in(g_0), since its spanning rectangle contains all role1 critical arcs. Thus c_x is strictly below all nonanchor role0 outputs. As in Section 2, all such first roots have O0,O1 active and form an ordinary2 chain (ordinary1 comparability would increase the maximum height, ordinary0 comparability contradicts low-c prefix rank one). Two distinct first roots would give at least two h-arcs at fixed (O0,O1), whereas only Q occurs there. Therefore the maximum role1 chain has a unique possible first root, and deleting it strictly lowers g1.

This proves the m=2 exclusion without any rainbow-free hypothesis. Together with Section 2 both possibilities are resolved under the necessary minimum-counterexample hypotheses.

## 4. Explicit caution: the m=2 stock need not be rainbow-free

An additional precise observation for m=2 is useful, but cannot replace Section 3. For any ordinary role2 pair z→x (d_z<d_x,a_z<a_x,c_z>c_x), its common active role0 arcs are exactly x's active set (x F0-dominates z), and its common active role1 arcs exactly z's active set (z F1-dominates x). For each common pair, the crossing rectangle gives ≥2 counted h-arcs, so that pair must be (I0,O1). Thus active_role0(x)={I0}, active_role1(z)={O1}.

This excludes the directed triangle x→y ordinary0, y→z ordinary1, z→x ordinary2: the ordinary0 crossing rectangle contains I0 but excludes O0 (O0 inactive at x implies a_x>in(O0)), so its second arc f differs from both O0,I0 and out(f)≤c_y<c_z≤in(O1), giving inner pair (f,O1). The ordinary1 crossing rectangle contains O1 but excludes I1 (I1 inactive at z implies d_z<out(I1)), so its second arc g differs from I1,O1 and in(g)≥c_y>c_x≥out(I0), giving inner pair (I0,g). The two are distinct from each other and from (I0,O1), impossible with m=2.

The reversed cyclic color order x→y ordinary1, y→z ordinary0, z→x ordinary2 is genuinely possible. For example the actual strict-GP integer stock in (a,y), c=y−a,d=−y,
   (81160,12848), (14662,56894), (75581,46121), (13854,44250), (51234,66298)
has exactly one universal role, sigma=2, m=2 after cyclic rotation. Its rotated stage ranks with zero-based labels are
   a=[0,4,1,3,2], c=[4,1,2,3,0], d=[4,1,3,0,2].
The reverse rainbow has x=1,y=2,z=3; its respective color sequence is 1,0,2. The bank heights are (2,3,2), J=7, so this is not a count counterexample; one bank is all loops. All ten planar area determinants are nonzero. This is an explicit falsifier of an attempted unconditional rainbow-free reduction, and explains why the genuine proof above relies on the Ferrers domino and maximum-height preservation.

## 5. Replay

Run node check.js. It enumerates all normalized-first-order pair-consistent stocks for n=2..6, plus 12,000 bounded actual and abstract stocks, and filters exactly one universal and sigma=2. It verifies the inner-area distinction m=1/2, the exact endpoint thresholds and forced extra-box pairs in m=1, the inner-isolated arc and its unique endpoint in m=2, and absence of all-nonloop height-robust controls in both branches. It separately checks the singleton activity fact and both rainbow orientations in m=2, retaining the actual GP reversed-rainbow fixture. All rank and witness operations are exact. The analytic proof, not the finite checks, gives the arbitrary-n exclusion of a minimum counterexample.
