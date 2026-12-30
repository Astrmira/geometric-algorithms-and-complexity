# Trimmed heterogeneous antichain cuts: an entropy-tail bound for all actual balls

This improves the heterogeneous antichain cut profile in c1_heterogeneous_antichain_hierarchy. The earlier record-minimum cut stops at a node as soon as it has any child smaller than the target scale, even if that child has negligible mass. The trimmed cut separates those small exceptions and continues down the rest of the tree. This yields a robust entropy-tail bound for **all actual three-dimensional balls** on the stated antichain-width class, not only designated complete-child witnesses. It includes trees with arbitrarily large worst child-mass ratios.

## 1. Adaptive trimmed cut and exact pointwise bound

Use the same arbitrary rooted partition hierarchy on $N$ actual distinct leaves, node masses $S_v$, and assume every antichain cut has partial width at most the fixed integer $p\ge1$ for actual ordinary open balls. Fix $B\ge2$ (real and possibly dependent on $N$), and for an integer threshold $r>2p$ set $t=r/(2p)>1$.

Starting at the root, stop a reached node as **good** if its mass is in $[t,Bt]$. If it is larger than $Bt$, descend into each child of mass at least $t$, and set aside each smaller child as a **bad** node without further descent. The root is at least $t$ and every reached node not set aside is at least $t$. This process partitions all leaves into a good/bad antichain cut. The mass $E_r(B)$ of the bad stock has the exact edge formula
\[
 E_r(B)=\sum_{e=(v,c):\,S_c<t,\ S_v>Bt} S_c. \tag{1}
\]
Indeed every edge with these inequalities is reached: its parent has mass greater than $Bt$, all its ancestors are larger still, and it cannot lie within any earlier set-aside child of mass below $t$. Conversely every set-aside child has the two displayed inequalities. These bad nodes are pairwise incomparable; the sum does not count any leaf twice. Good nodes all have mass in $[t,Bt]$.

Choose one actual representative from every good node and an ordinary-ball local net on that node's actual leaf stock at threshold $\lceil t\rceil$. There are at most $N/t$ good nodes. If an actual ball has at least $r/2$ hits among good leaves and avoids all good representatives, its hits lie in at most $p$ partial good nodes by the antichain width of the entire good/bad cut. Thus some good node has at least $r/(2p)=t$ hits, and its actual local net hits the ball. Standard three-dimensional ball net bounds, summed over the good nodes, give cost $O_p((N/r)(1+\ln B))$: their masses are at most $Bt$, and their total mass at most $N$. No claim is needed about a representative inside a partially met node.

Separately take an actual ordinary-ball net on the union of all bad leaves, at threshold $\lceil r/2\rceil$, when the bad stock is at least this large. Its cost is $O((E_r(B)/r)\ln(2+E_r(B)/r))$; when smaller use no label. A ball with at least $r$ actual hits has at least $r/2$ in one of the good and bad stocks, so is hit by their union. We have proved
\[
 \boxed{\quad
 \tau_r(P)\le C_p\,\frac Nr
   \left[1+\ln B+\frac{E_r(B)}N\ln\left(2+\frac{E_r(B)}r\right)\right].
                     \quad} \tag{2}
\]
For $r\le2p$ take all labels. This is a full actual-ball bound, with no assumption on the geometry within the bad set or its coupling to good clouds. The width hypothesis is used only on the good/bad cuts actually constructed.

## 2. Integrated tail entropy

Define the tail entropy of the tree at factor $B$ by
\[
 D(B)=\frac1N\sum_{e=(v,c)} S_c\,
                     \ln_+\!\left(\frac{S_v}{B S_c}\right).
\]
An edge of child size $w$ and parent size $S$ contributes its weight $w$ to (1) only for integers $r$ in $(2p w,2p S/B)$, further restricted to $r\le N$. Since the lower endpoint is integer, the decreasing harmonic sum over this interval is at most the integral from $2pw$ to $2pS/B$, whenever the interval is nonempty. Thus
\[
 \frac1N\sum_{r>2p}\frac{E_r(B)}r
 \le \frac1N\sum_e w_e\ln_+\frac{S_e}{B w_e}=D(B). \tag{3}
\]
This inequality uses no geometric facts. Summing (2) and bounding its bad logarithm by $\ln(2+N)$ gives
\[
 \boxed{\quad
 \frac1N\sum_{r=1}^N\tau_r(P)
  \le C_p\,\ln(2+N)\big[1+\ln B+D(B)\big].
                    \quad} \tag{4}
\]
The entropy $D(B)$ weights excess log mass ratios by the actual descendant label mass. It is zero if all child fractions are at least $1/B$, recovering the earlier balanced bound, but may be small when a few very small children are present.

For example put
\[
 M_2=\frac1N\sum_{e=(v,c)} S_c
                            \left(\ln\frac{S_v}{S_c}\right)^2.
\]
Since $(x-b)_+\le x^2/b$ for $x\ge0,b>0$, equation (4) with $b=\ln B\ge\ln2$ gives a bound $C_p\ln(2+N)(1+b+M_2/b)$. Choosing $b=\max(\ln2,\sqrt{M_2})$ yields
\[
 \frac1N\sum_{r=1}^N\tau_r(P)
     \le O_p\big(\ln(2+N)(1+\sqrt{M_2})\big). \tag{5}
\]
The first moment of the same edge log ratios is exactly $\ln N$, by the Shannon entropy telescope. The second moment is at most $(\ln N)^2$ but may be much smaller. In particular $M_2=o((\ln N)^2)$, uniformly on a class with fixed $p$, rules out the full logarithm throughout any fixed polynomial window $[N^a,N^b]$ and forces divergent C3 menu size against the free worst-cost integral. The quantitative comparison gives at least order $\ln N/(1+\sqrt{M_2})$ stocks when the denominator is a uniform class bound. More generally (4) is useful whenever one can choose $\ln B=o(\ln N)$ and $D(B)=o(\ln N)$. It can be stronger than (5) for specific trees.

## 3. Strict improvement over a record-minimum cut

Consider a root with one singleton child and one large balanced binary subtree, say of $2^h$ labels. The previous rule requiring *all* children to have mass at least $r/p$ stops at the root for every $r>p$, regardless of how balanced the rest of the tree is. Its worst child fraction is $1/N$, so the global maximum-ratio bound is also uninformative.

For the trimmed rule with $B=2$ and $r>2p$, the singleton is set aside at the oversized root; the other child is descended into, and all its internal child fractions are $1/2$. If a balanced node is oversized ($S>2t$), both its children have size greater than $t$, so no further bad nodes arise. Thus $E_r(2)=1$ whenever the root is oversized (and is zero if it is not), giving an actual $O_p(R)$ bound by (2) uniformly in the whole sample and threshold. In this tree antichain width can be realized by the genuine Hermite mixed-depth separation construction, including arbitrary finite strict local anchor banks. No presumption of one-dimensional carrier geometry is required.

This shows that (4) does not simply rephrase a largest branching factor or first record minimum. The mass-weighted entropy tail retains the effect of a tiny exception without making it the stopping scale for every other leaf. The unrestricted free-three-dimensional all-scales problem and highly nonhierarchical samples are untouched. In particular the arbitrary binary comb remains a valid width-one hierarchy for any actual geometry; its squared mass-ratio moment can be order $(\ln N)^2$, consistent with the worst free geometry.

The exact replay uses complete genuine ball traces on heterogeneous moment-curve stocks, with a singleton-plus-balanced exception tree and an arbitrary full-dimensional binary comb. It checks trimmed edge membership against explicit recursive cuts, actual leaf-net coverage for every threshold and tested $B$, and the harmonic bad-mass decomposition by exact rational sums. The physical mixed-depth realization for arbitrary local banks is a separate theorem and replay in c1_antichain_hermite_separation_realization.
