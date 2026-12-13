# 38jn　完整 2b 的定量否定与 Lean 证明对照

## 1　原问题与常数

给定 \(0<l<h<\infty\)。令 \(\mathcal E^\circ(l,h)\) 为水平半轴与竖直半轴之比严格在 \((l,h)\) 内、含原点为内点的轴平行开椭圆。用 \(\alpha(x)=\min\{d\ge1:A_d(3)\ge x\}\)，其中
\[
 A_1(j)=2j,\qquad A_{d+1}(1)=2,\qquad
 A_{d+1}(j+1)=A_d(A_{d+1}(j)).
\]

**定理。** 对每个 \(0<\varepsilon<1\)，存在互异点组成的非空有限集 \(P\subset\mathbb R^2\)，使每个 \(N\subseteq P\) 若命中全部满足 \(|P\cap E|>\varepsilon |P|\) 的 \(E\in\mathcal E^\circ(l,h)\)，则
\[
                  \boxed{\varepsilon |N|>\alpha(1/\varepsilon)/1\,600\,000.}          \tag{1}
\]
同一 \(P\) 适用于闭椭圆。把重范围判定改成 \(\ge\)、允许取桶端点或取消公共内点限制，结论均保持。任意固定 \(c>1\) 可取 \(l=1,h=c\) 得到 \(c\)-胖椭圆的下界。这里的常数为证明中的保守值。

独立的无界性结论对任意实数 \(C\) 和任意 \(\varepsilon_0>0\)，直接构造 \(0<\varepsilon<\min(1,\varepsilon_0)\) 和 \(P\)，使每张网都满足 \(\varepsilon |N|>C\)。因此**即便允许线性常数和起始门槛依赖预先固定的桶，完整 2b 仍为假**。主结论见 [Goal.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Goal.lean) 的 `full_two_b_false`。该负命题使用原有的 `StrongNetAtLeast`，范围是整个闭轴比区间 \([l,h]\) 中的开椭圆。较强的 (1) 见 [Quantitative.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Quantitative.lean) 的 `inverse_ackermann_lower`。

本篇给出与证明项一致的推导。三次式的几何不变量见 [38jl](38jl_recursive_realization_by_full_cubics.md)。[38jm](38jm_superlinear_strong_nets_in_every_ellipse_bucket.md) 给出另一套参数和抽样证明。这里把行度上限由 \(4^r\) 改为 \(2^r\)，直接估计二阶矩，从而无须对高负载顶点逐条删边。

## 2　递归实际需要的命题

取 \(r\ge0\)、端口宽度 \(m\ge1\)、冻结行度数上限 \(M\ge1\)。记端口数、列数、冻结行数为 \(s,L,n\)。只把冻结行视为实际数据点。每个字母的端口和该端口中的秩给出列与“端口 × 秩”的双射，因此 \(L=ms\)。列 \(i\) 对应行子集 \(E_i\)。

[Construction.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Construction.lean) 同时证明
\[
\begin{split}
 &s\ge2,\quad |E_i|=r,\quad d_x:=|\{i:x\in E_i\}|\le M,\\
 &|E_i\cap E_j|+\mathbf1_{\text{两列同端口}}\le1\quad (i\ne j),\\
 &Mn+2rM\le rL+2rMs,                                                   \tag{2}\\
 &s\le 2\ (r=0),\qquad s\le A_{r+1}(4m)\ (r\ge1).
\end{split}
\]
对每个 \(i\) 有全实轴三次式 \(P_i(x)=-c_ix^3-a_ix^2+b_ix-\kappa b_i^2\)，其中 \(b_i,\kappa>0,c_i\ge0\)。每个冻结行的正横标处，任一成员分数 \(P_i(x)/x^2\) 严格高于任一非成员，成员分数至少为 \(-2\)。

具体地，`Layout` 和 `Chart` 记录有限类型和同一张表上的全部比较。内表先实现，再用其实际等高值定出外表的秩比例，最后才对较小列长调用外层归纳。加入一列时，外部和内部截距律分别按 \(\kappa\delta D\)、\(\kappa\alpha\) 重标。所有行的横标与各端口保持倍数间距。外层旧行、内副本旧行、由外端口切出的新行在 [Freeze.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Freeze.lean) 中逐类处理，特别包括其它副本的非成员。

形式化只需按秩排序后每 \(M\) 项切一块。整除时允许附加一个空块，故每个长 \(f\) 的旧端口产生 \(b=\lfloor f/M\rfloor+1\) 行，\(Mb\le f+M\)。若内、外表的端口数为 \(f,g\)，列数为 \(a,gf\)，行数为 \(u,v\)，新表有 \(gf\) 个端口、\(gf+ga\) 列、\(v+gu+gb\) 行。新列长为 \(r+1\) 时，分别代入内表长 \(r+1\)、外表长 \(r\) 的 (2)，用 \(g\ge2\) 即得新表的 (2)。逐列同现只需注意两个外字母在新冻结行内的同现取代旧端口中的同现，故两种同现合计仍不超过一次。

形式化不使用冻结行的全序，也允许多个冻结行横标相同。每行都能从一个非空开区间选阈值。以该行所有非成员分数与 \(-3\) 的最大值为下端点，在该值与每一名成员分数之间取正余量即可。有限次选择可避开之前用过的全部阈值。于是 \((x,x^2 z)\) 是互异平面点，空行及全员行也适用。`Chart.polys` 同时保证全部假项严格在图上方。

## 3　一个只用二阶矩的半抽样引理

以下推导只用一般有限超图。设 \(r>0\)、\(M=2^r\)、\(n\ge24000\)，列大小恰为 \(r\)，两列公共点至多一个，行度至多 \(M\)，并满足
\[
                  Mn\le2rL.                                       \tag{3}
\]
对 (2) 取 \(m=2M\) 即得 (3)。\(r\ge24000\) 时任取一列知 \(n\ge r\)。写 \(X\) 为所有行。

**引理。** 存在非空的 \(R\subseteq X\)，使得
\[
  \forall S\subseteq R,\quad 100000|S|\le n\quad\Longrightarrow\quad
  \exists i,\quad E_i\cap S=\varnothing,\qquad 4|E_i\cap R|\ge r .       \tag{4}
\]
因此 \(\varepsilon n<r/4\) 保证严格重，而且网必须有多于 \(n/100000\) 个点。

令 \(T\) 等概率取遍 \(X\) 的全部子集，记
\[
 D_x(T)=\sum_{i:x\in E_i}\mathbf1_{E_i\cap T=\varnothing},
 \qquad w_x(T)=D_x(T)/32,\qquad
 G(w)=\sum_x(w_x-2w_x^2).
\]
每列以 \(1/M\) 的概率避开 \(T\)，不同两列同时避开的概率 \(2^{-|E_i\cup E_j|}\le 2/M^2\)。于是
\[
 \mathbb E\sum_xD_x=rL/M\ge n/2,\qquad
 \mathbb E D_x^2\le d_x/M+2d_x^2/M^2\le3.
\]
故 \(G(w)\le n\) 恒成立，且
\[
           \mathbb E G(w(T))\ge n/64-6n/1024\ge n/128.             \tag{5}
\]

令 \(\mathcal A\) 包含所有满足 \(100000|S|\le n\) 且存在 \(T\supseteq S\) 使 \(G(w(T))\ge n/256\) 的 \(S\)。**在抽取 \(R\) 之前**，为每个 \(S\in\mathcal A\) 固定一份这样的 \(T_S\)，令 \(w^S=w(T_S)\)。见证依赖 \(S\)；它对 \(R\) 的所有实现保持不变。对另一个等概率子集变量 \(R\)，定义
\[
      p_S(R)=\exp\left(\tfrac14\sum_x w_x^S-\sum_{x\in R}w_x^S\right).
\]
若 \(p_S(R)<1\)，展开两侧的点权之和，即得某条避开 \(T_S\) 的边含有多于 \(r/4\) 个保留点。它也避开 \(S\)。形式化只使用较弱的 (4)。

对 \(w\ge0\)，由 \(e^w\ge1+w\) 有 \(e^{-w}\le1/(1+w)\le1-w+w^2\)。所以
\[
 \frac{1+e^{-w}}2\le\exp\left(\frac{-w+w^2}2\right),\qquad
 \mathbb E_R p_S(R)\le e^{-G(w^S)/4}\le e^{-n/1024}.
\]
这是直接对幂集取平均后的有限乘积恒等式。再令 \(p(R)=\sum_{S\in\mathcal A}p_S(R)\)，用 \(e^{-12}\le 1/4096\)，有
\[
 \begin{aligned}
 \mathbb E p(R)
 &\le e^{(12/100000-1/1024)n}\sum_{S\subseteq X} e^{-12|S|}\\
 &\le \exp((12/100000-1/1024+1/4096)n)
 \le e^{-12}\le 1/4096.
 \end{aligned}
\]
若没有 \(R\) 同时满足 \(G(w(R))\ge n/256\) 及 \(p(R)<1\)，就对每个 \(R\) 有 \(G(w(R))\le n/256+n p(R)\)，与 (5) 矛盾。取这样的 \(R\)。每个小 \(S\subseteq R\) 都在 \(\mathcal A\) 内，成员资格可用 \(R\) 本身作证；用于指数估计的仍是预先固定的 \(T_S\)。由 \(p_S(R)\le p(R)<1\) 得 (4)。取 \(S=\varnothing\) 知 \(R\ne\varnothing\)。

[Half](../lean/analysis/EpsNetsAnalysis/TwoB/Half.lean)、[Moments](../lean/analysis/EpsNetsAnalysis/TwoB/Moments.lean)、[Tail](../lean/analysis/EpsNetsAnalysis/TwoB/Tail.lean)、[Sampling](../lean/analysis/EpsNetsAnalysis/TwoB/Sampling.lean) 逐项证明以上有限平均、二阶矩、指数和界与共同选择。

## 4　大小控制

端口数的上界同样只用两层归纳。\(r=0\) 和 \(m=1\) 均取两个端口。由 \(A_d(j)\ge2j\) 及递推，对 \(d\ge2\) 有 \(A_d(j+b)\ge 2^b A_d(j)\)，特别是 \(A_d(j)\ge2^j\)。

在列长 \(r+1\)、宽 \(w+1\) 的合并步骤，令 \(t=A_{r+2}(4w)\)，则内端口数 \(f\le t\)。若 \(r=0\)，外端口数 \(g=2\)，直接用加一倍增即可。否则 \(g\le A_{r+1}(4f)\)，且 \(t\ge8\)，所以
\[
   gf\le2^f A_{r+1}(4f)
       \le A_{r+1}(5f)
       \le A_{r+1}(A_{r+1}(t))
       = A_{r+2}(4w+2).
\]
用到了 \(5f\le5t\le2^t\)。故端口数确实满足 (2) 后的界。

恒等式 \(A_{d+1}(4)=A_d(A_d(4))\) 来自 \(A_{d+1}(2)=4\)。故 \(A_d(4)\ge 8\cdot 2^{d-1}\)，且 \(d\ge 2\) 时 \(A_{d+1}(4)\ge32A_d(4)\)，后者只需 \(A_d(4)\ge9\) 及五次倍增。取 \(m=2\cdot 2^r\)，则
\[
  s\le A_{r+1}(4m)\le A_{r+2}(4),
  \qquad
  32s\le A_{r+3}(4)=A_{r+4}(3).
\]
由 (3) 有 \(n\le4rs\)，所以
\[
                    8n\le r A_{r+4}(3).                        \tag{6}
\]
[Growth.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Growth.lean) 的 `ack k j` 等于 \(A_{k+1}(j)\)。从零起算的层号是此处唯一的下标偏移。`invAck_gt` 精确刻画了 \(k+1<\alpha(x)\) 与 \(A_{k+1}(3)<x\) 的等价性。

## 5　隔离副本，填满所有门槛

首先给每个三次式和每个行高同时减掉 \(x^3\)。所得 \(C\) 的常数系数与三次系数均严格为负。比例为 \(s>0\) 时放入
\[
      (x,y)\longmapsto(sx,s^2y),\qquad
      C\longmapsto C_s(X)=s^2 C(X/s).
\]
若 \(s<t\)，写 \(u=s/t\)。在 \(u=0\) 处延拓，下列三个不等式对所有点和列都严格成立，故对充分小的正 \(u\) 同时成立。
\[
 ux < x',\qquad C(ux)<u^2y,\qquad
 u^3 C(x/u)=u^3 c_0+u^2 x c_1+u x^2 c_2+x^3c_3 < uy .
\]
因此取几何级数的比例可使横标分离，且两方向的跨份关联均为假。[Copies.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Copies.lean) 证明任意 \(k\ge1\) 份的表仍满足 (4)，右侧列长仍为 \(r\)，左侧的 \(n\) 换为 \(kn\)。因为任一至多 \(kn/100000\) 的选集在某份中不超过 \(n/100000\)。

令 \(d=\alpha(1/\varepsilon)\)。若 \(d\ge24005\)，取 \(r=d-5\)。由 (6)，
\[
          8n/r\le A_{r+4}(3)<1/\varepsilon .
\]
取满足 \(k\varepsilon n>r/8\) 的最小正整数 \(k\)，则 \(k\varepsilon n\le r/8+\varepsilon n<r/4\)。任意网必须满足
\[
             \varepsilon|N|>\varepsilon kn/100000>r/800000
                         \ge d/1\,600\,000.                        \tag{7}
\]
若 \(d\le24004\)，取 \(k\ge1\) 使 \(1/4\le k\varepsilon<1\)。当 \(\varepsilon\ge1/4\) 取 \(k=1\)，其余情形取第一个使 \(k\varepsilon>1/4\) 的整数。在 \((j,0)\)，\(j=0,\ldots,k-1\)，用 \(1-(x-i)^2\) 的严格下图恰好选出第 \(i\) 点。所有单点均严格重，故 \(\varepsilon |N|\ge1/4>d/1\,600\,000\)。这个小参数分支允许多项式过非成员点；若需完全严格的坐标证书，可把常数 1 换成 \(1/2\)。

## 6　最后一次几何传递与逻辑核对

[Embedding.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Embedding.lean) 调用已有的 [三次下图嵌入定理](../lean/analysis/EpsNetsAnalysis/FatEllipsesUnconditional.lean#L825)，对整个有限表一次性保留全部真假项，输出互异点与内含原点、水平半轴比在 \([1,1+\eta]\) 内的轴平行开椭圆。取 \(b=(l+h)/2\)，\(\eta=(h-b)/(2b)>0\)，全体横坐标乘 \(b\)，则轴比在 \([b,(h+b)/2]\subset(l,h)\)。它是同一批欧氏平面点上的真实椭圆族。有限列只需作为全族的子族。

[Nonlinear.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Nonlinear.lean) 的 `Obstruction.transfer` 将任意原始网 \(N\) 通过点映射的单射性拉回 \(S\subseteq R\)，并保持基数。若 \(S\) 太小，则 (4) 指出一列，既是严格重列又无网点，矛盾。原点是所有椭圆的共同内点，允许在平面中自由增添网点时它便可命中全部见证列。这里从未将弱网下界代入原始网证明。

为处理闭椭圆，对给定开椭圆 \(E\) 在 \(P\cup\{0\}\) 中的所有内点，取其最大归一化半径平方 \(m<1\)。两半轴等比缩至原来的 \((1+m)/2\)，平方倍数在 \((m,1)\) 内。原内点仍严格在内，其余点严格在外。这个闭椭圆的轴比不变，原点仍在内部。由此 (1) 同时适用两种边界，且不要求输入处于一般位置。

直接否定线性界时无须 (6) 或副本。给定 \(C,\varepsilon_0\)，取 \(a=\min(\varepsilon_0/2,1/8)\)，选整数 \(r>\max(24000,100000 C/a)\)，取 \(\varepsilon=ar/n\)。则 \(0<\varepsilon<\varepsilon_0\)，\(\varepsilon n<r/4\)，且 \(\varepsilon|N|>ar/100000>C\)。`no_linear_strong_net` 采用此路线。

## 7　复核入口

在 `lean/analysis` 内使用项目固定的 Lean 4.36.0 工具链。第一个命令构建完整依赖，第二个打印定义、量词与公理，第三个从编译产物导出 49 条目标定理及其传递依赖，用随工具链提供的验证程序重放。

```powershell
lake build EpsNetsAnalysis.TwoB.All
lake env lean checks/TwoB.lean
lake env python -X utf8 checks/replay_two_b.py
```

[定义与公理检查](../lean/analysis/checks/TwoB.lean) 和 [导出重放程序](../lean/analysis/checks/replay_two_b.py) 使用单独的 [All.lean](../lean/analysis/EpsNetsAnalysis/TwoB/All.lean)，不改变主稿的形式化入口。两条[只用实数、有限集和椭圆方程写出的题面](../lean/analysis/EpsNetsAnalysis/TwoB/Question.lean)见 `question` 与 `counterexample`。另有六条主结果见 `Goal` 及其依赖，两条[对偶强网下界](38jo_transposed_tables_and_sharp_dual_nets.md)和五条[二重覆盖与包络下界](38jp_depth_two_pairs_and_real_envelopes.md)，五条[原始强网上界与匹配定理](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md)，七条[零宽、端点与极值定理](38jw_single_ratio_and_exact_finite_extrema.md)，六条[整数表示、反例与例证](38jx_integral_certificates_and_arbitrarily_narrow_buckets.md)，四条[局部几何实现](38jy_local_ellipses_and_exposed_convex_data.md)，五条[光滑弧结果](38jz_one_smooth_arc_for_all_thresholds.md)以及七条[固定弧的零点界与接触定理](38ka_analytic_arcs_and_infinite_order_contact.md)。本次构建通过，并已将同一份导出分别交给 `leanchecker`、`leanchecker-paranoid`、`lean4lean`、`nanoda_bin`、`con-leche`、`con-ron` 重放，均通过。允许的公理恰为 `propext`、`Classical.choice`、`Quot.sound`。公理和内核检查共同确认形式命题有证明；数学含义由第 1、6 节和实际定义逐项对照。[独立复核说明](../lean/analysis/checks/TwoB.md)给出了源码包的生成命令及定理入口。原始强网的匹配上界见 [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md)。本篇下界不包括零宽桶或允许选取任意位置的弱网。
