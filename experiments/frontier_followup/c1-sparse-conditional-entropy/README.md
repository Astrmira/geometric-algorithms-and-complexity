# Sparse horizontal widening via conditional information

There is a sparse analogue of the dense-size hole budget which never charges unoccupied nominal space. Its hypothesis is local balance of the **pooled** horizontal refinements, not equal occupancy across layers. It allows completely missing branches, duplicate addresses, arbitrary vertical irregularity and a different scale at every target mass.

## Model and result

At level j=0,…,d a label carries a vertical j-bit word y and a horizontal (d−j)-bit word x. In counting prefixes pad x on the right with zeros to length d. Each of N labels may have arbitrary positive weight; total weight W. A scale-a query (0≤a≤d integer) gives d-bit horizontal and vertical words s,t and an arbitrary contiguous interval of levels. At the allowed levels take all labels with

    y=t[:j],     x[:l_j]=s[:l_j],       l_j=max(0,d−j−a).

Write τ(r,a) for the least number of labels hitting the tests of weight ≥r at this scale. Choose any function a(r) on positive dyadic r, not necessarily monotone or injective. Let D=d+1. Group consecutive levels in blocks of length L (last possibly shorter), 1≤L≤D.

**Local balance.** For each block [f,e], pool all labels there having the same shortest vertical prefix y[:f]. At each scale a, put b=l_e. For each nonempty pool restricted further to a single horizontal prefix z of length b, look at the horizontal extensions to lengths l_j for f≤j≤e. At each such length the positive extension masses in this pool have ratio at most C≥1. No lower bound on the number of positive extensions is imposed. In particular this holds at C=1 if each unsplit vertical pool has uniform pooled x law on an arbitrary affine binary subspace, by equal fibres of linear maps. Individual y nodes can still have holes, and different pools can have unrelated laws.

Then, for an absolute implied constant,

    Σ_{r=2^h, h∈ℤ} r τ(r,a(r)) ≤ O(W [ C D²/L + D C² 4^L L² ]).          (1)

In particular at bounded C and L=max(1,floor((log₂ D)/4)) this is O_C(W D²/log(2+D)). For unit weights and d=O(log N), no chosen scale per threshold can retain a positive fraction of the polynomial band at full logarithm. This includes N arbitrarily sparse compared with 2^d. We do **not** bound the cost of hitting the union of all shifts at the same threshold, or remove local balance.

## Defective nodes have bounded total weight across shifts

Fix the block and shortest vertical prefix. Draw a label proportionally to its weight in this pool. Let Y be its full vertical word including its length and X the padded horizontal word. At most 2^L choices of Y are possible. For each a compare the laws of X[b:l_f] conditioned on (X[:b],Y) and on X[:b] alone. The expected relative entropy in nats is the conditional mutual information. Over all a it sums to at most

    L I(Y; X) ≤ L² ln 2.

Indeed each successive bit's nonnegative chain-rule summand I(Y;X_i | X[:i−1]) occurs at most L times: for bit i≥1 the shifts satisfy d−e−i<a≤d−f−i. This includes b=0 and arbitrary padding.

Call the node (block,z,Y) defective at scale a if the two conditional laws have total variation distance greater than 1/(2C·2^L). By Pinsker, the sum over all a of the weights W_bad(a) of labels in defective nodes, summing also over the disjoint blocks and pools, is at most 2C²4^L L² W ln 2. On a nondefective node at level j, every one of the m positive pooled horizontal extensions of z to length l_j still occurs, with conditional probability at most 2C/m: each pooled atom originally has mass ≥1/(Cm), and taking a shorter prefix cannot increase total variation. This is why the pooled hypothesis, rather than a restriction on individual layers, suffices.

To cover ≥r/2 in defective hits at fixed a, take one label in every defective cell (j,y,x[:l_j]) of weight ≥r/(2D). A test uses at most D cells. Each cell of weight v pays Σ_{r≤2Dv} r≤4Dv over all dyadic r. Even paying for all scales gives at most 4D Σ_a W_bad(a) for this part of (1).

## Good nodes: rounding by vertical offsets

At fixed a work in each pool and coarse prefix z separately. For each nondefective node y of weight w_y after restriction to z, set v_y=2C w_y/m_y where m_y is the number of positive pooled extensions to l_j. Use v_y=0 elsewhere. Assign y the half-open interval of length v_y starting at the sum of v over its strict ancestors in the pool. Choose one offset uniform in [0,B), with B=r/(2 ceil(D/L)). Mark every interval meeting that offset modulo B. At each marked node take a representative on **every** positive horizontal extension. Expected cost is at most Σ_y m_y v_y/B≤2C W_pool,z/B.

For a test at this z, the pooled prefixes of s of length l_j occur on a suffix of levels: their lengths decrease, and at the end z occurs. Before that suffix it has no hits at this z. Within it, each nondefective node on t contributes weight at most v_y and has an actual representative matching s if marked. Intersecting the suffix with the permitted levels leaves a contiguous interval. The corresponding vertical intervals concatenate along t, ignoring zero-length pieces. If nondefective hits in this group have weight ≥B, their concatenated interval contains a lattice point for **every offset**. This proves correctness without a union bound. At least r/2 good weight gives such a group. Summing over the disjoint pools and choosing offsets of at most mean cost gives O(C WD/(Lr)).

## Integrating real weights

The number of dyadic thresholds may be unbounded. First merge repetitions of the same complete address and level into a single weight, which preserves the model exactly. There are then at most D·2^d labels. For r≤W/(D·2^d) simply buy all these representatives: the integrated cost is ≤2W. Above W no test is heavy, leaving O(D) relevant thresholds. Applying the good-node estimate at the one chosen scale per threshold and adding the defective charges proves (1).
