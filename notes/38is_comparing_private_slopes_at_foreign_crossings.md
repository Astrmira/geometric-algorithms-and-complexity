# 38is　用外来交错弦判别逆序列的斜率

从 [38ip](38ip_nearly_equal_amplitudes_and_a_common_slope_matrix.md) 的第三类取前后两名 \(h,w\)。这里 \(h\) 是参考名，带下标的 \(h_v\) 仍表示椭圆横中心。省略共同目标 \(j\) 的下标，取 \(L=L_j^0\)，
\[
      p_h<p_w<q_w<q_h,\qquad U=q_w-L,\quad
      \Delta V=V_w-V_h\asymp V_w,\quad t_w\le\theta U .
\]
以下各常数一致。横窗可以充分小，任意精度的常数先于抽样固定。设 \(f_v^-\) 是下弧。

## 1　横窗内的实际导数

记
\[
                     S_{hw}=\frac{\Delta V}{f_w(L)-f_h^-(L)}>0 .
\]
给定 \(0<\epsilon<1/4\)，可以固定足够小的 \(\tau>0\) 和 \(\theta\ll\tau\)，令
\[
  (f_w-f_h)'(X)=(1\pm\epsilon)S_{hw}\qquad (|X-L|\le 2\tau U).   \tag{1}
\]
这里和下文只取公共图域中的点，允许延伸到原左锚的左侧。尤其 \(p_h,p_w\) 间有唯一零点，在 \(p_w\le X\le L+2\tau U\) 有 \(f_w-f_h\ge (1-\epsilon)S_{hw}(X-p_w)\)。

**证明。** 写 \(z=X-L,\ T_2\) 为 \(j\) 在 \(L\) 的切二次式。以 \(Q_w-Q_h\) 限制到 \(f_w\)，由 38ip (2) 第一式精确得
\[
 F(X)=\Delta H-\Delta V z+\Delta A z^2+
           \sigma\Delta\lambda(f_w(X)-T_2(X))
       =(f_h-f_w)(X)(f_w(X)-f_h^-(X)).
\]
在 \(|z|\le 2\tau U\)，有
\[
 |f_w'-T_2'|\lesssim (t_w+|z|)\Psi_j(U).
\]
确实 \(|f_j'-T_2'|\lesssim |z|\Psi_j(|z|)\)，由
\(|f_j'''(L+z)|\lesssim |L-h_j|+|z|\) 积分即可，跨过横中心仍成立。再将 38io (3) 的恒等式用于正负两向，取绝对值，用
\(A_w\lesssim\lambda_w\Psi_j(U)\) 和 \(H_w\lesssim A_wt_w^2\)，得到
\[
 |N_w|\lesssim(t_w+|z|)^2\Psi_j(U),\qquad
 |N_w'|\lesssim(t_w+|z|)\Psi_j(U).
\]
对 \(N_w=(f_j-f_w)(f_j-f_w^-)\) 求导即得所需结论。由 38ip (1)，
\(F'=-\Delta V+O((\theta+\tau)V_w)\)。
又 \(F(p_w)=-\big(f_w-f_h\big)(p_w)(f_w-f_h^-)(p_w)\)，在 \(p_h,p_w\) 间有零点，故 \(|F|\lesssim(\theta+\tau)UV_w\)。分母有正下界及一致有界的导数。除法求导并取小参数，得 (1)。

## 2　外来伙伴在左端给出的两向阈值

取另一条原弦 \(a\) 满足 \(p_a<p_w<q_a<q_w\)，其与 \(w\) 的实际三根记作 \(\rho_1<\rho_2<\rho_3\)。记
\[
 B=\rho_3-L_w^0,\quad
 A_{aw}^{(w)}=\gamma_w-\gamma_a-\kappa_w(C_w-C_a)>0,\quad
 K'_{aw}=\frac{A_{aw}^{(w)}}{f_w(L_w^0)-f_a^-(L_w^0)}
            \asymp K_{aw}
\]
其中 \(K_{aw}\) 见 [38ir §1](38ir_linear_tails_for_private_height_margins.md)。定义
\[
       T_{a;hw}=K'_{aw}\big[(\rho_1-p_a)+(\rho_2-p_h)\big]>0.
\]
若 \(p_a<p_h\)，一定有
\[
                    T_{a;hw}>\frac{1-\epsilon}{1+\epsilon}S_{hw}. \tag{2}
\]
若 \(p_h<p_a\) 且 \(p_w-p_h\le\tau B\)，则有
\[
                    T_{a;hw}<\frac{1+\epsilon}{1-\epsilon}S_{hw}. \tag{3}
\]
第二项附加的横距条件可换成 \(p_w-p_h\le q_a-p_a\)，因为后者至多为 \(\theta B/(1-\theta)\)。精度给定后可将 §1 的 \(\tau,\theta\) 再减小。

**证明。** 在两种条件下，\(p_a,p_h,\rho_1,\rho_2\) 到 \(L_w^0\) 的距离均为 \(O((\theta+\tau)B)\)。这里用到 \(p_a<\rho_1<L_w^0\le p_w<\rho_2<q_a\) 与 \(q_a-p_a\le\theta B/(1-\theta)\)。设 \(g=f_a-f_w\)，在这四点的凸包中
\[
                 g''=2K'_{aw}(1\pm\epsilon).                      \tag{4}
\]
具体地，\(G=(Q_w-Q_a)(X,f_w(X))=g(f_w-f_a^-)\)，
\[
 G''=2A_{aw}^{(w)}-2(C_w-C_a)\{\kappa_w(X)-\kappa_w\}.
\]
花括号的绝对值至多为 \(C(\theta+\tau)\Psi_w(B)\)。再用两个零点得
\(|G'|\lesssim(\theta+\tau)B A_{aw}^{(w)}\) 和
\(|G|\lesssim(\theta+\tau)^2 B^2 A_{aw}^{(w)}\)。除法求导两次得 (4)。

对 \(p_a,p_h\) 的割线有
\[
       \frac{g(p_a)-g(p_h)}{p_h-p_a}=(1\pm\epsilon)T_{a;hw}.       \tag{5}
\]
若 \(p_h\le\rho_1\)，在前一根左侧用
\(-g'(X)=(1\pm\epsilon)K'_{aw}(\rho_1+\rho_2-2X)\) 积分。这个导数界由 (4) 从 \(X\) 积到 \(\rho_1\)，并用两根间平均斜率为零确定 \(-g'(\rho_1)\)。若 \(p_h>\rho_1\)，则 \(p_a<\rho_1<p_h<\rho_2\)。在两点各用二阶插值余项，两个绝对值相加，恰为
\(K'_{aw}(p_h-p_a)(\rho_1+\rho_2-p_a-p_h)\) 乘 \(1\pm\epsilon\)。因此 (5) 即使两根很近也没有相消损失。

由于 \(p_w-p_a<q_a-p_a\le\theta B/(1-\theta)\) 且 \(B\le q_w-L_w^0<U\)，(1) 可用于两端。独占给
\(g(p_a)>(f_h-f_w)(p_a)\)，\(g(p_h)<(f_h-f_w)(p_h)\)。相减后，除数 \(p_h-p_a\) 的正负正好给出 (2)、(3)。两条结论均用到两个真实左标。

## 3　全表上斜率较大的用途必须包住其他名字

从任意一批第三类用途各取 \(h,w\)，使 \(w\) 的弦互异，且弦内均有标记。可在每隙取同一相对位置，给 \(w\) 留一个后继。用所有 \(w\) 弦作 38in 的子族，其余标记仍保留。令
\[
  D_G=\max_{a\text{ 在左侧交错 }G}K'_{aw},\qquad
  \nu_G=\frac{S_{hw}}{D_G\ell_G}.
\]
无左伙伴时取 \(\nu_G=+\infty\)。对固定 \(b,r\ge1\)，除至多 \((4b+4r-2)s\) 条外，每个用途至少满足下列一项。
\[
 \begin{array}{ll}
 \text{(i)}&\displaystyle \nu_G\le
            2\frac{1+\epsilon}{1-\epsilon}\,\delta^b,\\[4pt]
 \text{(ii)}&\text{存在同一交错组的 }r\text{ 个不同左伙伴 }a,\quad
          [P_a,Q_a^*]\subset(p_h,q_w),\quad R_a^0<q_w .
 \end{array}                                                       \tag{6}
\]
\(P_a,Q_a^*\) 是所用同色晚参考标记中的全局首末，均在 \([L_a^0,R_a^0]\) 内。还可要求 (ii) 的 \(r\) 条弦均有 \(\theta d_a<\delta^b\ell_G\)。

证明先注意 (2) 中可把 \(p_a\) 换成 \(P_a\)，条件改为 \(P_a<p_h\)。事实上 \(P_a\in[L_a^0,p_a]\)，独占不变，而 \(q_a-P_a\le\theta d_a\le\delta B\)，故 (1)、(4)、(5) 的证明原样适用。两根均在 \((P_a,q_a)\) 中，因此这时
\[
           S_{hw}<2\frac{1+\epsilon}{1-\epsilon}
                              K'_{aw}\theta d_a.                  \tag{7}
\]
若两项都失败的子族含 \(b+r\) 条两两内交弦，就对最后的 \(G\) 取前 \(r\) 条。对任一所取弦，下一个伙伴的长度大于 \((1-\theta)d_a\)，余下每步再放大超过 \(1/\delta\)。于是 \(\theta d_a<\delta^b\ell_G\)。由 (7) 及 (i) 失败知 \(P_a>p_h\)，等号因不同名字均独占而不可能。右端由三交位置直接给 \(Q_a^*\le R_a^0<q_w\)，得到 (ii)，矛盾。用 38in (1) 即证。这里的 \(a\) 不会等于 \(h\)，因为 \(h\) 在 \(p_h,q_h\) 之间没有自己的真行。

## 4　同一枚外来弦的右标检验

仍用 \(h,w\)，改让 \(a\) 从左侧与 **\(h\)** 交错。若
\[
               p_a<p_h<p_w<q_a<q_w<q_h ,
\]
则也与 \(w\) 交错。因 \(q_a-p_w<q_a-p_a\le\delta(q_w-p_w)\)，右标 \(q_a\) 仍在 (1) 的窗口内。结合 (1)、38ir (2) 和 \(q_a\) 独占得到
\[
    (1-\epsilon) S_{hw}(q_a-p_w)
      < f_a(q_a)-f_h(q_a)
      \le C_* K_{ah}\ell_H(q_a-p_h),\qquad H=(p_a,q_a).           \tag{8}
\]
若 \(q_a-p_h\ge2(p_w-p_h)\)，则 \(S_{hw}\lesssim K_{ah}\ell_H\)。若还取 (2)，可同时用 \(K'_{aw}\) 和 \(K_{ah}\) 两个形状系数中较小的一个。两者分别读取 \(w,h\) 的横中心和真实第三根。

**边界。** (6) 每次都比较原表的真实独占者，给出了对不同目标的统一约束。它仍允许两种情况反复出现，斜率相对其他交错者极小，或者前置弦包住许多名字的完整标记段。后者不等于全局逐名只付一次，同一名字的整段可能被许多不同的弦包住。(8) 也只适用于其明示的横序。尚无这两笔代价的无权总界。
