# 2349　边上存向量，两端各自低秩，拆开顶点后整个连通分量低秩

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2326](2326_propagating_bounded_spans_along_incidence_walks.md) · [2345](2345_a_uniform_bound_for_interleaved_derivations_on_a_column.md) · [2346](2346_many_labels_have_a_common_bound_for_truncated_contact_spaces.md) · [2347](2347_differentiating_on_a_finite_table_with_two_fixed_endpoints.md) · [2348](2348_counting_constant_matrix_values_with_two_degree_budgets.md) · [有限核验](../experiments/handbook_20261223/two_sided_rank_contact_and_flag_derivations.py)

<a id="main"></a>

<a id="s1"></a>

## 1　全部边一起保留

给 $C,d$ 固定，$m\ge2$，至多 $m^C$ 条边的二部图，允许重边。每条边 $e$ 赋实向量 $v_e$，维数不限。对每个顶点，两侧都要求
$$
                \dim\langle v_e:e\ \text{与该顶点相接}\rangle\le d .
$$
同一个向量可在多条边上出现。

**定理。** 任给 $\delta>0$，可把边分成若干类，使每个顶点至多遇见 $m^\delta$ 类，每一类的所有向量共同张成至多 $K(C,d,\delta)$ 维。等价地，每个顶点至多拆成 $m^\delta$ 份，每条边分给两端各一份，拆后每个连通分量的全部边向量共同张成至多 $K$ 维。没有丢边，也不限制路径长度。

例如把 [2326](2326_propagating_bounded_spans_along_incidence_walks.md#s1) 每个位置的向量赋给它的全部边，就得到该问题的全分量版本。若每个位置有固定多个向量，先把它们拼起来，最后再拆回。这里还允许同一位置的各条边存不同向量。定理并未要求原连通图的总秩有界。

<a id="s2"></a>

## 2　先说明用哪些常数

可令 $d\ge1$。只需对充分大的 $m$ 证明，有界范围把 $K$ 增大到边数即可。取 $0<\eta<\delta/10$，下面先找出至少 $m^{-3\eta}$ 比例的边，在这批边上每个顶点至多遇见 $m^{2\eta}$ 类。所有上界对任意非空输入统一。

令 $S=\lfloor m^\alpha\rfloor,\ T=\lfloor m^\beta\rfloor$。选常数的次序如下。

1. 取 $\alpha>0$ 充分小，使 [2324](2324_finite_contact_pieces_for_affine_functions.md#s1) 在维数 $d$、次数 $S$ 所需片数至多 $m^{\eta/2}$，且 [2348](2348_counting_constant_matrix_values_with_two_degree_budgets.md#s3) 式 (3) 的 $(2S)^{c_d}$ 至多 $m^{\eta/2}$。
2. 用 [2346](2346_many_labels_have_a_common_bound_for_truncated_contact_spaces.md#s1) 的 $(C,a,\epsilon,\eta)=(C,d,\alpha,\eta)$ 取得维数界，加一得 $D$，供仿射空间改取线性张成。
3. 取 $\beta>0$ 充分小，使 [2348](2348_counting_constant_matrix_values_with_two_degree_budgets.md#s3) 的 $(2T)^{c_{d,D}}$ 至多 $m^{\eta/2}$。用 [2346](2346_many_labels_have_a_common_bound_for_truncated_contact_spaces.md#s1) 的 $(C,1,\beta,\eta)$ 取得维数界 $r$。
4. 取 $K=K(r,d)$ 如 [2345](2345_a_uniform_bound_for_interleaved_derivations_on_a_column.md#s1)，最后才取 $M=K+1$。

在原向量张成上取一般线性映射到 $\mathbb R^M$，写像为 $w_e$。由于只有有限多个子集，可使每个子集的像秩都是原秩与 $M$ 的较小者。因而任一类的像秩至多 $K$ 就够了。

<a id="s3"></a>

## 3　在每个顶点先划片

在全表 $w_e$ 上用第 2 步的引理，保留至少 $m^{-\eta}$ 比例的边为 $Y$，得到每边一个仿射空间 $U_e(Y,S)$。按 [2346](2346_many_labels_have_a_common_bound_for_truncated_contact_spaces.md#s3) 它的线性张成至多 $D$ 维，有固定种数的有理矩阵 $J(w)$ 给出基，次数 $O_{M,d}(S)$。每个矩阵允许补零到 $D$ 列。

在每个顶点的 $Y$ 边上按第 1 步划片。左端每片用一组共同的列基 $A$ 表示本片 $w$ 的线性张成，右端同样取 $B$，补零到 $d$ 列。这些列可以取自本片。由 [2346](2346_many_labels_have_a_common_bound_for_truncated_contact_spaces.md#s3) 式 (4)，对于每个标号
$$
          w\in\operatorname{col} A\cap\operatorname{col} B,\qquad
          \operatorname{col} A+\operatorname{col} B
                                      \subset\operatorname{col}J(w) .        \tag{1}
$$
右端的矩阵是该标号所用的某一种。以后的取子集都保留这些已经固定的列。

<a id="s4"></a>

## 4　把两端的基加到标号里

若所称正比例幂界失败，取一列反例 $m\to\infty$。在 $Y$ 上改用 $z=(w,A,B)$，按第 3 步的引理再保留至少 $m^{-\eta}$ 比例。因为这里用一阶截断，全体次数不超过 $T$ 的消失式的梯度在新表的每处张成至少 $q-r$ 维，$q=M(1+2d)$。

用 [2347](2347_differentiating_on_a_finite_table_with_two_fixed_endpoints.md#s1) 取子列和固定正比例，得到有理矩阵 $R(z)$。按 $R$ 的实际矩阵值给边分类。每一类的向量 $w$ 全落在同一个至多 $K$ 维的列空间中。

固定左端的一片。其 $A$ 不变，按 $J$ 的固定种数分别处理。由 (1) 可把 $B$ 写成 $J(w)y$。于是 [2348](2348_counting_constant_matrix_values_with_two_degree_budgets.md#s3) 控制本片遇见的类别数。计入第 1 步片数，每个左端遇见的类别至多
$$
                          O(1)\,m^{\eta/2}m^{\eta/2}m^{\eta/2}
                                   \le m^{2\eta}.
$$
右端交换 $A,B$。保留下来的边数至少为原边数的固定正比例乘 $m^{-2\eta}$，大于等于所需的 $m^{-3\eta}$ 比例。这与反例矛盾。子列上的固定常数允许依赖取到的子列，因结论已有严格的指数余量。

<a id="s5"></a>

## 5　清空余边

把选出并分好的边拿走，余下的边再用同一结论。至多
$$
                       1+\lceil (1+C\ln m)m^{3\eta}\rceil
$$
轮后已经没有余边，因为剩余比例每轮至多乘 $1-m^{-3\eta}$。不同轮的类分别编号，每个顶点遇见的类别至多 $O((1+\ln m)m^{5\eta})\le m^\delta$。按类别拆开两端就得到连通分量的说法。

整个论证使用实数上的精确低秩。若只知道一批近似线性组合，须先把所用的线性关系精确化，或另行证明有误差的版本。
