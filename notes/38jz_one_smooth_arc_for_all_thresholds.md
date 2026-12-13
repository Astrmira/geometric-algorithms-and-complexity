# 38jz　先固定一条光滑弧，再指定任意门槛

## 1　把数据的几何限制放在门槛之前

[38jy](38jy_local_ellipses_and_exposed_convex_data.md) 证明每个门槛的反例都能放在严格凸位置。这里证明，**一条预先固定的光滑弧可以同时承载所有门槛的反例**，甚至可以承载全部有限三次式判定表。

沿用 38jy 的函数
\[
 X(s)=\frac{1+2s-s^2}{1+s^2},\qquad
 Y(s)=\frac{1-2s-s^2}{1+s^2}.
\]

**定理 1。** 存在同一个 \(C^\infty\) 函数 \(F:\mathbb R\to\mathbb R\) 和 \(t_0>0\)，有 \(F(s)=0\) 对所有 \(s\le0\) 成立。对 \(u,v>0\)，写
\[
                 \gamma_{u,v}(s)=(u X(s),v(Y(s)+F(s))) .
\]
在 \([0,t_0]\) 上，它的第一坐标严格递增，第二坐标严格递减，曲率处处非零，作为横坐标的图像时严格凹。

给定 \(0<l<u/v<h\)，任意 \(\rho,\delta>0\) 和 \(0<\varepsilon<1\)，都有非空有限点集
\[
 P\subseteq\{\gamma_{u,v}(s):0<s<\min(\delta,t_0)\},\qquad
 \|p-(u,v)\|_\infty<\rho\quad(p\in P)
\]
满足 [38jy 定理 1](38jy_local_ellipses_and_exposed_convex_data.md) 的全部条件。特别地，任何 \(N\subseteq P\) 若
\[
                   1\,600\,000\,\varepsilon |N|\le\alpha(1/\varepsilon)
\]
就漏掉一枚轴比严格在 \((l,h)\) 内、含原点、对 \(P\) 严格重且无触边的闭椭圆。它的中心两坐标的绝对值与两条半轴相对 \(\sqrt 2\,u,\sqrt 2\,v\) 的绝对误差均小于 \(\rho\)。

固定 \(u,v\) 后，点的候选位置已完全固定。任意小的初始段都有效。同一条物理弧适用所有**内部含 \(u/v\)** 的桶。对其他桶可沿两坐标缩放曲线。不同门槛的点集可以不同。上界由 [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md) 给出，故在上述任何固定的弧段及局部查询族上仍有精确阶 \(\Theta_{l,h}(\varepsilon^{-1}\alpha(1/\varepsilon))\)。

## 2　把有限表放进一个任意小的正区间

对任意一张有限三次式表，先按 38jy 引理 2 严格化判定并使横标互异。再取充分大的 \(b\)，把 \(x_i\) 换成 \(x_i+b\)，每列 \(c\) 换成 \(c(\,\cdot-b)\)，使全部 \(x_i>0\)。所得表的每一项仍是严格比较。

先取 \(u=v=1\)，固定所需的正精度 \(\eta\)。可令轴比落在 \((1-\eta,1+\eta)\)，各数据点距 \((1,1)\) 及各查询参数距参考圆参数的坐标误差都小于 \(\eta\)。这里仅要求 \(\eta>0\)，下端点为零也没有影响。给定任意上端点 \(B>0\)，由 [38jy (5)–(6)](38jy_local_ellipses_and_exposed_convex_data.md)，可以选取 \(t>0\)，使
\[
         0<s_i=tx_i<\min(B,\eta)
\]
且对所有充分小的 \(r>0\)，同一张表均由
\[
                (X(s_i),Y(s_i)+r t^3 y_i)                       \tag{1}
\]
和相应的真实椭圆严格实现。点仍被正系数线性函数唯一暴露。此处横向位置 \(s_i\) 已经固定，不随 \(r\) 变化。

取 \(0<A<B\) 使得所有 \(s_i\in(A,B)\)。选一个在 \((A,B)\) 外恒零的光滑函数 \(g\)，满足 \(g(s_i)=t^3y_i\)。具体可为每个 \(s_i\) 选光滑截断函数，中心值为 1，支撑在不含其他样点且闭包在 \((A,B)\) 内的小区间，分别乘 \(t^3y_i\) 后相加。若没有数据行可取零函数。现在只要 \(F|_{(A,B)}=r g|_{(A,B)}\) 且 \(r>0\) 充分小，该表就能在给定参数区间内实现。这一点同时控制全部行和列，后续在别的区间改变 \(F\) 不会影响本表。

对应 [SmoothNodes](../lean/analysis/EpsNetsAnalysis/TwoB/SmoothNodes.lean) 的 `interpolate` 及 [SmoothPattern](../lean/analysis/EpsNetsAnalysis/TwoB/SmoothPattern.lean) 的 `positive_model`、`one_pattern`。

## 3　拼合并保持所有阶的光滑性

将行列分别编号后，有限二值表的集合可数。枚举每张表与每个 \(k\in\mathbb N\) 组成的对，指定精度 \(\eta_k=1/(k+1)\)。若这张表有三次式实现，只取其中一份作为上节的输入。没有实现的表不提要求。这样枚举的是所有有限真假模式，**无需枚举实参数，也无需把门槛取成有理数**。

从 \(B_0=1\) 开始，把第 \(n\) 项放在 \((B_{n+1},B_n)\)，其中 \(B_{n+1}=A\) 由上节选出。于是这些开区间两两不交。记第 \(n\) 个光滑函数为 \(g_n\)。它紧支撑，故每阶导数在全轴有界。选取足够小的 \(r_n>0\)，同时保持表中所有比较并满足
\[
        \sup_s |(r_n g_n)^{(j)}(s)|\le 2^{-n}
                      \qquad(0\le j\le n).
\]
定义
\[
                         F(s)=\sum_{n\ge0}r_n g_n(s).
\]
对每个固定阶数，只有有限个前项不受上述几何级数控制，其余导数级数一致收敛。逐阶求导得 \(F\in C^\infty\)。每个开区间内只有对应项可能非零，故此前各表保持原样。在 \(s\le0\) 上所有项均为零。光滑性还给出全部 \(F^{(j)}(0)=0\)。本论证不要求 \(B_n\) 有任何给定衰减速度。

形式证明 [SmoothGlue](../lean/analysis/EpsNetsAnalysis/TwoB/SmoothGlue.lean) 的 `assemble` 对一列局部要求直接使用上述拼合。[SmoothCode](../lean/analysis/EpsNetsAnalysis/TwoB/SmoothCode.lean) 只对行数、列数、布尔矩阵及精度编号作可数枚举。`coded_visit` 再把编号对应回原始有限类型。

## 4　从一条弧恢复所有尺度和门槛

对每张表先选充分小的 \(\eta=1/(k+1)\)，使
\[
 \eta<\delta,\quad u\eta<\rho,\quad v\eta<\rho,\quad
 lv<u(1-\eta),\qquad u(1+\eta)<hv .
\]
选中相应的区间后，把全部点和椭圆作同一对角变换 \((z,w)\mapsto(uz,vw)\)。轴比乘以 \(u/v\)，归一化半径平方不变。支撑线两系数分别除以 \(u,v\)，仍严格为正。由此得到 [SmoothScale](../lean/analysis/EpsNetsAnalysis/TwoB/SmoothScale.lean) 的 `represented.scale` 和 [SmoothCarrier](../lean/analysis/EpsNetsAnalysis/TwoB/SmoothCarrier.lean) 的 `smooth_patterns`。后者把曲线函数的存在量词放在所有表、所有桶及精度之前。

取 38jy §4 中的反例表，再像该节一样只保留指定的数据行，得到 `smooth_failure` 和 `smooth_lower`。图像单射、候选网的大小、重列的计数、所有假项对闭椭圆严格在外均保留。选择 \(s<\min(\delta,t_0)\) 只需把上面精度要求中的 \(\delta\) 换成该最小值。

## 5　曲率以及为什么必须注意“光滑”的含义

记 \(V=Y+F\)。由零点处各阶导数和圆的有理参数式，
\[
        X'(0)=2,\quad V'(0)=-2,\qquad X''(0)=V''(0)=-4 .
\]
因此 \(X'V''-X''V'=-16\) 在 0 处成立。在某个固定的 \([0,t_0]\) 上，\(X'>0,\ V'<0,\ X'V''-X''V'<0\) 同时成立。对角缩放使行列式乘 \(uv>0\)。作为横坐标的图像时，二阶导数为 \(uv(X'V''-X''V')/(uX')^3<0\)。见 [SmoothJet](../lean/analysis/EpsNetsAnalysis/TwoB/SmoothJet.lean) 的 `flat.all_zero` 和 [SmoothArc](../lean/analysis/EpsNetsAnalysis/TwoB/SmoothArc.lean) 的 `curved`、`arc_failure`。

在起点，这条弧与参考椭圆有无限阶接触。事实上，把参数弧代入参考椭圆的归一化方程，得到的函数在 \(s\le0\) 恒为零且全轴光滑。见 [CarrierSeparation](../lean/analysis/EpsNetsAnalysis/TwoB/CarrierSeparation.lean) 的 `reference_contact`。它同时证明 `separation`，即 \(F\) 在 0 处不实解析，任意短的正初始段都没有统一线性界。对应的解析上界与一般必要条件见 [38ka](38ka_analytic_arcs_and_infinite_order_contact.md)。
