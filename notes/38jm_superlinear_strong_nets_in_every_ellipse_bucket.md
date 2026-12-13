# 38jm　任意正宽轴比桶内的真实椭圆没有统一线性原始强网

[38jn](38jn_formal_proof_and_second_moment_for_full_2b.md) 另给不依赖删边的二阶矩证明，将范围扩至每个正门槛小于 1 的情形，并附全程 Lean 4 复核。

## 1　结论与证明依赖

对含有非空开子区间的任意固定轴比区间 \(I\subset(0,\infty)\)，考虑水平半轴除以竖直半轴落在 \(I\) 的轴平行开椭圆。记 \(F_I(\varepsilon)\) 为任意非空有限平面点集上最小**原始强** \(\varepsilon\)-网大小的上确界。网只能从输入点集选点，需命中所有包含至少 \(\varepsilon\) 比例输入点的椭圆。

**定理。** 对所有充分小的 \(\varepsilon>0\) 有
\[
         F_I(\varepsilon)\ \ge\
            c\,\varepsilon^{-1}\alpha(1/\varepsilon) .            \tag{1}
\]
这里 \(c>0\) 可取绝对常数，逆 Ackermann 函数的约定见 §5。即使全部见证椭圆具有一个公共内点，下界仍成立。因而完整 2b 的统一线性上界命题为假。若用较大半轴除以较小半轴，取 \(I\) 内大于 1 的小开区间即可。零宽桶不在定理中。

本篇只依赖 [38jl 的一般递归构造](38jl_recursive_realization_by_full_cubics.md)。先证明所需的有限计数和抽样，再直接给出三次式到真实椭圆的多项式代换。证明不依赖 38 系列先前任何条件归约、几何上界或实验。只为否定线性界可略去 §5。

## 2　均匀且低共度的冻结行表

记未切表 \(T(d,m)\) 的端口数为 \(s_d(m)\)，冻结行数为 \(N_d(m)\)，令 \(R_d(m)=N_d(m)/s_d(m)\)。由 38jl §1，
\[
 \begin{aligned}
 &s_1(m)=s_d(1)=2,\quad R_1(m)=0,\quad R_d(1)=d-1,\\
 &f=s_d(m-1),\quad s_d(m)=f s_{d-1}(f),\quad
 R_d(m)=R_d(m-1)+\frac{1+R_{d-1}(f)}{f}\qquad(d,m\ge2).
 \end{aligned}                                                     \tag{2}
\]
当 \(d\ge2\) 时 \(s_d(m)\ge 2^m\)。逐个 \(m\) 求和，因 \(\sum_{j\ge1}2^{-j}=1\)，有
\[
           \sup_m R_d(m)\le d+\sup_m R_{d-1}(m)\le d^2 .
\]

令 \(r=d-1\ge2,\ M=4^r,\ m=d^2 M,\ s=s_d(m)\)。将各冻结行按长度 \(M\) 连续切分，余段可短。**丢弃最后的全部活动端口**，只用冻结段作顶点，每个字母作一条超边。记点数 \(n\)，边数 \(L\)。有
\[
    L=ms,\qquad |E|=r,\qquad
    n\le d^2s+rL/M\le2rL/M,\qquad
    M/2\le rL/n\le\Delta\le M .                                   \tag{3}
\]
第一等式由每列恰在一枚活动端口得到。行数界把每个未切行的最后一段额外算一次。任何两条边相交至多一点，由 38jl §1 的同现计数和分段的不交性得到。特别地，没有重边；取一个度数至少 \(M/2\) 的点，过该点的边在其余顶点上两两不交，故
\[
                        n\ge1+(r-1)M/2 .                          \tag{4}
\]
对这张有限切表使用 38jl 的定理，例如给定 \(\lambda_i=100^{i-m}\)、\(\kappa=\eta=\lambda_1/2000\)。在每个冻结段的成员与非成员之间取严格门槛。由 38jl (3)，用 \(x^2\) 乘门槛作纵标后，每条边恰是**同一批平面点**中一条完整三次式的严格下图迹。

## 3　随机删行，排除所有小的原始网

这里给出适合 (3) 的自含版本，思路来自 [Hoshen–Samotij §3](https://arxiv.org/html/2608.11457v1#S3)。若 \(r\) 充分大，则存在非空顶点子集 \(R\)，使在
\[
                    \varepsilon_d=r/(4n)
\]
时，超图限制于 \(R\) 的每个原始强网都多于 \(\zeta n\) 个点，\(\zeta=10^{-5}\) 即可。

**保留足够多条避开选集的边。** 写 \(q=2^{-r}\)。称 \(S\) 为合格集，若存在一批全避开 \(S\) 的原边，最大度至多 \(4qM\)，总关联数至少 \(qMn/4\)。合格性对子集向下封闭。各顶点独立地以 \(1/2\) 选入 \(R\)。每条边以概率 \(q\) 避开 \(R\)。

在全部避开 \(R\) 的边中，删去经过任何度数超过 \(4qM\) 的顶点的边。固定 \(E\)，条件于它避开 \(R\)。对 \(u\in E\)，该点在删边前的度数分布为
\[
             1+\operatorname{Bin}(\deg(u)-1,2q).
\]
因为其他过 \(u\) 的边去掉 \(u\) 后互不相交，也与 \(E\) 不交。均值至多 \(1+2qM\)，方差至多 \(2qM\)。由切比雪夫不等式及对 \(E\) 中各点的并界，这条边在条件下被删的概率为 \(O(r/(qM))=o(1)\)。剩余总关联数 \(J\) 满足
\[
        \mathbb E J\ge(1-o(1))qrL\ge(1-o(1))qMn/2,\qquad
        0\le J\le4qMn .
\]
故 \(R\) 合格的概率至少为一个绝对正常数。

**同时排除所有合格小集合。** 对每个确定的合格 \(S\)，事先固定一批见证边。令 \(w_u\) 为其顶点度数除以 \(4qM\)，则 \(0\le w_u\le1,\ W=\sum w_u\ge n/16\)。用新的随机变量表述同一半抽样分布，记 \(Y=\sum_{u\in R}w_u\)。若所有见证边在 \(R\) 中都不足 \(r/4\) 个点，则 \(Y<W/4\)。由独立性与 \(0\le w\le1\) 上的割线界，
\[
 \Pr(Y\le W/4)\le
  e^{W/4}\prod_u\frac{1+e^{-w_u}}2
  \le \exp\!\left[-\left(\frac{1-e^{-1}}2-\frac14\right)W\right]
  \le e^{-n/250}.
\]
至多 \(\zeta n\) 个点的候选集个数不超过
\(\exp(n[-\zeta\log\zeta-(1-\zeta)\log(1-\zeta)])<e^{n/500}\)，其中对数取自然底。第一界也可将二项展开中这些项乘以 \(\zeta^j(1-\zeta)^{n-j}\) 后同 1 比较。故由并界、(4) 以及前一段的正常数概率，可以同时要求 \(R\) 合格，且**每个合格小集合**都避开一条在 \(R\) 中至少有 \(r/4\) 个点的见证边。取空集即知 \(R\ne\varnothing\)。

每个 \(S\subseteq R,\ |S|\le\zeta n\) 都合格。对应见证边满足 \(|E\cap R|\ge r/4\ge\varepsilon_d |R|\)，所以 \(S\) 不是强网。这就得到
\[
           \varepsilon_d\,\tau(R,\varepsilon_d)>\zeta r/4
                   \longrightarrow\infty,\qquad
           \varepsilon_d\longrightarrow0 .                        \tag{5}
\]
这里对 \(S\) 的排除仅针对实际保留点；允许在宇宙中另选点的弱网没有此结论。

## 4　转到任意正宽桶的真实椭圆

下面是 [34 定理 34.6](34_unconditional_cfat_ellipses_zarankiewicz_and_cubic_barriers.md) 在圆 \(U^2+V^2=2\) 的 \((1,1)\) 处的一种直接代换。给定任意有限严格三次下图表，每个行点 \((x,y)\) 与每个列多项式 \(P\) 均满足 \(y\ne P(x)\)。取全表共同的小正数 \(t\)。令
\[
  u=tx,\qquad U=1+u,\qquad
  W(u)=1-u-u^2-u^3-\tfrac32u^4,\qquad V=W(u)+t^4y .
\]
对于 \(P(x)=p_0+p_1 x+p_2x^2+p_3x^3\)，定义
\[
 \begin{aligned}
 H_P(U,V)&=t^4p_0+t^3p_1(U-1)+t^2p_2(U-1)^2\\
         &\hspace{12mm}-t p_3\big[V-1+(U-1)+(U-1)^2\big],\\
 Q_P(U,V)&=U^2+V^2-2-2H_P(U,V).
 \end{aligned}                                                      \tag{6}
\]
在上述行点上恰有
\[
 \begin{aligned}
  (1+u)^2+W(u)^2-2&=5u^5+4u^6+3u^7+\tfrac94u^8,\\
  H_P(U,V)&=t^4P(x)+t^5p_3(\tfrac32 x^4-y),\\
  Q_P(U,V)&=2t^4(y-P(x))+O(t^5).
 \end{aligned}
\]
每个比较的首项都非零。有限性允许同一个 \(t>0\) 对**整张表**保留严格符号。行点代换对 \(t>0\) 单射。\(Q_P\) 无混合项，\(U^2,V^2\) 的系数为 \(A_P=1-2t^2p_2+2tp_3\) 与 1。取 \(t\) 足够小还同时保证 \(A_P>0\)、\(Q_P(0,0)<0\)。故 \(Q_P<0\) 是真正的非空有界开椭圆，公共内点为原点。其水平半轴除以竖直半轴为 \(1/\sqrt{A_P}\to1\)。

最后将全体行点和椭圆的水平坐标共同乘 \(I\) 内部任意一个正数 \(b\)。各轴比趋向 \(b\)，故可全落在 \(I\) 内部，哪怕桶预先任意窄。有理数据可取有理 \(t,b\)，只需逐次减半 \(t\) 并核对所有严格符号和轴比平方界。对闭椭圆同样保迹。由于新几何范围族至少包含见证列，(5) 仍为下界。这已经反驳完整 2b。

## 5　下界在全部充分小门槛上成立

约定
\[
 A_1(j)=2j,\quad A_k(1)=2,\quad A_k(j+1)=A_{k-1}(A_k(j))\quad(k\ge2),
 \qquad \alpha(x)=\min\{k\ge1:A_k(3)\ge x\}.
\]
于是 \(A_2(j)=2^j,\ A_k(2)=4,\ A_{k+1}(3)=A_k(4)\)，且 \(A_k(j+1)\ge2A_k(j)\) 对 \(k\ge2\) 成立。

由 (2) 对 \(d\ge2\) 有 \(s_d(m)\le A_d(2m)\)。\(d=2\) 直接成立；\(m=1,2\) 分别用 \(s_d(1)=2,\ s_d(2)=2^d\) 和 \(A_d(4)\ge 2^d\)。其余情形 \(f\ge4\)，按先 \(d\) 后 \(m\) 归纳，
\[
 s_d(m)\le fA_{d-1}(2f)\le A_{d-1}(3f)
 \le A_{d-1}(A_{d-1}(f))\le A_d(2m).
\]
这里用了 \(d-1\ge2\) 及 \(A_{d-1}(f)\ge2^f\ge3f\)。由
\(A_{d+1}(4)=A_d(A_d(4))\ge 2^{A_d(4)}\)（\(d\ge2\)），对充分大 \(d\) 有
\(2m+\lceil\log_2(8d^2)\rceil\le A_d(4)\)。因而
\[
      1/\varepsilon_d=4n/r\le 8d^2s
           \le A_d(A_d(4))=A_{d+2}(3).                             \tag{7}
\]

对任意充分小 \(\varepsilon>0\)，取满足 \(\varepsilon\le\varepsilon_d\) 的最大 \(d\)，由 (4) 它存在且随 \(\varepsilon\to0\) 趋于无穷。无需序列单调，由 \(\varepsilon>\varepsilon_{d+1}\) 及 (7) 得 \(\alpha(1/\varepsilon)\le d+3\)。

取 \(k=\lfloor\varepsilon_d/\varepsilon\rfloor\) 份两两隔离的有限实例。若不要求公共内点，平移有界椭圆实例即可。为同时保留公共内点，先在三次表上做。给所有列减去同一个 \(x^3\)，各行高度也减掉 \(x^3\)。由于 \(c_v\ge0,\ b_v>0\)，改后的每列 \(\widetilde P\) 满足
\[
           \widetilde P(x)/x^2\longrightarrow-\infty
                  \quad(x\downarrow0\text{ 或 }x\to+\infty).
\]
对第 \(j\) 份用比例 \(T_j=B^j\) 变换
\[
  (x,y)\mapsto(T_jx,T_j^2 y),\qquad
  \widetilde P(X)\mapsto T_j^2\widetilde P(X/T_j).
\]
有限性与两端极限保证 \(B\) 充分大时所有跨副本项均严格为假，各副本行的横标范围分离。对所得整表应用 §4 即可。

每个局部 \(\varepsilon_d\)-重迹是总表的 \(\varepsilon\)-重迹，因为 \(k\varepsilon\le\varepsilon_d\)。网必须在每份中分别付费。利用 \(k\varepsilon\ge\varepsilon_d/2\)，(5) 给出 \(\varepsilon\tau>\zeta (d-1)/8\)，结合 (7) 得 (1)。

轴比桶的宽度从未随 \(d\) 或 \(\varepsilon\) 改动。随有限表选择的是 (6) 的缩放系数。全部下界均仅使用有限、严格且可由有理数给出的实例。
