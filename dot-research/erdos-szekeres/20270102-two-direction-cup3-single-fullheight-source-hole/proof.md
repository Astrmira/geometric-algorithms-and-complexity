# Sharp bound with a unique full-first-column low source vacancy (second height at least 2)

This is the next full one-hole family. The ordinary low census misses exactly one type A_t=(b,t) with 2<=t<=b. It includes missing the full rectangle (t=b). The proof combines actual fullheight anchors and the paired-complete-column conflict. No claim is made yet for t=1.

## Statement

In the usual actual planar a=2,b,d<=1 sector with every convex subset of size <=K, K>=b+2, low S={c<=b+1}, and M=binomial(b+2,2), suppose |S|=M-1 and its sole absent ordinary outgoing ideal is (b,t), 2<=t<=b. Then

    |P| <= M+b(K-b-2).

## 1. Low row and available low prefixes

All L_d=(d,0), 0<=d<=b, and Q_d=(d,1), d>=1, are present (the missing second height is at least 2). Their forced B ladder L_b,...,L_0 is a cap of length b by the Q_d->L_d->L_{d-1} cup argument. Thus every L_d has actual Bheight >=d, and U=L_b has actual Bheight b.

For every d in 0,...,b-1 we have a low cap prefix of b edges ending L_d, as follows:
- for d>=1, d!=t, the canonical A_d=(b,d) path along first-column reduction and then second-column reduction is intact;
- for d=t<b, use the alternate A_{d+1} path along column d+1, then double-removal (d+1,d+1)->(d,d), then second-column reductions. Its b edges have nondecreasing cup ranks;
- for d=0 use the intact A_1 column path to(1,1) then(0,0), since A_1 is present.

All these actual prefixes avoid U and use no other one-column label except their endpoint. They show c(L_d)=b+1 for d<b. Thus these b labels are in the low maximum-caprank row R, and all are non-wide. The only potential further R label is U, since full-height incoming ordinary rank in the full stock forces the low outgoing ordinary type to be one-column by complementary rank separation. The actual height h_d>=d for d<b and all row heights are distinct.

For a present ordinary source A_l, put z_l=1 if t>l, and 0 otherwise. The present source chain A_b,...,A_l is an ordinary cap of length b-l-z_l. If its final source is actual wide, the incoming cap is all B. For every chosen prefix to d>=1 above,

    l+z_l <= d+1 <= h_d+1.                                 (1)

For d=0 and source A_1, the effective quantity l+z_l=2 can exceed h_0+1 if h_0=0; this is the sole lower-height exception in this source family. If instead use U as source of the full B ladder U,L_{b-1},...,L_0, its ordinary type has source index 0 and effective quantity 0+z_0=1; this alternative is usable whenever U itself is wide and not the avoided lower anchor.

Recall that any non-wide actual label of Bheight b is unique. If low, it has no ordinary outgoing cup2 (no C outgoing and no Bcup2), so must be one of the L_d. Any such fullheight non-wide low anchor precedes and is below every high label by the caprank/Bcap argument. Any high height-b anchor precedes and is below the final endpoint of every complete high column h<b (use its own B row, then no C outgoing).

Throughout use the actual anchor-insertion and paired-column arguments from one-low-Pb-hole-anchor-sharp.md and paired-complete-column-conflict.md. For clarity the anchor first-edge bound with missing sources is as follows: if source A_l before/below an actual non-wide height-b anchor W, then A_l is wide; its incoming B source chain has length b-l-z_l. The turn into the first edge of W's maximal Bcap must be cup, so the last incoming turn into A_l->W must be cap (otherwise four-point cup). Therefore the actual prescribed Bcap(A_l,W)<=l+z_l. As W can prepend to the final q's Bcap of height h, the inequality l+z_l<=h+1 forces A_l,W,q cup. If source is before W and above it, it is already a lower cup; if W is before source, it can prepend to the K cap because fullheight W has no C outgoing and is non-wide.

## 2. If U=L_b is non-wide

U is actual fullheight b, so uniquely supplies the low anchor regardless of whether its low caprank is b+1 or smaller. The chosen prefixes for d<b all avoid U.

For every d>=1, condition (1) gives anchor elimination of any complete high column matching L_d. The b low R labels other than possible U are therefore all matched and excluded except perhaps d0. More precisely if U is in R, all b+1 low heights are present; if U is not in R, the b labels L_d with d<b have distinct heights in 0,...,b-1 because U already occupies the unique non-wide b type. In either situation all h<b are matched by these L_d, and all but possibly the h of L_0 have their complete columns excluded. There is no high extra height b. At least b-1 high vacancies pay the one low deficiency, giving the desired bound.

## 3. If U is wide and a high fullheight V is present

A wide point cannot have c=b+1 (it has no C incoming, so an incoming Bcap of full length b would force cup turns into all B successors and preclude its Bcup2). Thus U is outside R, and R consists of precisely L_0,...,L_{b-1}. As high non-wide V already occupies height b, all their actual heights are exactly d.

For d>=1, use (1) and the high anchor V to eliminate every matching complete high column. For d0 use the alternative cap prefix given by the entire low B ladder U,L_{b-1},...,L_0, starting at U=A_0. This path avoids the high V; its source U is actually wide. The incoming ordinary source chain A_b,...,U skipping the sole absent A_t has length b-1 and is all B, so its effective index is 0+z_0=1=h_0+1. The same anchor lower-cup argument applies to V and eliminates complete height 0 too.

All b high columns have vacancies, paying the one low deficiency and the potential high extra label. This case is closed.

## 4. If U is wide and there is no actual non-wide height-b label anywhere

R consists precisely of L_d for d<b and gives actual heights h_d=d. No extra high height b is possible.

For matching high columns h>=1 choose the sources in section 1. For h=0 choose the alternative U=A_0 cap prefix by the true low B ladder, with known wide source and effective index1. All chosen source paths satisfy the paired-complete-column lemma's budget k+z_k<=h+1.

Consider two complete columns h<j. The chosen sources are in increasing index order except the possible collision h=t,j=t+1 (lower target uses alternate A_{t+1}, higher target uses canonical A_{t+1}). In that collision replace the higher prefix by the alternate path from A_{j+1} to L_j; its source is present (the sole missing A_t is lower), its effective index is j+1, and the path is intact. All lower/upper source inequalities now hold and the larger-source prefix avoids the smaller source (it contains no other first-height b label). The lower source is either A_k with k>=1 or the explicitly known wide U=A_0. Thus the exact pair lemma applies, forbidding two complete columns.

At most one high column is complete, and with no high extra height b this gives the required total.

## 5. If U is wide and a non-wide fullheight low R anchor W is present, with no high extra

Again R consists of b labels L_d with d<b. Their h_d are distinct, h_d>=d, that set of heights is {0,...,b} minus one height g in {0,...,b-1}, and the unique actual height-b label is W=L_{b-1}. Indeed a height-b point in R is first in its B row. Any non-wide height-b point outside R but in S would have no C outgoing and no Bcup2, so it would have a one-column ordinary low type, hence would be a present L_d; all L_d except wide U are in R. Thus these cases are exhaustive.

As an anchor W precedes all high labels (higher-rank label cannot C into low W and cannot B prepend to W Bcap b), and is below them (no C outgoing). For every low target L_d with d>=1 and h_d<b, the chosen prefix avoids W and condition (1) gives actual anchor elimination of its matching complete column.

Thus potential complete columns are only the absent low height g and possibly the actual h_0 of L_0. If g=0, low row heights start at 1, so h_0=1 and the source A_1 has effective index2<=h_0+1; the same anchor elimination applies to it. Then only the missing height0 may possibly be complete, enough.

Suppose g>=1. Then h_0=0, and the row height pattern is exactly

    h_d=d for d<g,       h_d=d+1 for d>=g.

It remains only to exclude simultaneous complete columns of heights 0 and g.

For height 0 use the cap from source s=U=A_0 along the actual B ladder to L_0 and then its complete C-tail. U is wide, and its effective source index1 satisfies the lower target's pair budget.

Let p be the **first high label** of the hypothetical complete height-g column (c(p)=b+2). There is an actual C predecessor of p in R: any realizing maximum cap of b+2 vertices ending p must end with a C edge (Bcap max b gives at most b+1 vertices), and removing p leaves a cap of b+1 vertices ending some low row label. We claim one can choose a C predecessor L_d with d<=g.

Indeed if such an existing predecessor has d<=g, done. If its d>g, then L_g is later and higher in the actual B row and has actual Bheight g+1. The high p cannot precede L_g: its edge to low L_g could not be C by caprank, and B would make the non-wide p prepend to L_g's Bcap and exceed its own height g. Thus L_g is before p, and is above the already known predecessor above p. Therefore L_g->p is C. (For g=b-1 no higher d exists among d<b, so the first case suffices.)

For this target d<=g, use its intact chosen cap prefix from A_l (l=max(d,1) or the alternate d+1 if d=t). We always have l+z_l<=g+1: for d>=1 this follows from (1)'s construction, and for d=0 the effective index2 is <=g+1 because g>=1. Append the actual high height-g C chain from p onward, creating a K-cap ending q_g. This cap does not include U because all these positive-index source paths exclude U=(b,0). The two complete columns 0<g now satisfy the exact pair lemma with sources U=A_0 and A_l (l>0), effective budgets 1 and <=g+1, and known wide lower source U.

Contradiction. Hence at most one complete high column remains in this final branch.

## 6. Count and scope

All branches with no high extra have at least b-1 high column vacancies; the branch with extra high V has b vacancies. Consequently the total is always <=M+b(K-b-2), after adding M-1 low labels.

The only fullheight source hole not covered here is A_1=(b,1). That hole also removes Q_b, can break the B ladder's first edge, and can block the A_1 prefix to L_0. It requires a separate argument. This proof treats all t>=2 including the top source A_b.
