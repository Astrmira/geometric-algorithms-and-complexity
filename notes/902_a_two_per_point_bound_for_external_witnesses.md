# 902　指定点在集合外时，每个点至多付两份的集合族界

2026-12-19 · [English proof](#english) · [透镜相交](901_intersecting_directed_lenses_and_minimal_witnesses_in_a_monotone_drawing.md#witness) · [内侧入射](903_at_most_two_internal_witnesses_on_each_side_of_a_minimal_lens.md#main) · [六倍界](904_a_six_factor_packing_bound_for_deleting_arcs_to_unique_directed_paths.md#main)

<a id="main"></a>

## 1　有限集引理

给 $n$ 元集 $V$ 上一族**互异非空集** $\mathcal S$。给每只 $S$ 指定一点 $p(S)\in V\setminus S$。假设对所有有序对 $A,B\in\mathcal S$ 有
$$
   A\cap B\ne\varnothing,\quad A\not\subseteq B
                    \quad\Longrightarrow\quad p(B)\in A .        \tag{1}
$$

**引理 1。** 有 $|\mathcal S|\le 2(n-1)_+$。当 $n\ge1$ 时可以取到等号。

**证明。** $n\le1$ 或族空时直接成立。任选一只按包含极小的 $S$，取 $x\in S$，记 $p=p(S)$。任何其他含 $x$ 的集合均含 $p$，因为它与 $S$ 相交且不可能包含在 $S$ 中。指定点相同的两只不同集合必不交，否则在至少一个方向上用 (1) 就有矛盾。

删除 $S$，再删除指定点为 $x$ 且包含 $p$ 的集合，如有则至多一只。把底集和剩余各集合中的 $x$ 删掉，将剩余标记 $x$ 都改为 $p$。

* 含 $x$ 的剩余集合还含 $p$，不会变空。指定点仍在各自集合以外。
* 若有两只集合变成一样，则原为 $B$ 和 $B\cup\{x\}$，且 $p\in B$。由 (1) 在大集合对小集合的方向用一次，必有 $p(B)=x$。这只 $B$ 已删。
* 新表若有非空交且前者不含于后者，旧表也如此。因此旧的后者指定点在旧前者中。若刚好为 $x$，前者仍留有 $p$。从而 (1) 保留。

归纳即得所述界。等号例用一棵有 $n$ 片叶的有根满二叉树。取每个非根结点下的叶集，指定点任选兄弟子树的一片叶。两集合相交时必嵌套，任一严格包含本叶集的树上叶集都含所定点。这样的集合恰有 $2n-2$ 个。$\square$

<a id="exterior"></a>

## 2　外侧切口

用 901 的 $F,\mathcal M,W_e$，写 $q=|\mathcal M|$。

**定理 2。** 外侧入射总数至多 $2(q-1)_+$。

**证明。** 对每份外侧入射 $(e,M)$ 取
$$
           S_e=\{K\in\mathcal M:K\subseteq W_e\},\qquad p(S_e)=M .
$$
$S_e$ 非空且不含 $M$。每条边至多给一份外侧入射。

若 $S_e,S_f$ 相交，$W_e,W_f$ 就有公共内点。设 $(f,L)$ 为后一份入射。若 $L\notin S_e$，由 901 引理 2 及其推论，$W_e\subseteq W_f$，故 $S_e\subseteq S_f$。这正给出 (1)。若两集合相等，两端的指定点都在两集合之外，双向应用上面的推理得到 $W_e=W_f$。同一盘的边界不可能分别只遇 $e$ 和只遇 $f$。因此所有集合互异，由引理 1 得证。$\square$

引理 1 的等号例只说明有限集不等式的常数，未断言会在有向图中达到。

<a id="english"></a>

## English proof

Let $\mathcal S$ be a family of distinct nonempty subsets of an $n$-element ground set, each with a designated point $p(S)$ outside it. Suppose
$$
    A\cap B\ne\varnothing,\quad A\not\subseteq B
                   \quad\Longrightarrow\quad p(B)\in A .
$$
Then $|\mathcal S|\le2(n-1)_+$.

For $n\le1$ or an empty family this holds immediately. Choose an inclusion-minimal member $S$, a point $x\in S$, and let $p=p(S)$. Every other set containing $x$ contains $p$. Distinct sets with the same designated point are disjoint by applying the implication in a direction of noncontainment.

Remove $S$ and the at most one member containing $p$ with designated point $x$. Delete $x$ from the ground set and from the remaining members, replacing each remaining designation $x$ by $p$. The sets remain nonempty and designations stay outside. Two members becoming identical would formerly have been $B,B\cup\{x\}$ with $p\in B$. The implication forces $p(B)=x$, so $B$ was removed. A nonempty intersection and a failure of containment in the reduced family imply the same relations before the change. If the old designation was $x$, the containing member still contains $p$. Thus induction proves the bound. For equality take the leaf sets under all nonroot vertices of a full binary tree with $n\ge1$ leaves, designating a leaf in each sibling subtree. Any strictly larger member containing the given leaf set contains the designated leaf. There are $2n-2$ sets.

For an external incidence $(e,M)$ in 901 put $S_e=\{K\in\mathcal M:K\subseteq W_e\}$ and designate $M$. This is a nonempty set excluding its designation. There is at most one external incidence per edge. If $S_e,S_f$ intersect then the witnesses have common interior points. If the designation of the second set is missing from the first, 901 gives $W_e\subseteq W_f$ and hence $S_e\subseteq S_f$. This is the required implication. Equal sets would give equal witnesses by both directions, impossible since their boundary hits are different. Thus there are at most $2(|\mathcal M|-1)_+$ external incidences. The equality example pertains only to the set lemma. $\square$
