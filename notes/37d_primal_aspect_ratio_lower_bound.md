# 原始强网对胖度参数的下界

设 \(F_c(\varepsilon)\) 为所有有限非空平面点集上，半轴比在 \([1/c,c]\) 内的轴平行开椭圆所需最小强 \(\varepsilon\)-网的最坏值。这里网点须属于输入点集。所有对数以 2 为底。

**定理。** 存在绝对常数 \(a>0\)，使对所有 \(c\ge1\) 和 \(0<\varepsilon\le1/4\)，都有
\[
 F_c(\varepsilon)\ \ge\
 \frac{a}{\varepsilon}
 \left(1+\min\{\log(1/\varepsilon),\ \log(1+\log c)\}\right).
\]
下界也适用于计数严格大于 \(\varepsilon |P|\) 的重范围。下述构造只用水平半轴相等、下切线相同的椭圆。这一子族的上界见[单桶证明](37a_tangent_ellipse_bucket.md)。

## 半轴预算

取 \(N=2^d,\ d\ge1\)。[笔记 36x 的二进关联表与间距估计](36x_multiscale_triangle_packing.md)给出 \(M=(d+3)N/4\) 个点。每个查询椭圆水平半轴为 \(1\)，竖直半轴为 \(V_t=2^{2Z_t}\ge1\)，下切线为 \(y=0\)。对 \(0\le t<N\)，按层统计竖向间距得到
\[
 Z_t\le Z_{N-1}
 =\sum_{k=0}^{d-1}2^k G_{d-1-k}
 =\frac{G_d}{8}\sum_{k=0}^{d-1}4^{-k}
 <\frac{G_d}{6},\qquad G_d=16N^3 .
\]
所以 \(\log V_t<16N^3/3\)。若 \((16/3)N^3\le\log c\)，整个有限查询族即符合胖度限制。

对任意选出的 \(S\)，关联表中都有一个漏网查询含至少 \(2(M-|S|)/N\) 个点。因此在阈值 \(M/N\) 下，击中所有**严格**超过阈值的查询也至少要选 \(M/2\) 个点。

## 把一个深度用于任意小的实数阈值

设
\[
 X=\min\!\left\{\frac{1}{2\varepsilon},
                    \left(\frac{3\log c}{16}\right)^{1/3}\right\}.
\]
当 \(X\ge2\) 时，取 \(N\) 为不超过 \(X\) 的最大二次幂。作 \(t=\lfloor1/(\varepsilon N)\rfloor\) 个全等副本，沿水平方向平移，使一份的任何查询都避开所有其他份的数据点。这可以做到，因为每份的点集及查询族有限，所有椭圆均有界。平移保留下切线和半轴。现在总点数为 \(tM\)，且 \(\varepsilon tM\le M/N\)。在任一副本选点少于 \(M/2\)，就会漏掉一个严格超过全局阈值的查询。故
\[
 F_c(\varepsilon)\ \ge\ tM/2
 \ \ge\ \frac{d+3}{16\varepsilon},
\]
这里使用了 \(1/(\varepsilon N)\ge2\)。

当 \(X<2\) 时，对所述 \(\varepsilon\) 必有 \(\log c<128/3\)，定理括号内为绝对有界量。取 \(\lceil1/\varepsilon\rceil-1\) 个间隔充分远的水平共线点，以同半径圆盘逐个分离，每个单点都严格超过阈值，即得基准下界。在 \(X\ge2\) 的情形，\(d=\lfloor\log X\rfloor\)，其中 \(\log X\) 是 \(\log(1/\varepsilon)-1\) 和 \((\log\log c-\log(16/3))/3\) 的较小者。合并这两种情形并统一减小绝对常数即得定理。

## 固定胖度的量词

先固定 \(c\) 再令 \(\varepsilon\) 趋向零，得到
\[
 \liminf_{\varepsilon\downarrow0}\varepsilon F_c(\varepsilon)
 \ \ge\ a\bigl(1+\log(1+\log c)\bigr).
\]
因此，任意对全部 \(c\) 有效的 \(F_c(\varepsilon)\le C(c)/\varepsilon\) 都需要随 \(c\) 增大的系数。固定 \(c=2\) 时右侧仍为常数，完整 2b 所问的 \(O((1+\log c)/\varepsilon)\) 与此相容。对于任意固定的近圆桶，还有一个独立于胖度增长的[下界常数 4](37b_near_circle_lower_constant.md)。[笔记 32 §1.2](32_tightening_four_pillars.md) 中的对偶网以椭圆为底集，其 \(\log c\) 下界对应另外的量。
