# A4: explicit three-cluster family with exact 3D fixed-K3 gap tending to 2

## Theorem and scope
For each integer m≥1 there is a true finite rational point stock of 6m distinct nonzero sites in R³, with source 0, all sites simultaneously candidates and targets, and strict coverage 2u·t>|u|². Its integer optimum is K=3 and its fractional unweighted set-cover optimum is exactly W=3m/(2m−1). Thus K/W=2−1/m and the 3D fixed-K3 gap supremum is at least 2. Every physical coverage score is nonzero. The construction is uniformly explicit, not a limiting formal set system. It strictly supersedes the previous rational finite lower examples 20/11, 24/13 and 138/71 for the asymptotic lower bound. It does **not** prove a universal upper bound of 2, nor a witness attaining gap exactly 2.

## 1. Affine three-cluster geometry
Use cyclic group indices i=0,1,2, centers c_0=(0,0), c_1=(1,0), c_2=(0,1), and vectors q_0=(1,−1), q_1=(1,2), q_2=(−2,−1). Let e_i be the rotation of q_i by +90°. Write h=1/(100m), t_j=jh for 0≤j<m, and core affine points
p_ij = c_i + t_j e_i + t_j² q_i.
These are 2D coordinates in the plane with axial coordinate X=1. For the test indexed (i,j) define
n_ij=q_i−2t_j e_i,
β_ij=n_ij·c_i−|q_i|²t_j²+|q_i|²h²/2.
The affine test includes p iff n_ij·p>β_ij.

For the same group, n_ij·p_ik−β_ij = |q_i|²[(t_k−t_j)²−h²/2]. Thus it omits precisely the one point j, strictly. At the three centers the linear order under q_i is previous group (i−1 mod 3), own group, next group (i+1 mod 3), with gaps exactly 1. Every coordinate of q_i,e_i has absolute value ≤2 and their ℓ¹ norm ≤3. Since 0≤t<1/100, |p−center|_∞≤0.0202, |n−q_i|_∞≤0.04, |n|_1≤3.08. The error in n·p−β relative to q_i·(c_other−c_i) is at most
0.04*2 + 3.08*0.0202 + 5*(0.01² + 0.01²/2) < 0.15 < 1.
All other-group signs persist strictly. Hence each test omits exactly the entire previous group and one point of its own group; it includes the m−1 other own-group points and all m next-group points.

Every two core points can be jointly omitted: if in one group, choose a test with that group as its previous group; if in two distinct groups, one is the cyclic previous group of the other, choose the test singularly omitting the specified point in the latter. Conversely, one point from each group hits every test.

## 2. All sites are actual, shared-role, rational
For p=(x,y) define core site
U(p) = 2(1,x/100,y/100)/(1+|p|²/10000).
For each test define outer site
V_ij = ((2−β_ij)/2, 50(n_ij)_x, 50(n_ij)_y).
These are rational. Core sites are distinct: inversion gives B=(1,x/100,y/100)/2, an injective affine map; all p points distinct by the nonzero tangent separation within groups and the ≥1 center separation versus perturbations <0.03. Outer sites distinct because n_ij is injective in j within each group and differs between classes (separation of q vectors exceeds perturbation). Core norms ≤2 while outer norms≥50√2, so groups are disjoint; all are nonzero.

A core U covers V iff 2B·V>1, since U=B/|B|². Exact substitution 2B·V−1=(n_ij·p−β_ij)/2 gives precisely the affine test. This is strict for all pairs.

All cores mutually cover. Indeed |p|<2 (coordinates have absolute value at most 1.0202). Therefore |U−(2,0,0)|<0.05: axial difference ≤8/10000, transverse norm <0.04. Then score 2U·U'−|U|²=|U'|²−|U−U'|²>(1.95)²−(0.1)²>0. No outer candidate covers any core: |V|≥50√2 and |U|≤2, so 2V·U−|V|²≤|V|(4−|V|)<0.

For outer sites of different classes, q_i·q_k≤−1. The difference n_i·n_k−q_i·q_k is bounded in absolute value by 2*(0.04*3)+2*0.04²<0.25, so n_i·n_k<−0.75. For the same class, by e_i⊥q_i and equal norms,
2n_ij·n_ik−|n_ij|² = |q_i|²(1+8t_jt_k−4t_j²)>1.
In all classes |n_ij|²≥|q_i|²≥2. At the own center the value n·c_i differs from q_i·c_i∈{0,1,−1} by ≤0.04; β adds absolute error ≤0.00075. Thus |β|<2, and axial coordinates α=(2−β)/2 lie in (0,2). The outer-to-outer score equals
2500(2n·n'−|n|²) + 2αα'−α².
The last term has absolute value <12. The score is strictly positive within a class, strictly negative between distinct classes. Consequently each outer candidate covers exactly the m outer sites in its own class and no other sites. All four types of physical comparisons are now completely specified, and all are strict.

## 3. Exact integral and fractional values
Any pair of core candidates misses some outer target by the affine argument. Two outer candidates miss all core targets. For a mixed pair with core in group g and outer in class i, the core is omitted by all tests of class g+1 and by its own indexed test in class g. These are two different classes. Choose one omitted test class different from i, whose outer target is not covered by the outer candidate. The mixed pair misses that target. This includes all repeated-candidate cases. One core from each group covers all cores and all outer targets; hence K=3.

The primal assigns weight 1/(2m−1) to every core, zero to every outer candidate. Each core target sees all 3m core candidates; each outer target sees exactly 2m−1 core candidates. All row loads ≥1. The dual assigns weight 1/(2m−1) to every outer target, zero to every core target. Every core candidate covers exactly 2m−1 outer targets (its entire incidence pattern), and every outer candidate covers exactly m outer targets. Both dual column loads ≤1, including m=1. Hence primal and dual have equal objective 3m/(2m−1), certifying exact W. The ratio follows.

## 4. Independent exact replay
The attached standalone JS uses normalized rational arithmetic for constructing all points and the affine tests, then an independently coded integer-coordinate scalar-product score to classify literal physical coverage. It checks signs against the combinatorial formula, all choices i≤j of the candidate pair for missed target, one actual triple, primal and dual loads. It tests m=1,2,3,4,5,8,16,32,64,100, totaling 1410 sites, 139455 affine signs, 557820 physical strict signs, 279615 pair failures, 1410 primal rows and 1410 dual columns. No floating point is used. Raw small-bank coordinates and row/column masks, missed-pair certificates, and all bank summaries are in attached JSON.

## 5. Further question
This makes the targeted fixed-K3 gap≥2 a theorem. Exactly 2 as supremum would require a universal W≥3/2 whenever K≥3 in arbitrary (not necessarily equal-radius) three-dimensional shared-site geometry. The existing planar K3 theorem W≥2 and equal-radius sphere W≥3/2 are distinct results and do not furnish that upper bound. The affine seed also supplies a lower example approaching 2/3 for strong two-point halfplane nets in the plane; no literature-novelty claim is made here.
