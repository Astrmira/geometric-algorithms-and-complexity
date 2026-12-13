# 38ju　独占弦的梯度比较与首个顶点计数

本篇对应 [38js §§4–5](38js_sharp_primal_strong_nets_in_fixed_ellipse_buckets.md) 的跨组步骤。这里不给曲线相交数设一般位置条件，也不用平面图收缩或随机变量的独立性定理。所有样本计数均在有限集合中进行。

## 1　独占弦的尺度限制

**命题 1。** 设两枚轴平行椭圆 \(E,F\) 的半轴比 \(a/b\) 均在 \([1,2]\) 中，且 \(200a_E\le a_F\)。取 \(E\) 的两个内点严格位于 \(F\) 外，再取 \(F\) 的两个内点严格位于 \(E\) 外。各自以这两点连成线段，则两条线段的相对内部不交。每条线段的两端互异。

**证明。** 按 \(E\) 的中心与半轴作仿射归一化，得到单位圆与二次型
\[
                   Q(x)=A(x_1-c_1)^2+B(x_2-c_2)^2,
 \quad A=(a_E/a_F)^2,\quad B=(b_E/b_F)^2 .
\]
令 \(M=\max(A,B)\)。有 \(0<M\le1/10000\)，且 \(M/4\le A,B\le M\)。对任意单位向量 \(u\)，写 \(U=A u_1^2+B u_2^2\)。对单位向量 \(v\) 相应地写 \(V\)。关键恒等式是
\[
 U-V=(A-B)(u_1v_2+u_2v_1)(u_1v_2-u_2v_1),\qquad
 |U-V|\le2M|\det(u,v)|.                                         \tag{1}
\]

假定 \(z\) 位于两条线段内部。两对端点可写成 \(z+ru,z-su\) 和 \(z+tv,z-wv\)，其中 \(u,v\) 为单位向量，\(r,s,t,w>0\)。记
\[
  S=1-\|z\|^2,\quad T=1-Q(z),\quad f=2z,\quad g=\nabla Q(z).
\]
例如第一对端点处，圆的内点判定与椭圆的外点判定为
\[
 r f\cdot u+r^2<S,\quad -s f\cdot u+s^2<S,\qquad
 r g\cdot u+r^2U>T,\quad -s g\cdot u+s^2U>T.
\]
以 \(s,r\) 加权相加，除以 \(r+s\)，第二对端点同理，有
\[
           0<rs<S<tw,\qquad 0<twV<T<rsU<MS .
\]
特别地 \(S\le1,\ tw<4S\)，\(d=T/S\) 满足 \(0<d<M\)。

现在 \(|f\cdot u|,|f\cdot v|\le4\)。由 \(r^2-4r<S\le1\) 得 \(r\le5\)，同理 \(s\le5\)。又 \(S<4w+w^2\)。若 \(w\le1\)，则 \(tw<4S\le20w\)，故 \(t<20\)。若 \(w>1\)，则 \(t<4\)。交换两端得到 \(w\le20\)。

用两种判定相减，置 \(D=g-df\)。圆内的两端点使
\[
           rD\cdot u+r^2(U-d)>0,\qquad -sD\cdot u+s^2(U-d)>0.
\]
另一对端点得到方向 \(v\) 下的相反不等式。于是
\[
         U>d>V,\quad |D\cdot u|\le20(U-d),\quad |D\cdot v|\le20(d-V).
\]
由 (1) 已知 \(\det(u,v)\ne0\)。解出 \(D\) 的任一分量，分子绝对值至多 \(20(U-V)\)，故 \(|D_i|\le40M\)。小交角不会影响常数。重新加上 \(df\) 后 \(|g_i|\le42M\)。另一方面
\[
  M(1-M)\le M Q(z)
      \le 4 A^2(z_1-c_1)^2+4B^2(z_2-c_2)^2
      =\|g\|^2\le 2(42M)^2 ,
\]
与 \(M\le1/10000\) 矛盾。证明完毕。

对应 [ChordAxis](../lean/analysis/EpsNetsAnalysis/TwoB/ChordAxis.lean)、[ChordSide](../lean/analysis/EpsNetsAnalysis/TwoB/ChordSide.lean)、[ChordPoint](../lean/analysis/EpsNetsAnalysis/TwoB/ChordPoint.lean)、[ChordEllipse](../lean/analysis/EpsNetsAnalysis/TwoB/ChordEllipse.lean)。命题只控制严格独占弦。尺度阈值只为便于估计，未尝试优化。

## 2　不同标签间不交叉的线段

**命题 2。** 有限顶点集 \(Z\) 的横坐标两两不同。给定若干以 \(Z\) 为端点的非退化线段，每条线段带一个标签，同端点只留一条。任何线段内部不含顶点，端点互异的两线段若内部相交则标签相同。记 \(V_i\) 为标签 \(i\) 的端点集合，则
\[
                         \sum_i |V_i|\le14|Z|.                     \tag{2}
\]

**证明。** 将边从左向右定向。对每个源点 \(a\) 的每个向右标签选一条代表边。代表边的斜率互异，否则同端点出现两次，或近端点在较长线段内。按斜率递增次序，每两条相邻代表边形成一个角隙，记下边和上边标签为 \(i,j\)，必有 \(i\ne j\)。

向右延伸两条边的支撑直线。把角隙记在最早进入两直线之间闭区域的顶点 \(z\) 上。两条边的终点都是候选，所以 \(z\) 的横坐标不大于任一边的终点横坐标。再记录一位，区分 \(z\) 是否严格在下边之上。若否，\(z\) 必严格在上边之下。

考虑记在同一个 \(z\) 上且这一位相同的两个角隙。在 \(z\) 的横坐标处，任一角隙的下边都严格低于另一角隙的上边。故同一源点处它们只能是同一个角隙。若两源点不同，后一个源点 \(b\) 必在前一个角隙外，否则 \(z\) 并非最早。若 \(b\) 比前一个角隙的上边还高，则从 \(b\) 到 \(z\) 的横标之间，后一个下边与前一个上边交换上下次序，故在两者的相对内部相交。两边的终点必不同，因为两条仿射函数不能在交换严格次序之后又于公共终点相等。两源点也都在两终点之前。故这两条边的标签相同。若 \(b\) 比前一个角隙的下边还低，反向得到同样的结论。

所以记在同一顶点、同一位的任意两个不同角隙，其标签对 \((i,j),(k,l)\) 必满足 \(i=l\) 或 \(j=k\)。这也排除了两个角隙的标签对完全相同的情形，因为 \(i\ne j\)。这样的有序对至多三个。固定一对后，其他对必须以下边 \(j\) 开始或以上边 \(i\) 结束。两个不同的对若下边相同，就迫使其中一个上下标签相同，矛盾。上边相同的情形同理。故每个顶点每位至多收三个角隙。

向右标签数合计至多 \(6|Z|+|Z|\)，后一项支付每个源点的第一个标签。左右翻转再数一次，即得 (2)。只计同一位置上的不同标签，故同标签内任意多的交叉无需逐一计费。证明见 [SweepLine](../lean/analysis/EpsNetsAnalysis/TwoB/SweepLine.lean)、[SweepFan](../lean/analysis/EpsNetsAnalysis/TwoB/SweepFan.lean) 与 [SweepTable](../lean/analysis/EpsNetsAnalysis/TwoB/SweepTable.lean)。

## 3　抽行与重边费用

设各列 \(C_i\) 满足 \(k\le |C_i|<2k,\ k\ge2\)。列 \(i\) 的组标签为 \(g(i)\)，颜色取自大小为 \(J\) 的集合。任意一色内要求以下三条。

* 横标在整张点表上互异。
* 同列两点间的开线段上的任何输入点都属于该列。
* 若两列各取两个点，取自本列且都不属于另一列，所得两条弦的相对内部相交，则它们的组标签相同。

对任意子族 \(S\) 设 \(u_{ij}=|C_i\cap C_j|\)，\(d_x\) 为 \(S\) 中覆盖 \(x\) 的列数，\(p_x\) 为这些列代表的不同组数。若
\[
              \Gamma u_{ij}< k\qquad(i,j\in S,\ i\ne j),
\]
则
\[
     \boxed{\Gamma\sum_xp_x\le224\Gamma Jn+8\sum_x d_x^2.}          \tag{3}
\]

**证明。** 令 \(D=4k\)。取所有从 \(n\) 行到 \(\{0,\ldots,D-1\}\) 的映射，把原像为零的行集记为 \(Z\)。下文 \(\mathbb E\) 表示对这些有限映射等权平均。固定互异的 \(s\) 行同时落在 \(Z\) 中的比例为 \(D^{-s}\)，只用 \(s=1,2,3\)。这可逐行置换值来证明。固定了若干行上的值后，将尚未受限制的一行上的指定两个值互换，这给出两批映射之间的双射。

只保留与 \(Z\) 交于恰好两个点的列。以它们的两个点连线。令 \(T(Z)\) 为每个样本点上出现的不同组数的总和。对每个原有的点组关联 \((x,g)\)，任选该组中包含 \(x\) 的一列 \(C_i\)。对每个 \(y\in C_i\setminus\{x\}\)，恰取 \(x,y\) 而不取该列其他点的比例至少
\[
        D^{-2}-(|C_i|-2)D^{-3}\ge \tfrac12 D^{-2}.
\]
不同的 \(y\) 所给事件两两不交，且至少有 \(k/2\) 个选择。所以
\[
                    \sum_x p_x\le16D\,\mathbb E T(Z).              \tag{4}
\]

对于每种端点对，只留一列作为代表。此时按颜色分别使用命题 2。弦的内点不能是样本顶点，否则这列含有第三个样本点。四端点互异时，每条弦的端点都在另一列之外，故其交叉只能发生在同组。每一条删去的重边使 \(T(Z)\) 最多下降二。这条边与留下的代表列构成一个有序列对，交集中至少有两个样本点。指定一对不同列发生此事的比例至多 \(u_{ij}^2/D^2\)，用有序的两个共同点作并集估计即可。因此
\[
  \mathbb E T(Z)
     \le 14Jn/D + (2/D^2)\sum_{i\ne j}u_{ij}^2
     \le 14Jn/D + \frac{2k}{\Gamma D^2}\sum_xd_x^2 .
\]
最后一步用了 \(\sum_{i,j}u_{ij}=\sum_xd_x^2\)，形式证明中先乘 \(\Gamma\) 不作除法。与 (4) 合并即得 (3)。实现见 [SweepColors](../lean/analysis/EpsNetsAnalysis/TwoB/SweepColors.lean)、[SamplePins](../lean/analysis/EpsNetsAnalysis/TwoB/SamplePins.lean)、[SamplePair](../lean/analysis/EpsNetsAnalysis/TwoB/SamplePair.lean) 与 [SampleLoad](../lean/analysis/EpsNetsAnalysis/TwoB/SampleLoad.lean)。

## 4　常数的选择

在 [38jt §5](38jt_integer_reweighting_and_blocked_alternation_bounds.md) 的外层中，取
\[
                 A=64\cdot224(J+1),\qquad
                 \Gamma=64\cdot8\cdot160 A.
\]
一旦子族满足二阶矩界 \(\sum_x d_x^2\le160A^2 n\)，(3) 的两项分别至多为 \(\Gamma An/64\)，从而 \(32\sum_x p_x\le An\)。这正是该篇 (5) 的假设。这里的 \(D=4k\) 只用于抽行，和 38jt (6) 的标记交量门槛分母互不关联。
