# 2217　只检验首尾及一个外推码，删坐标得到的费用可跨层相加

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1447](1447_products_of_translation_steps_with_unrestricted_intermediate_states.md) · [2103](2103_weighted_tail_witnesses_for_overlapping_shift_labels.md) · [2216](2216_resampling_implicit_positions_for_sparse_translation_tables.md) · [有限核验](../experiments/handbook_20261223/sparse_marker_copies_overlap_and_three_slot_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　对任意长的尾部统一计费

设 $C=(C_g,\ldots,C_1)$ 是多层步号，另有旁信息 $P_0$。每层在固定的 $N_i$ 个允许元组中取值，每个元组至多有 $s$ 个坐标。写
$$
 U=\sum_{i,j} x_{ij}(C_{ij}),\quad B=W-U,\quad F=W+U,\qquad
 Q(A\mid P)=rI(A;W\mid P)+(1-r)I(A;B\mid P),
$$
其中 $0<r<1$，$\mathcal E=-r\ln r-(1-r)\ln(1-r)$。各层可以任意相关，可把相邻层合并成一层，也可把单层的若干坐标并成一项。只需用**合并后**的表检验条件。记
$$
 d=H(W,C\mid F,P_0),\qquad
 \Delta=\sum_i\ln N_i-H(C\mid P_0).
$$
可指定任意层收费。把收费层从低到高另行编号为 $h=1,2,\ldots$，第 $h$ 个收费层若是原第 $i$ 层，令 $n_h=1+\ln N_i$。指定该层 $b_h\ge1$ 个坐标，每个删去后元组的不同投影数均至多
$$
                     N_i\exp(-c n_h^{3/4})                          \tag{1}
$$
其中 $c>0$ 固定。允许一个坐标就是整层。设
$$
 n_h\ge l_h\ge1,\qquad
              \sum_{h\ge1} h(1+\ln l_h)l_h^{-1/4}<\infty .         \tag{2}
$$
可取 $l_h=h^{10}$。对任意固定 $\epsilon>0$，有
$$
 \boxed{\displaystyle
 Q(C\mid P_0)\ge\mathcal E\sum_h b_h-O(1)-\epsilon(d+\Delta).}        \tag{3}
$$
常数依赖 $r,s,c,\epsilon$ 及 (2) 的级数尾界。没有要求各层之间的位置落进任何给定集合。

<a id="s2"></a>

## 2　为什么未收费层和后续层都不损害主项

令 $P_i=(P_0,C_g,\ldots,C_{i+1})$，$T_i=(C_{i-1},\ldots,C_1)$。写 $q_i=Q(C_i\mid P_i)$ 和 $D_i=\sum_{a\le i}q_a$。由链式法则 $D_i=Q(C_i,T_i\mid P_i)$。已知的位移并入尾部常量。给定 $P_i$ 后外推歧义至多为 $d$，而
$$
            \ln N_i-H(C_i\mid P_i,T_i)\le\Delta .
$$
最后一条可把其余各层的熵用相应 $\ln N_a$ 上界再相减得到。

在收费层 $h$ 取 [2216](2216_resampling_implicit_positions_for_sparse_translation_tables.md#s1) 的 $k=\lceil\sqrt{n_h}\rceil$ 和 $L=c n_h^{3/4}/9$。略去固定多个小 $h$ 后，有
$$
          q_i\ge b_h\mathcal E-
                   K(1+\ln l_h)l_h^{-1/4}(1+D_i+d+\Delta).           \tag{4}
$$
这一步用 $(1+\ln n)n^{-1/4}$ 在充分大处递减。

从低层向高层归纳。若 $D_i\ge\mathcal E\sum_{v\le h} b_v$，已达当前目标。否则 $D_i<s h\mathcal E$，将它代入 (4) 即可继续累加。未收费层只用 $q_i\ge0$。因 (2)，固定舍弃足够多个首层后，(4) 中 $d+\Delta$ 前系数之和可小于 $\epsilon$，其余误差总和有界。此前略过的层每层只损失有界量。由此得到 (3)。$\square$

若不能控制整个 $\Delta$，同一证明还可将它换成
$\max_{i\text{ 收费}}(\ln N_i-H(C_i\mid P_i,T_i))$。

<a id="s3"></a>

## 3　端点任意加权

设 $P_0$ 为空，$\mathcal R$ 是不同的 $(W,C)$ 的集合，令 $A=\prod_i N_i$。各 $F$ 至多有 $D_*$ 个原像，$\pi,\rho$ 是分别给两端的任意概率。由 (3)，
$$
       \frac1A\sum_{\mathcal R}\pi(W)^r\rho(B)^{1-r}
                \le K_\epsilon D_*^\epsilon
                         \exp\left(-\mathcal E\sum_h b_h\right).       \tag{5}
$$
确实有正和时以各项为权抽取记录。给定 $C$，$W$ 与 $B$ 等价。左端取负对数恰等于
$$
    \Delta+Q(C\mid\varnothing)+rD_{\rm KL}(\nu_W\Vert\pi)
                 +(1-r)D_{\rm KL}(\nu_B\Vert\rho).
$$
取 (3) 中的系数至多为 $\min(1,\epsilon)$，并用 $d\le\ln D_*$。这就给出 (5)。若在不同外推码上的原像数差异很大，还可在左端每条记录多乘其外推码原像数的 $-\epsilon$ 次幂，然后在右端去掉 $D_*^\epsilon$。此时负对数增加的是 $\epsilon$ 倍的平均对数原像数，正好上界 $\epsilon d$。

外推码单射时取均匀端点权，若两端各至多 $K,B_*$ 个值，就得到
$$
           |\mathcal R|\lesssim A K^r B_*^{1-r}
                         \exp\left(-\mathcal E\sum_h b_h\right).
$$
条件是最终的外推码单射。这里没有主张删去少数反向输出就能对每个单步的所有输入函数同时得到 [1447](1447_products_of_translation_steps_with_unrestricted_intermediate_states.md) 的算子范数结论。
