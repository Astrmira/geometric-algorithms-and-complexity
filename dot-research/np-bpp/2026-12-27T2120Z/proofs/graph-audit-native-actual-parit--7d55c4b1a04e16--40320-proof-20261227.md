# Actual parity witness graph robust transfer and high-girth limitation

## 1. Positive conditional physical equality rounding certificate

Let A be the incidence matrix of an actual simple cubic balanced native inventory, with N physical rows and N material labels. Write Boolean material x for the selected-one word, legal when |x|<=N/3. Put D=|Ax+1 mod 2|, where the odd-chart condition is Ax=1 over GF(2). Equivalently this is the even-count row defect. Let n_j count actual rows with integer selected count j. Then n0>=n2+2n3 from total legal weight, D=n0+n2, and the true non-one row count n0+n2+n3 is at most 3D/2.

Suppose actual material labels are partitioned into classes, and each label v has a fixed Boolean offset o_v. For every within-class edge uv in a supplied graph, verify an actual physical row subset J_e whose GF(2) incidence sum equals e_u+e_v, and whose cardinality modulo two equals o_u XOR o_v. These are actual row identities, not externally supplied semantic labels. Assign each verified edge nonnegative rational weight w_e. Let C be the maximum over physical rows r of the total weight of witness edges with r in J_e. Assume every nontrivial class's graph has weighted edge expansion at least h>0: for all S of at most half its material vertices, cut weight >= h|S|. This is a conditional verified graph expansion premise; it may be replaced by an independently certified lower bound (e.g. via the combinatorial/spectral graph structure). No generic expansion is claimed.

For arbitrary Boolean x, its phase-adjusted bits are z_v=x_v XOR o_v. If the endpoints of e disagree, then the XOR of odd-parity defects on J_e is one, because the verified row identity gives

z_u XOR z_v = XOR_{r in J_e} (1+(Ax)_r mod2).

Thus every such edge is charged to at least one true even-count physical row in its witness. Summing nonnegative weights bounds the total disagreement edge weight by CD. In each class choose the majority z bit, making all phase-adjusted bits equal. The minority set has size at most half; its cut is exactly the disagreements. Hence the total number H of flipped physical materials satisfies H<=CD/h. Class singleton labels cost zero.

A material flip affects at most three actual rows. Consequently the coherent rounded word x' has at most (3/2+3C/h)D actual non-one rows. If exact optimum within the coherent class-word domain has true non-one count at least G, independent of a weight restriction, then every original legal x satisfies

D >= G/(3/2+3C/h).

For a coherent lower bound stated only with legal weight, one must account for weight change separately; do not implicitly assume the majority round retains |x'|<=N/3. This theorem therefore directly uses a coherent true-count lower valid on its full domain, or an independently verified weight-slack variant. It is an actual quantitative physical lower, but there is no generic small C/h or nonzero coherent G.

## 2. Strong congestion limitation on genuine high-girth inventories

Let g be Berge girth (half the incidence-graph girth). Every nonempty row subset J whose GF(2) incidence sum is supported on exactly two distinct materials contains an actual incidence cycle. To prove this, let r=|J|>0 and t be the number of material vertices incident to J. In the physical subgraph using the three incidences of each selected row, all touched material vertices except the two boundary ones have even degree and hence degree two (maximum degree three). The two exceptions have odd degree at least one. Thus 3r>=2(t-2)+2, or t<=(3r+2)/2. If the subgraph were a forest, its edge count would satisfy 3r<=r+t-1, or t>=2r+1. Combining yields r<=0, contradiction. Therefore a cycle exists, and it uses at least g distinct selected physical rows. Every pair-equality witness J_e above has length at least g.

Let n_* be the number of physical labels in nontrivial classes and W=sum_e w_e. Summing all witness weights over row incidences gives

CN >= sum_e w_e |J_e| >= g W.

Singleton cuts in every nontrivial class give weighted degree at least h at each vertex, so 2W>=h n_*. Consequently

C/h >= g n_*/(2N).

Whenever a positive fraction of labels lie in nontrivial classes and g grows, this particular per-edge XOR-witness congestion certificate cannot have a uniform constant C/h; it loses at least order g. This is not a theorem excluding actual robust class agreement by other arguments (e.g. simultaneous count-expansion of physical equality gadgets), not a fixed-gap lower and not a general solver lower.

The proof accommodates rational edge weights, parallel separate witnesses, different classes and arbitrary witness overlap, with every row charged by its actual multiplicity in the weighted witness bank. One can replace individual repeated edge witnesses by separate weighted edges without changing the conclusion.

## 3. Actual distance obstruction to general parity-chart repair

Transpose the same cycle argument. If two distinct physical rows r,s have identical full left-kernel readouts (same values in every vector of ker A^T), then the syndrome e_r+e_s is orthogonal to ker A^T, hence is an actual image vector Ay for some Boolean y. For any such y, its support's incident subgraph has selected material vertices degree three, all other touched row vertices even degree two except exactly r and s. It contains an incidence cycle by the same counting proof, so |y|>=g.

Thus any Boolean word with odd-chart defect syndrome exactly e_r+e_s has Hamming distance at least g from the odd chart: adding any correction to enter that chart requires a material subset with that syndrome. Such words exist since the all-one material word is odd-feasible for cubic rows. Their syndrome defect count is two. On growing-girth repeated-readout families there can be no constant Lipschitz repair guarantee dist(x,odd chart)<=K D for *all* Boolean words. This is an actual distance lower, stronger than the certificate-congestion bound for that specific purpose.

It is essential that this last conclusion says nothing about whether these D=2 words satisfy the legal weight bound. In particular it does not provide a counterexample to a legal-word-specific repair lemma or an upper on the promised NO gap.

## 4. Independent finite N40320 left-syndrome diagnostic

Use only the original fixed raw incidence inventory (SHA256 245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e). Transpose its actual row/material incidence, and reuse the existing exact sparse/dense GF(2) elimination for this transposed cubic matrix. This is a new left-space diagnostic, not a repeated exact solver and not a source parser. No source or target labels are read.

The transposed rank is 39872, dimension 448. Independently check every one of the 40320 original material incidences against the resulting left-space normals, and independently rank these normal dictionary rows as 448. Since the original physical rank has already been independently verified as 39872, the 448-dimensional left chart is complete. There are 1536 distinct nonzero row readouts and no zero readout. Multiplicity histogram: 1392 classes of size 24, 144 classes of size 48. There are exactly 546624 distinct same-class row pairs.

Therefore D=1 is impossible even for arbitrary Boolean words (no individual row unit vector is in the image), while each same-class row pair gives an actual admissible D=2 syndrome. The image's minimum nonzero Hamming weight is exactly two. This supplies no legal near word and no fixed-gap verdict. The prior exact NO certificate remains separate. Result `graph_nav40320_left_syndrome_result.json`; exact ranks, physical transpose checks, counts and raw hash recorded. No source labels or old solutions were accessed.

The diagnostic measured a finite actual linear stock only; its incidence-girth threshold is finite. The analytic girth distance and congestion conclusions apply to genuinely growing-girth families satisfying the corresponding repeated-readout or witness assumptions.
