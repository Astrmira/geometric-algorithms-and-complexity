# 185　三维切割的尺度和及中等次数的截线

2026-12-16 · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md) · [三步切割](166_three_stage_cutting_with_ordered_vertical_gaps.md#transfer) · [支配集](183_dominating_segments_and_single_face_complexity.md#result) · [平面调和估计](184_harmonic_single_faces_and_all_visible_edges.md)

给同一份三维输入，把 $r$ 依次取为 $1,2,4,\ldots$。在这整串尺度上，超出手册预算固定倍数的部分，按 $r^2$ 归一后求和，至多为迭代对数的量级，还可以换成更慢的固定层函数。这比只在平均意义下控制切割数更强。它**允许个别尺度出现没有常数界的超额**。

<a id="main"></a>

## 1　全空间，所有二进尺度

对 $\mathbb R^3$ 中同一份 $n$ 张闭三角形 $S$，令 $m$ 为有公共点的无序三元组数，$\tau(S,r)$ 为手册规定的 $1/r$ 单形切割的最小大小。参数按 $r$ 写，冲突门槛是 $n/r$。用 $x_+=\max(x,0)$。令 $L_i$ 如[183 §1](183_dominating_segments_and_single_face_complexity.md#result)。

**定理 1。** 对每个固定 $i\ge1$、$\beta>1$，存在常数 $C_i,C'_{i,\beta}$。任取 $1\le r_1<\cdots<r_h\le R\le n$，相邻比至少 $\beta$，有
$$
 \boxed{\displaystyle
 \sum_{j=1}^h
 \left(\frac{\tau(S,r_j)}{r_j^2}
               -C_i\left(1+\frac{m r_j}{n^3}\right)\right)_+
 \le C'_{i,\beta} L_i(\lceil 2+R\rceil).}                    \tag{1}
$$
不同参数可用不同切割。无需共同细分或嵌套。

- 取 $i=2$、$R=n$。在**全部**二进尺度中，除至多 $O(1+\log^* n)$ 个外，每个都能用 $O(r^2+m(r/n)^3)$ 块。不满二倍的间隔也可用稍大尺度的切割。故至多需把这么多个二倍区间另作处理。
- 更精确地，左边括号中的超额至少为 $D>0$ 的尺度至多有 $C'_{i,\beta} L_i(\lceil 2+R\rceil)/D$ 个。
- 取 $i=1$ 已足以在从 $1$ 到 $n$ 的全部二进尺度上得到归一化超额的常数平均值。取 $i\ge2$，任意至少有 $L_i(\lceil 2+R\rceil)$ 项的窗口也有常数平均值。

不能从 (1) 直接读出 $r=n$ 时的紧界。[151 的重复标签论证](151_handbook47_cuttings_and_exact_subdivisions.md)要求在这样的单一门槛上也能做精确分割。

<a id="degree"></a>

## 2　对固定输入写出余项

先在一般位置固定一个公共竖直方向。每条原边 $e$ 各有一个竖直平面 $P_e$。在该平面内取其他标签的真截段，对穿过参考边 $e$ 的段按[184 §3](184_harmonic_single_faces_and_all_visible_edges.md#slit)开缝。记所有非空部分为 $\mathcal S_e$，每个其他标签至多两段。对 $s\in\mathcal S_e$，$d_{e,s}$ 是与这段相交的其他标签数，按开缝后的实际相交来数。所有这些整数在选择 $r$ 之前固定。共有至多 $6n^2$ 个位置 $(e,s)$。

记 $p=r/n$，$B=L_i(\lceil 2+R\rceil)$，$r\le R$。有
$$
 \frac{\tau(S,r)}{r^2}
 \le C_i\left(1+\frac{mr}{n^3}
    +\frac1{n^2}\sum_e\sum_{s\in\mathcal S_e}
       p d_{e,s}\exp\left(-\frac{p d_{e,s}}{2B}\right)\right).      \tag{2}
$$

**证明。** [166 式 (10)](166_three_stage_cutting_with_ordered_vertical_gaps.md#transfer)给出的三维费用是
$$
 O\left(r^2+mp^3+p\sum_e\mathbb E Z_e\right).
$$
由[162 的二维删样](162_sampled_slice_zones_and_false_supports.md#planar)，$\mathbb E Z_e$ 至多为抽样率 $p/2$ 时沿 $e$ 诸面总复杂度期望的常数倍，含固定外壁及梯形数的常数项。应用[184 式 (1)、(6)](184_harmonic_single_faces_and_all_visible_edges.md#single)，得
$$
 \mathbb E Z_e\le C_i\left(1+np+
             p\sum_{s\in\mathcal S_e}p d_{e,s}
                       \exp(-p d_{e,s}/(2B))\right).
$$
由于 $np\ge1$、$|E|=3n$、$r^2=n^2p^2$，代回即得 (2)。这里 $Z_e$ 中的二阶冲突矩已由减半后的面数控制，没有对三维的旧墙应用删样假设。

现在让 $p$ 取遍 $r_j/n$。每一个固定位置的最后一项在全部尺度上的和由[184 式 (3)](184_harmonic_single_faces_and_all_visible_edges.md#harmonic)至多为 $2\beta B/(\beta-1)$。对位置求和即得 (1)。

退化输入先按[151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general)作共同的一般扰动，使没有公共点的原三元组仍没有公共点。对有限多个门槛取共同子列，使各门槛采用的分割规模固定，再取极限。每个门槛的最优值至多是相应子列规模，原来的 $m$ 至少为扰动后的 $m$。因此 (1) 原样成立。对任意平行、共线退化输入，(2) 若要使用次数，须指定同一份一般逼近上的次数，不能任意打破并列。

<a id="window"></a>

## 3　一个指定门槛上的余项只用中等次数

在 (2) 中取 $R=r$，记 $x_s=p d_{e,s}$，固定 $A\ge1$，定义
$$
 \mathcal M_e=\{s\in\mathcal S_e:
                   A<x_s<8B\log(2+B)\}.
$$
这里 $\log$ 为自然对数。$x\le A$ 时最后一项有常数界，$x\ge 8B\log(2+B)$ 时也有绝对常数界，因为 $x e^{-x/(2B)}$ 已经下降。可再用只看中等次数内部相交的量，完全去掉它们和其他段之间的相交费用。

令 $J_e$ 为 $\mathcal M_e$ 内部的相交对数，$\mathcal A(r)=1+\alpha(\lceil r\rceil+2)$。则有
$$
 \boxed{\displaystyle
 \tau(S,r)\le C_{i,A}
  \left(r^2+mp^3+p^2\sum_e
     \min\{pJ_e,\ \mathcal A(r)|\mathcal M_e|\}\right).}      \tag{3}
$$

**证明。** 对 $e$ 使用同一份 $p/2$ 样本，以 $1/B$ 再独立标记标签，记全部标记段为 $D$。按以下四个排列使用[183 §4](183_dominating_segments_and_single_face_complexity.md#overlay)的固定次数单面合并。

1. $D$ 及触及 $D$ 的全部样本段。由[183 定理 1](183_dominating_segments_and_single_face_complexity.md#result)和[184 式 (2)](184_harmonic_single_faces_and_all_visible_edges.md#single)，期望 $O_i(np)$。
2. 剩下的 $x_s\le A$ 的段。用线段数和全部组内相交对数，期望 $O_A(np)$。
3. 剩下的 $x_s>A$ 且 $x_s\ge 8B\log(2+B)$ 的段。由 184 §1 的未标记邻居概率，按每段 $p x_s e^{-x_s/(2B)}$ 的常数倍计交点，合计 $O(np)$。
4. 剩下的 $\mathcal M_e$ 内的段。枚举组内相交的期望费用至多 $p^2 J_e$，另加 $O(p|\mathcal M_e|)$。也可用样本大小 $Y$ 的经典单面界 $O(Y(1+\alpha(Y+2)))$，期望 $O(p|\mathcal M_e|\mathcal A(r))$。具体地，先指定其中一段入样，其余标签独立，故条件下样本段数至多为 $2+2\operatorname{Bin}(n,p/2)$ 的随机支配。用 $\alpha(2u+2)\le\alpha(u+2)+O(1)$ 逐倍分段和一阶矩即得。此处对剩余子族的大小先用入样中等段的大小控制，不需要剩余事件独立。

第四项中的 $O(p|\mathcal M_e|)$ 在所有切片内已计入基础项。回到 §2 的三维公式即得 (3)。

**可以继续删去低度部分。** 在 $\mathcal M_e$ 的段交图中反复删掉当前度数至多 $a/p$ 的点，$a$ 为任意固定正数。被删标签按实际段计算，其诱导图有至多 $(a/p)|\mathcal M_e|$ 条边。把这些段另作第五组，期望组内相交费用为 $O_a(np)$。所以 (3) 中的 $J_e$ 及 $|\mathcal M_e|$ 可以同时换成剩下的核的相交对数及段数。若两半同标签，彼此不相交，故任一实际交点所需的两个标签仍独立。

<a id="inverse"></a>

## 4　对反例的限制

若三维题面失败，取[151 的稀疏序列](151_handbook47_cuttings_and_exact_subdivisions.md)，使 $m r\le n^3$ 且 $\tau(S,r)/r^2\to\infty$。可取一般位置。则每个预先固定的 $i,A,a$，每份输入任意选择的一般方向，都要在上述核内满足
$$
 \frac{\sum_e J_e^{\rm core}}{n^2(n/r)}\longrightarrow\infty,
 \qquad
 \frac{\mathcal A(r)\sum_e|\mathcal M_e^{\rm core}|}{n^2}
                  \longrightarrow\infty .
$$
核内最大度至多 $16(n/r) B\log(2+B)$，因每个邻居标签至多贡献两段。这里的限制可同[167 的截线分组](167_colored_slice_criterion_and_local_sums.md)联合使用。对剩余核做固定组数的分组后，仍须有足够多的同组相交，允许两两相交的一组用原来的区域界免费处理时需保留相应的未开缝条件。

(1) 和 (3) 分别限制可能出问题的尺度和同一尺度上的几何关系。它们没有证明这些核总能由新分割方法消除，也没有把要求延伸全部可见墙面的[163 下界](163_visible_edge_walls_and_segment_envelopes.md)变成一般切割下界。
