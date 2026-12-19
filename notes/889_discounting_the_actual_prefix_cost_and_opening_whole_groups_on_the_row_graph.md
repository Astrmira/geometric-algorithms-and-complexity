# 889　在实际前缀和整组开缝费用中扣掉删组所付的部分

2026-12-19 · [English proof](#english) · [前缀](847_a_cutting_bound_by_the_first_separator_seen_from_each_unaligned_end.md#main) · [整组开缝](857_cuttings_after_opening_contacts_supported_by_one_group_of_columns.md#rank) · [截断估计](887_breaking_the_remaining_cycles_with_a_truncated_cost_near_linear_in_group_size.md#main) · [实际行图](888_mapping_direct_contacts_of_the_actual_columns_to_true_banks.md#paths)

<a id="main"></a>

## 1　分给每道原蓝接触的量

在 782 的三维抽样上取 888 的分类。$N=r^2+m(r/n)^3$，$\Phi(x)=\log^4(1+x)$。用自然对数。对一条蓝接触 $a$，$d_a$ 数直接横穿，$l_a$ 数横侧横穿，单位长度 $|a|=1+d_a+l_a$。固定 $\epsilon>0$，写
$$
   D(z)=\mathcal A(z)(1+\log\mathcal A(z))^{1+\epsilon},
   \qquad
   B_a=\begin{cases}
          d_a/D(z_{g_a}) & a\in\mathcal D,\\
          0 & \text{其他}.
        \end{cases}
$$
即使一条接触有两头未对齐，$B_a$ 也只按整段定义一次。删组选择不影响接触本身。

**引理 1。** 有
$$
                         \mathbb E\sum_a B_a=O_\epsilon(N).        \tag{1}
$$

**证明。** 在 887 第 2 节将 $\mathcal A(z)^{1+\xi}$ 换成 $D(z)$。按 $2^j\le\mathcal A(z)<2^{j+1}$，分母至少为 $c_\epsilon 2^j(1+j)^{1+\epsilon}$。该档未截断的分子期望至多 $C(2^j u^2+m_R+\mathbb E[M_0\mid L,R])$。求和，用 888 式 (1)，并用 $\mathbb E(u^2+m_R+M_0)=O(N)$。$\square$

<a id="prefix"></a>

## 2　允许同时预切任意红接触

对每一头未对齐的原蓝端 $e$，记其所属接触为 $a(e)$。按照 847 在预切集 $F'$ 之前取前缀，长度 $g_e(F')$。下列 $K>0$ 为任意固定常数，$[x]_+=\max(x,0)$。

**定理 2。** 第 7 问的三维切割数满足
$$
 \boxed{ \tau\le C_{\epsilon,K}\left(N+\mathbb E\min_{F'}
      \left[\sum_{c\in F'}L(c)+
         \sum_e[\Phi(g_e(F'))-K B_{a(e)}]_+\right]\right).}       \tag{2}
$$
此外，写 $h_e,f_e$ 分别为该前缀内的直接和横侧横穿数。直接部分在 $\mathcal D$ 上的剩余项可统一限制为
$$
 [\Phi(h_e)-K B_{a(e)}]_+\le
             C_{\epsilon,K}\log^4(2+\mathcal A(z_{g_{a(e)}})).    \tag{3}
$$
若 $d_a\ge\mathcal A(z_{g_a})^{1+\delta}$，其中 $\delta>0$ 固定，取 $K=K_{\epsilon,\delta}$ 即可将本接触两头的直接部分都消掉。

**证明。** 同一 $B_a$ 至多用两次，故 (1) 与 847 给出 (2)。要分开两种横穿，只须用
$\Phi(h_e+f_e)\le8\Phi(h_e)+8\Phi(f_e)$，并可在 (2) 把 $K$ 换为 $8K$。

令 $z=z_{g_a}$。有 $h_e\le d_a$。对 $d_a\ge C_K D(z)^2$，用 $\Phi(x)\le C\sqrt x$ 得 $\Phi(h_e)\le K B_a$。其余用 $\log(1+C_K D(z)^2)=O_{\epsilon,K}(\log(2+\mathcal A(z)))$，得 (3)。更一般地，
$$
          \sup_{s\ge1}\ \sup_{x\ge s^{1+\delta}}
          \frac{\Phi(x)}x s(1+\log s)^{1+\epsilon}<\infty
$$
由固定次对数小于任意正次幂即得。取 $s=\mathcal A(z)$ 给出消去条件。$\square$

式 (3) 只扣除了删组对应的直接部分。所有横侧横穿仍另计，路径上的直接接触若未预切也仍有原费用。

<a id="opening"></a>

## 3　路径判据配合允许的开缝

另取蓝接触子集 $J$，每条都符合 851 的条件，恰横跨一整只极大列组。若在原行图去掉 $J$ 后每个分支环秩至多固定 $q$，则
$$
 \boxed{\displaystyle
       \tau\le C_{\epsilon,K}\left((1+q)N+
          \mathbb E\sum_{a\in J}[\Phi(d_a+l_a)-K B_a]_+\right).} \tag{4}
$$
所有选择都可在看到结果后作出。

**证明。** 用 857 式 (2)，$(1+\log|a|)^4\le8(1+\Phi(d_a+l_a))$。$|J|\le O(P)$，再用 (1)。$\square$

例如，以下三条若在两端几乎必然同时成立，就有目标阶。

* 取出所有不在 $\mathcal P$ 中的蓝接触，再取出若干 $\mathcal P$ 接触，使每条行的同一道蓝边至多剩一条接触。所有取出的接触均符合上述整组条件。
* 所取各接触的横侧横穿数有统一上界，所取 $\mathcal P$ 接触的直接横穿数也有统一上界。
* 所取 $\mathcal D$ 接触中，$d_a$ 或者有统一上界，或者满足第 2 节的消去条件。

确实，余图按 888 是森林。取出者的费用由 (3) 后的消去条件和接触总数给出。一个长接触即使横跨很多列、需要删去的接触数即使与周长同阶，也允许此例成立。

对实际一般输入，还不能保证取出的接触都能整组打开，也没有从真实交段的路径性推出同一蓝边的接触唯一。

<a id="english"></a>

## English proof

Use the classification of 888 on the actual surfaces of 782. Write $N=r^2+m(r/n)^3$, $\Phi(x)=\log^4(1+x)$, and $|a|=1+d_a+l_a$ for the unit length of a blue contact, split into its direct and auxiliary internal crossings. For fixed $\epsilon>0$ put
$$
 D(z)=\mathcal A(z)(1+\log\mathcal A(z))^{1+\epsilon},\qquad
 B_a=\begin{cases}
 d_a/D(z_{g_a}) & a\in\mathcal D,\\
 0&\text{otherwise}.
 \end{cases}
$$
Then $\mathbb E\sum_a B_a=O_\epsilon(N)$. Indeed in the bins of 887 §2 the denominator is at least $c_\epsilon 2^j(1+j)^{1+\epsilon}$ and the expected numerator conditional on $L,R$ is at most $C(2^j u^2+m_R+\mathbb E[M_0\mid L,R])$. Sum and use 888 (1) and $\mathbb E(u^2+m_R+M_0)=O(N)$.

For each unaligned end $e$ use the original prefix of 847 before the first red separator from $F'$, of length $g_e(F')$ on contact $a(e)$. Since a contact supplies at most two ends, 847 gives for every fixed $K>0$
$$
       \tau\le C_{\epsilon,K}\left(N+\mathbb E\min_{F'}
        \left[\sum_{c\in F'}L(c)+
                        \sum_e[\Phi(g_e(F'))-K B_{a(e)}]_+\right]\right).
$$
Split the prefix into $h_e$ direct and $f_e$ auxiliary crossings via $\Phi(h_e+f_e)\le8\Phi(h_e)+8\Phi(f_e)$, using $8K$ for the full discount. For $a=a(e)\in\mathcal D$ and $z=z_{g_a}$,
$$
          [\Phi(h_e)-K B_a]_+\le
                        C_{\epsilon,K}\log^4(2+\mathcal A(z)).
$$
For $d_a\ge C_K D(z)^2$ use $h_e\le d_a$ and $\Phi(x)\le C\sqrt{x}$. Otherwise take the logarithm of the threshold. For every fixed $\delta>0$ a constant $K_{\epsilon,\delta}$ makes the direct residual vanish whenever $d_a\ge\mathcal A(z)^{1+\delta}$. Indeed $s(1+\log s)^{1+\epsilon}\Phi(x)/x$ is bounded for $x\ge s^{1+\delta}$ and $s\ge1$. Auxiliary crossings and the retained paths have separate costs.

Alternatively, let $J$ be any blue contacts each spanning exactly one full column group as in 851. If the original row graph without $J$ has cycle rank at most $q$ per component, 857 (2), $|J|=O(P)$ and $(1+\log|a|)^4\le8(1+\Phi(d_a+l_a))$ give
$$
        \tau\le C_{\epsilon,K}\left((1+q)N+
                 \mathbb E\sum_{a\in J}[\Phi(d_a+l_a)-K B_a]_+\right).
$$
For instance take all contacts outside $\mathcal P$ and enough additional ones to leave at most one contact per blue side of each row. If all taken contacts satisfy the whole-group condition, the remaining row graph is a forest by 888. The target follows if the taken contacts have uniformly bounded auxiliary counts, their $\mathcal P$ members also have bounded direct counts, and each taken $\mathcal D$ member has either bounded direct count or the vanishing condition above. Neither admissibility of all openings nor uniqueness of retained contacts per side is automatic.
