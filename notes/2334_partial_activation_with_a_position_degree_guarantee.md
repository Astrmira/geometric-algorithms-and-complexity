# 2334　预算不足以激活整表时，找到一个保住位置度数的部分

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2319](2319_row_activation_in_sparse_hereditary_incidence_graphs.md) · [有限核验](../experiments/handbook_20261223/number_field_ratios_partial_covers_and_rowwise_moments.py)

<a id="main"></a>

<a id="s1"></a>

## 1　行数和位置度的交换

给简单二部图，有 $m^{a+o(1)}$ 个位置和 $m^{j+o(1)}$ 条行，位置度 $m^{u+o(1)}$，行长 $m^{b+o(1)}$，$u,b>0$，$a+u=j+b$。使用 [2319](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s1) 的插值规则。任取 $0\le\kappa<j$，置
$$
                   d=u-\max(0,(j-\kappa)/2-b).                    \tag{1}
$$
假定 $d>0$。沿子列，从 $m^{\kappa+o(1)}$ 条种子行，在 $o(\ln m)$ 轮内可激活一批行，并在这些行及邻位置中找到一张子图，其中行长仍为 $m^{b+o(1)}$，位置度为 $m^{u'+o(1)}$，有 $u'\ge d$。这里不许把同一个位置复制后分别计数。结论不指定余行数，不需要关联上界。

<a id="s2"></a>

## 2　取出一个颜色

先任意将行分为 $m^{j-\kappa+o(1)}$ 组，每组至多 $m^{\kappa+o(1)}$ 条。用 [2319 第 2 节](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s2) 的两组合并、更新一次和覆盖选择。这次不先缩小原图。逐级覆盖数的对数极限有下确界 $0\le v\le j-\kappa$。按该节的慢速对角选择，本级与下一级的覆盖组数都是 $m^{v+o(1)}$，级数 $i=o(\ln m)$。因此每个本级组可由 $2^i m^{\kappa+o(1)}$ 条原行激活，轮数至多 $i$。删除后仍有 $m^{j+o(1)}$ 条行组成 $Y$，各分给一个本级颜色，任意两种颜色更新一次至多在 $Y$ 中给出 $m^{j-v+o(1)}$ 条行。$v=0$ 时这条上界直接用总行数。

按 [2319 第 3 节](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s3) 取 $m^{a+o(1)}$ 个位置 $P$，每个经过 $m^{u+o(1)}$ 条 $Y$ 行，看到 $m^{g+o(1)}$ 种不同颜色。若 $g>0$，该节重复色与异位置配对的证明不变，有
$$
                        v\ge2b+2g .
$$
如 $g=0$ 则直接保留。因此总有 $u-g\ge d$。

每个单色 $c$ 在 $Y$ 中的行数至多 $m^{j-v+o(1)}$，它在 $P$ 中的邻集 $P_c$ 满足 $\sum |P_c|=m^{a+g+o(1)}$。按 $|P_c|$ 和单色旗数分档，取总旗数最多的一档，该档承载 $m^{j+b+o(1)}$ 面旗。因单色旗数上界，这一档有 $m^{v+o(1)}$ 个颜色。取其中一个，在其内有
$$
       |P_c|\le m^{a+g-v+o(1)},\quad
       |Y_c|\le m^{j-v+o(1)},\quad e(P_c,Y_c)=m^{j+b-v+o(1)} .
$$
所以位置平均度至少为 $m^{u-g-o(1)}$。再按位置度分档，取旗数主幂不变的一档，其度数主幂必为某个 $u'\ge u-g$，否则以 $|P_c|$ 上界就算不到这些旗。两侧反复剥去小于初始平均度四分之一的顶点，得到所称子图。每一条所留行已由该颜色的原始种子在母图上激活。
