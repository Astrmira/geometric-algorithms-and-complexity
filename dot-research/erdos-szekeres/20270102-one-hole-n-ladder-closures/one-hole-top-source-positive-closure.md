# Every positive top-source-row N hole: a reflected recovery and high-W delta=3 closure

This is the complete arbitrary-b high-W delta=3 subfamily with unique absent ordinary N outgoing type H=(B,k), 1<=k<=B. It treats positive non-diagonal k<B and top diagonal k=B separately where their rank-transport argument differs. The one-column case k=0 is outside this proof.

Use the genuine signed original sector notation B=b-1. In the only potentially nontrivial high-W delta=3 hybrid case there is one missing ordinary R height, d2=1; all other cases were already excluded by the full-ordinary-R or d2=0 theorem. Under overage at least three ordinary high columns are complete, hence at least two matched complete R heights.

Here every T_d exists. All Q_i=(i,1) exist unless k=1 and i=B. The potential negative edge T_B->T_(B-1) in that missing-Q_B case is also positive: the full T ladder is an ordinary cap because outgoing ordinary cup rank at T_d is at most one in N, and if this ahead-of-first-subsequent edge were negative, the strictly later witnessed T_(B-1)->T_(B-2) positive edge (B>=2) would make a C->B cup. In the present delta=3 overage b>=4 automatically (otherwise the number of possible complete columns under high W and strict gap already defeats overage). Thus the full N ladder is genuinely positive.

Every good T_d with d<B has maximal ordinary incoming cap B and original c=b, by localization. If T_B also attains this rank, all e_d fixed. Otherwise the same conclusion for d<B follows from the non-diagonal no-onecolumn-shift theorem when k<B. For k=B and B>=2, use the normal form: if any shift exists, it reaches e_(B-1)=B and the strict transport chain contains the horizontal step (B-1,0)->(B,0) immediately followed by vertical (B,0)->(B,1) (cover steps, positive target missing (B,B)). This is forbidden away from the diagonal. Thus all good d<B are fixed for every positive k in this top-row class, giving actual I_N(T_d)=(B,B-d) and h_P(T_d)<=d+1.

The high W strict-later-highest-gap theorem shows height h=B=b-1 is incomplete in the original stock, so matched-complete height B is immaterial. For every 1<=h<B, the actual original cap prefix construction works if a sufficiently ranked maximal N cap to T_h is available in the interval T_h<R_h<T_(h-1): use fixed I_P(T_h).second>=B-h and genuine h-edge positive tail through T_(h-1),...,T0 to rule out failed append by prescribed incomingcup2 edge concatenation. In the other order, T_(h-1) precedes R_h, the earlier localization provides source rank >=B-h even with the top-row missing source, its actual positive height <=h forces append (C append or a Bcup2 witness as previously). As usual T_h must precede R_h because the true B ladder from T_h has h edges, reverse-c forbids C from R_h into T_h, and nonwide R_h cannot prepend that full positive height.

It remains to locate fully ranked sources into T_h in the interval case.

## 1. T_B nonmaximal

Since there is no one-column shift, the absent D_N type is exactly (B,0): T_B maps positive and every other one-column type is fixed. Thus the unique missing incoming ideal in N is (B,0) (under complement-rotation).

For every 1<=h<B, write j=B-h∈[1,B-1]. The entire incoming canonical path

    (j,0),(j,1),...,(j,j),(j+1,j),...,(B,j)=I_N(T_h)

exists, since its only firstheight-B type is the final target and its secondheight j>0, while the vertical part has firstheight j<B. As proved in the incoming-grid source-recovery lemma, its actual incoming cup rank sequence 2 then 1 is nonincreasing, hence it is a genuine B-edge N cap into T_h with source original incoming edge rank at least j=B-h. All such matched complete h are excluded by the append argument. Height B is incomplete; height0 may be the sole remaining potential match. No assertion about a source of rank B to T0 is necessary in this case.

## 2. T_B maximal: original incoming missing slot and reflected detour

Now every one-column D_N is fixed including T_B. Let H'=(alpha,beta) be the unique missing D_N type. This is positive (beta>=1), with beta<=alpha<=B. The absent incoming ideal in N is

    H_in=(B-beta,B-alpha).

For any ordinary target h in 1,...,B-1, the incoming canonical path to I_N(T_h)=(B,B-h) described above can meet the absent type H_in only if alpha=h (horizontal segment at secondheight B-h) or beta=h (vertical segment at firstheight B-h). Every other matched complete h is therefore excluded directly. Height0 also causes no exception: its incoming canonical path is the entire vertical row (B,0),...,(B,B)=I_N(T0), because beta>=1 implies H_in.first<B, so this path exists. Its source incoming rank B and final edge incomingcup2 ensure it appends to the actual R0, if matched (R0 must follow T0 by its zero positive height and reverse original rank). Height B is incomplete regardless.

If alpha=B or alpha=beta, at most one relevant ordinary height in 1,...,B-1 is among the two exceptional gates, and nothing further is necessary. Otherwise 0<beta<alpha<B. Reflect the actual N stock by changing the sign of x, preserving y. This reverses vertex x-order and preserves true ordinary cap/cup classes: reverse a decreasing slope sequence and negate each slope, obtaining again a decreasing sequence (and analogously for cups). Thus the ordinary outgoing rank ideals of the reflected real stock equal the actual incoming rank ideals of the original. The reflected stock has its unique absent outgoing type

    (a*,k*)=(B-beta,B-alpha),     0<k*<a*<B.

Apply the genuine four-cell detour theorem, which holds for every actual positive interior non-diagonal hole independently of any signed-sector hypothesis. It gives one of the actual maximum caps in the reflected stock:

    A'_(k*) -> T'_(k*)   or   A'_(a*) -> T'_(a*),

where A' and T' are defined by reflected actual ordinary outgoing types (B,d) and (d,0). Let h=alpha in the first case (d=k*=B-alpha), or h=beta in the second case (d=a*=B-beta).

Translate the actual cap back by reversing its vertex order in the original stock. Its original terminal is the reflected source A'_d, which has original **incoming** type (B,d)=(B,B-h). Because the original one-column T_h incoming types are all fixed and injective, that actual label is exactly T_h. Its original source is the reflected terminal T'_d, which has original **incoming** type (d,0)=(B-h,0), hence true incoming ordinary edge rank B-h. This conclusion depends only on actual incoming rank; it does NOT require that this original source be the old outgoing label A_h, or that any top-source outgoing type be dual-fixed. In particular it remains valid if the original outgoing A_h slot was the absent one.

The translated cap is a real B-edge N cap into T_h, with the fully sufficient original source incoming rank. Thus at least one of the two exceptional heights alpha,beta is recovered, and at most one matched complete height can survive.

## 3. Closure of the stated subfamily

In both the nonmaximal and maximal cases of T_B, at most one matched complete R height remains, contradicting the required minimum two under high-W delta=3 overage. The full B ladder, fixed good ranks, reflected four-cell paths and actual append witnesses are sufficient; no external interweaving theorem or lowering of true convex maximum by a deletion was used.

Thus every positive top-source-row hole H=(B,k), 1<=k<=B, is excluded in this high-W delta=3 genuine geometry, including the top diagonal via the separate transport-turn no-shift step. The top one-column H=(B,0) is not included. Interior diagonal a>=2 and interior positive off-diagonal holes are covered by their separate proved packets. This result should not be extended to other anchor configurations or delta values.