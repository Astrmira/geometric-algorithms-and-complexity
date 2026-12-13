# 38jo　转置同一张表，得到固定桶对偶强网的精确阶

[38jn](38jn_formal_proof_and_second_moment_for_full_2b.md) 解决的是选点命中查询。这一篇交换选取与查询两侧，输入为有限个互异椭圆，选其中若干个覆盖所有深点。两侧的下界增长率不同。

## 1　定理

设 \(0<l<h<\infty\) 预先固定。用 \(F_{\mathrm{dual}}(\varepsilon;l,h)\) 表示以下最坏值。对任意非空有限族 \(\mathcal F\) 的互异轴平行开椭圆，轴比在 \((l,h)\) 中，取覆盖每个深度至少 \(\varepsilon|\mathcal F|\) 的点所需的最少输入椭圆数，再对 \(\mathcal F\) 取上确界。则
\[
 \boxed{F_{\mathrm{dual}}(\varepsilon;l,h)
  =\Theta_{l,h}\left(\varepsilon^{-1}\log(2+\alpha(1/\varepsilon))\right).}       \tag{1}
\]
限制所有输入椭圆共含原点，(1) 仍成立，同样适用于严格重门槛。若只要求公共内点而不限制轴比，上界也成立，常数绝对。[38gl §2](38gl_cubic_chord_slopes_skin_locks_and_dual_log_alpha_nets.md) 已有对偶上界；此处补足真实椭圆的下界，并逐项核对上界适用条件。

**下界**已由 [Dual.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Dual.lean) 直接使用原有 `DualNetStrict`、`DualNetAtLeast` 定义证明。对 \(0<\varepsilon<1\)，某个共含原点的输入族使每张对偶网满足
\[
  \varepsilon |N|>\frac{\lfloor\log_2(2+\alpha(1/\varepsilon))\rfloor}{1\,600\,000}.
                                                                         \tag{2}
\]
**上界**是下面 §4 的书面推导，需要三阶 Davenport–Schinzel 界与浅层复杂度定理。这两项外部结果没有作为公理放入 Lean。

## 2　只取满行

写 \(s\) 为希望得到的对偶列长，\(s\ge24000\)。在 [38jn §2](38jn_formal_proof_and_second_moment_for_full_2b.md) 的三次表中取
\[
        r=2^s,\qquad M=s,\qquad m=4s^2 .
\]
记端口数为 \(f\)，原列数 \(L=mf\)，冻结行数为 \(n\)。令 \(d_x\) 为行 \(x\) 的度，\(H=|\{x:d_x=s\}|\)。由 \(0\le d_x\le s\) 的整数性有
\[
       (s+1)d_x\le s^2+s\mathbf1_{d_x=s}.
\]
将此式求和并代入 \(sn+2rs\le rL+2rsf\)，得到
\[
  (s+1)rL\le s^2n+sH\le srL+2s^2rf+sH,\qquad
                   rL\le 2sH.                                   \tag{3}
\]
最后一步用了 \(L=4s^2f\)。没有把不足 \(s\) 的短行扩成新邻接，也没有任意删去一行里的个别成员。

把原列作为 \(L\) 个顶点，只将满行的成员集作为对偶超边。每条对偶边恰有 \(s\) 个顶点，两条边至多共一个顶点，否则两条原列会共现两次。每个对偶顶点度至多 \(r=2^s\)，平均度由 (3) 至少为 \(r/2\)。于是完全满足 [38jn §3](38jn_formal_proof_and_second_moment_for_full_2b.md) 的半抽样引理。存在非空原列子集 \(R\)，它的每个大小至多 \(L/100000\) 的子集 \(S\) 都被某个满行避开，且该行至少关联 \(s/4\) 个 \(R\) 中的原列。

整个步骤保留原表的严格几何实现。尽管不同原列在只取满行后可能变成相同的列，**几何嵌入始终在删行前的整张表上进行**。两条原列在原表上各有 \(2^s\ge2\) 个成员，只能共现一次，所以整表的任意保迹实现都给出互异的椭圆。各副本的列也有非空且跨份不交的迹。这正是 [DualTable.lean](../lean/analysis/EpsNetsAnalysis/TwoB/DualTable.lean) 中 `Chart.replicate` 的单射结论。

## 3　换回任意门槛

由 \(s\ge5\)，有 \(1+2s\le2^s=r\)，故 \(2s^2\le2^r\)。按 [38jn §4](38jn_formal_proof_and_second_moment_for_full_2b.md) 的同一层级，
\[
       4m\le A_{r+1}(4),\qquad
       f\le A_{r+1}(4m)\le A_{r+2}(4).
\]
又 \(4+3+m\le A_{r+2}(4)\)，利用 \(8m\le 2^{3+m}\) 和倍增性得
\[
         8L\le A_{r+2}(4+3+m)\le A_{r+3}(4)=A_{r+4}(3).        \tag{4}
\]
两项计数 (3)、(4) 见 [Transpose.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Transpose.lean)。

置 \(D=\lfloor\log_2(2+\alpha(1/\varepsilon))\rfloor\)。当 \(D\ge24001\) 时取 \(s=D-1\)。因为 \(2r\le2+\alpha(1/\varepsilon)\) 且 \(r>6\)，有 \(r+4<\alpha(1/\varepsilon)\)。由 (4) 得 \(\varepsilon L<1/8\)。取满足 \(k\varepsilon L>s/8\) 的最小正整数 \(k\)，则 \(k\varepsilon L<s/4\)。

按 [38jn §5](38jn_formal_proof_and_second_moment_for_full_2b.md) 放置 \(k\) 份隔离的三次表，最后一次性嵌入椭圆。各份输入取同一 \(R\) 的副本，总共至多 \(kL\) 个椭圆。若选出至多 \(kL/100000\) 个，则至少有一份只选了至多 \(L/100000\) 个。该份给出一个未覆盖点，深度至少 \(s/4>\varepsilon kL\)，矛盾。因此 \(\varepsilon|N|>s/800000\ge D/1600000\)。小 \(D\) 情形用 [38jn §5](38jn_formal_proof_and_second_moment_for_full_2b.md) 的单点表，每列均有仅它覆盖的点，得到 \(\varepsilon |N|\ge1/4\)。这完成 (2)。

## 4　上界适用条件

在任意给定的有限输入上，每个实际出现的点覆盖型只选一名见证点。对于开椭圆，先微缩再一般位置扰动，保留所有见证点上的真假关系；有共同内点时把它也加入见证清单。原输入的每个覆盖型都在扰动后的输入中出现，任取子族也有这一性质。因此足以对一般位置估计对偶浅层复杂度。无需假设原点集或原椭圆族无切点。

* 若有公共内点，按 [38e §§1–2](38e_quadrant_union_bound.md) 切开极角圆，每个椭圆至多用五个标签。径长胜出标签不能有五项交替，否则至少四个交点落在同一闭偏心角象限。这与四个单位复根的乘积为 1 矛盾。用 [Nivasch 的三阶上界与相同的逆函数约定](https://arxiv.org/pdf/0807.0484#page=5)，得到每个 \(u\) 元子族的并集复杂度 \(O(u(1+\alpha(u)))\)。
* 一般位置的固定桶先归一到有限个 \(1\le a/b\le2\) 的桶。对一个归一桶，[37 §§1–2](37_fat_ellipse_union_and_strong_nets.md) 用四交点的尺度比较与公共内切盘，把每个四交对纳入至少一个共内点子族，所有子族大小之和为 \(O(u)\)。每个在全局并集上暴露的四交对顶点在所属局部并集上也暴露。由上一项和 [Pach–Sharir 的凸集并集界](https://doi.org/10.1007/PL00009424)，暴露的两交对顶点数至多为四交对顶点数的二倍加 \(6u-12\)（\(u\ge3\)）。于是一个归一桶有相同的世袭并集界。
* 对每个上述单族，边界都是 Jordan 曲线，一般位置的交点由两条边界确定。用 [Mustafa–Varadarajan，arXiv 版引理 47.1.7](https://arxiv.org/pdf/1702.03676#page=4) 得对偶浅层复杂度函数可取 \(C(2+\alpha(u))\)。这显然多项式有界。用[该版定理 47.4.5](https://arxiv.org/pdf/1702.03676#page=14) 得大小 \(O(\varepsilon^{-1}\log(2+\alpha(1/\varepsilon)))\) 的对偶强网。若使用严格重版本，以 \(\varepsilon/2\) 代入即可。
* 若固定桶被划成 \(B\) 个归一桶，则一个深点必在某桶内覆盖至少该桶对象数的 \(\varepsilon\) 比例。对每个非空桶以同一相对门槛取网，合并至多多付 \(B\) 倍。对 \([1/c,c]\) 可以取 \(B=\max(1,\lceil 2\log_2 c\rceil)\)。共含原点时第一项无需分桶。

## 5　对自由三次式的含义

保留三次表而不做真实椭圆代换，§§2–3 的证明不变。给定任意有限三次式族，反过来每个可实现的下图覆盖型取一个点，借助 [38jn §6](38jn_formal_proof_and_second_moment_for_full_2b.md) 的嵌入得到同一上界。不同多项式总能用两者取值之间的一个行点分辨，故可以令椭圆标签互异。因而完整三次式下图的对偶强网也有 (1) 的精确阶。

在 \(m\) 条曲线中，要求选出的原曲线上包络在全轴支配逐点第 \(k\) 大值，等价于覆盖所有深度至少 \(k\) 的严格下图查询点。若有一处未支配，在选中最高值和第 \(k\) 大值之间取纵标即可，反之亦然。若一条也未选则对非空需求立即失败。因此 [Target 2 的直接原曲线支配](38gm_three_crossing_dual_tightness_median_curvature_and_hermite_barriers.md) 的统一 \(O(m/k)\) 要求也不成立。这里的精确阶指对所有有限输入以相对门槛 \(\varepsilon\) 取最坏值，未对每一对单独固定的 \(m,k\) 断言同阶下界。
