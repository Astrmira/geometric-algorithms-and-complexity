# 834　先在旧曲面上做相反扫描，再沿两侧收回实际批次

2026-12-19 · [English proof](#english) · [两次扫描](812_opposite_scans_for_a_row_band_with_two_selected_witnesses.md#main) · [整宽子图](813_depth_of_every_subchord_in_the_new_rows_of_a_column_piece.md#main) · [短行矩](825_a_quadratic_account_for_rows_cut_at_selected_red_seams.md#sum) · [开切口的批次](826_a_cutting_bound_by_the_actual_load_on_a_feedback_set.md#height) · [横向延长](830_extending_every_rectangular_band_after_symmetric_horizontal_trimming.md#outside) · [端价](832_the_pure_mark_charge_from_an_enlarged_rectangle.md#main) · [单格](833_restoring_trimmed_singletons_and_the_middle_cutting.md#domain)

<a id="main"></a>

## 1　一次起步用在整个加宽矩形上

在 833 的 $S_s$ 上用 822。允许打开红接触集 $F$ 后取森林。$A_s(c),Q_s(c)$ 表示 825、824 按长子列、新中间部分和新余域计算的费用。这里下标 $s$ 仅记截短参数，以下写
$$
       \mathcal B_s=N+\mathbb E\sum_{c\in F}(A_s(c)+Q_s(c)).
$$
对全部非空批次 $E$，取 830 的 $E^+$，两头各加 $s$ 列，回到**开缝以前**的曲面。原来的两份子列见证在加宽矩形内或紧邻都有旧来源。令 $h=h_E$，$W_E^+$ 为各行在 $E^+$ 上真实屋面的最大闭接触权。$B_E^*$ 仍按 813 定义在未加宽的 $E$ 上。

**定理 1。** 在固定 $s,k$ 下，存在非负量 $Z_E$，使 $\mathbb E\sum_E e^{c Z_E}=O_{s,k}(N+\mathbb E\sum_{c\in F}|c|)$，且
$$
 B_E^*\le x_E+C\left(W_E^++\sqrt{hD_E}+D_E\right),\qquad
                           D_E=\log(2+h)+Z_E .                   \tag{1}
$$
并有
$$
            \mathbb E\sum_E\big((W_E^+)^2+(B_E^*)^{3/2}\big)
                                   =O_{s,k}(\mathcal B_s).       \tag{2}
$$

**证明。** 先将 812、813 用在 $E^+$ 上。所需的两次起步**都是旧记录的起步**。每份子列见证在 822 的批次中只出现常数次，旧来源只供 $O(1+s)$ 份。按 812 第 2 节逐起步计尾，不需要加宽后的批次彼此不交。若最初执行了固定纵向截短，按 820 第 5 节取同时成功的旧记录。按 826 第 2 节把最大行权单独写出，得
$$
          B_{E^+}^*\le C\left(W_E^++\sqrt{hD_E}+D_E\right).
$$

对高度范围在 $E$ 内的任一子区间 $I$，把 $E^+$ 上相应的图沿两道红侧拆回 $E$。在原宽度上，拆前到拆后所扫的闭层包含于 $Y_{E[I]}$，它又包含于 $Y_E$，因为子区间图接上外面的真屋面后仍凹。按 804 的红拆追溯，若实际接触不能回到拆前图，就遇到一条在 $Y_E$ 中的原边。原边均无纯标记。故 $B_E^*\le B_{E^+}^*+x_E$，得 (1)。这一步对实际输入逐标签成立。

<a id="copies"></a>

## 2　两头新增的单位从哪里收费

在每条旧极大行上，把所有被删单格各自留作一段，余下的行在 $F$ 处断开。所得正是单格段和长子列的森林行。其闭接触权平方加一的总和，按 833 和 825 具有至多
$$
                     O_{s,k}\left(N+\mathbb E\sum_{c\in F}A_s(c)\right)
$$
的期望。每条森林行至多给三份批次提供一个行段。每次将行段两头各加 $s$ 个旧单位，在这个段表中两向各至多越过 $s$ 处分界。故一份加宽行权由至多 $2s+1$ 份段权之和控制，每份段权只参加至多 $3(2s+1)$ 次。柯西不等式和按行求和给出 (2) 的第一项。这里允许许多批次借到同一旧行的不同部分。

按 831 的秩读法从任一端以秩 $h$ 得 $x_E\le Z'_q+C\log(2+h)$，记录有界重。故 822 式 (2) 对 $x_E$ 仍成立，图权用 832。由 826 式 (3) 的同一不等式，(1) 的 $3/2$ 次方至多
$$
            C'\left(1+x_E^2+(W_E^+)^2+h+Z_E^3\right).
$$
再用 $\mathbb E\sum_E h_E=O_{s,k}(N+\mathbb E\sum_{c\in F}|c|)$ 得 (2)。$\square$

加宽只用于估计。取体、交对计数及层的无交叠均在实际宽度上进行。没有在新开端点处无条件假定 782 的同时抽薄性质。

<a id="english"></a>

## English proof

Use the batches of 822 on $S_s$ from 833, allowing a red feedback set $F$. Write $A_s(c),Q_s(c)$ for the charges of 825 and 824 on the new columns and residual domain, and
$$
       \mathcal B_s=N+\mathbb E\sum_{c\in F}(A_s(c)+Q_s(c)).
$$
For each nonempty batch take $E^+$ from 830 using $s$ additional old columns at each end before opening. The two subcolumn witnesses give old sources inside or immediately adjacent to the extension. Put $h=h_E$ and let $W_E^+$ be the maximum closed contact weight of a true row on $E^+$. Keep $B_E^*$ on the actual width of $E$.

**Theorem 1.** For fixed $s,k$ there exist nonnegative $Z_E$ with $\mathbb E\sum_E e^{c Z_E}=O_{s,k}(N+\mathbb E\sum_{c\in F}|c|)$ and
$$
 B_E^*\le x_E+C\left(W_E^++\sqrt{hD_E}+D_E\right),\qquad
                           D_E=\log(2+h)+Z_E .                   \tag{1}
$$
Moreover
$$
            \mathbb E\sum_E\big((W_E^+)^2+(B_E^*)^{3/2}\big)
                                   =O_{s,k}(\mathcal B_s).       \tag{2}
$$

Apply 812 and 813 on $E^+$ using two old starts. Each subcolumn witness occurs a bounded number of times by 822, and an old source supplies $O(1+s)$ of them. Section 2 of 812 charges tails per start, allowing the enlarged batches to overlap. For a preliminary fixed vertical trim use Section 5 of 820. Keep the maximum row term separate as in Section 2 of 826. This yields
$$
          B_{E^+}^*\le C\left(W_E^++\sqrt{hD_E}+D_E\right).
$$

For any subinterval $I$ split its graph on $E^+$ along the red sides of $E$. On the original width the swept region is in $Y_{E[I]}\subseteq Y_E$, by concavity after adjoining the true roof outside the interval. By the red split argument of 804, every actual contact either reaches the original wide graph or has an edge in $Y_E$. Such edges have no pure marks. Thus $B_E^*\le B_{E^+}^*+x_E$, proving (1).

On each old maximal row keep each removed singleton as a separate piece and divide the remainder at $F$. These pieces are the singleton units and forest rows. The expected sum of one plus their squared contact weights is $O_{s,k}(N+\mathbb E\sum_{c\in F}A_s(c))$ by 833 and 825. Each forest row supplies at most three stretches to batches. Extending either end by $s$ old units crosses at most $s$ boundaries of this list. Hence each enlarged row weight is bounded by the sum of at most $2s+1$ piece weights, and each piece contributes at most $3(2s+1)$ times. Cauchy–Schwarz and summation give the first term of (2).

The rank reading of 831 from either end gives $x_E\le Z'_q+C\log(2+h)$ with bounded record multiplicity. This recovers (2) of 822 for edges, and 832 handles graph weights. Raising (1) to the power $3/2$ as in (3) of 826 costs at most
$$
            C'\left(1+x_E^2+(W_E^+)^2+h+Z_E^3\right).
$$
Use $\mathbb E\sum_E h_E=O_{s,k}(N+\mathbb E\sum_{c\in F}|c|)$ to obtain (2). $\square$

Extension is only an estimate. Cutting, pair counting and disjointness use the actual widths. No simultaneous thinning assertion at the new artificial endpoints is required.
