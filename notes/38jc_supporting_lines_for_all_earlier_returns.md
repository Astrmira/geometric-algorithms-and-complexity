# 38jc　同名回返的形状支撑线与全部旧真行

[38ja §4](38ja_full_window_quadratic_exclusions_and_shared_envelopes.md) 给出整窗的导数检验。[38jb](38jb_triangular_signs_on_all_retained_suffixes.md) 给出同名借用的三角形符号。把参考自己的**另一枚独占标记**用进来，可把导数再差分一次，同时消去所有列的 \(J,B\)。以下直线经过两个真实形状点，独立于被检验行、目标窗长及另外两个系数。原表的右守卫使最后一次也适用，不要求第一根离参考首标有任何余量。

## 1　记号和结论

固定 [38ht](38ht_private_reference_alternations_between_retained_rows.md) 的一色，按需反射。所有名字均用同一个平面
\[
       z_v=(c_v,\gamma_v),\qquad c_v=\sigma C_v,\qquad
       Q_v(X,Y)=Y^2+C_vY+\gamma_v X^2+B_vX+J_v .
\]
记 \(f_v\) 为上弧。参考 \(w\) 的左锚为 \(L\)，宽度 \(d_w\)，\(\sigma\) 是其锚段所在的轴侧。设 \(w\) 按原私弦顺序供目标 \(k_1,\ldots,k_n\) 借用，私弦端点为 \(p_i,q_i\)，每一端都是 \(w\) 在 \(F\cup S\) 中严格最高的横标。\(P=P_w=p_1\)。沿用 [38iw (1)](38iw_quadratic_comparisons_across_repeated_borrowers.md)，
\[
 \begin{gathered}
 L\le P\le p_i<L+a_i<L+b_i<q_i\le L+\theta d_w,\qquad
 q_i\le p_{i+1},\qquad a_i\le\delta b_i,\qquad
 \delta=\theta/(1-\theta).
 \end{gathered}                                                     \tag{1}
\]
\(L+a_i,L+b_i\) 是第二、第三根。若在较大的合法名单里选子族，也可保留更早的共同首标 \(P\)，只需 \(P\le p_1\)。设
\[
 t_0=\sigma\kappa_w(L),\quad \kappa_w(X)=-f_w''(X)/2,\quad
 t_i=\frac{\gamma_w-\gamma_{k_i}}{c_w-c_{k_i}},\quad
 S_i=t_i-t_0,\quad
 D_{wi}(v)=\gamma_v-\gamma_w-t_i(c_v-c_w).
\]
由 [38hi (2)](38hi_shape_secants_for_separated_real_ellipse_returns.md)，
\[
 c_{k_i}<c_w,\qquad S_i\asymp\Psi(b_i),\qquad
 \Psi(r)=r(|L-h_w|+r),\qquad S_i/S_{i+1}\lesssim\delta.           \tag{2}
\]
以下先取 \(\theta\) 充分小，常数不依赖名称数、复用次数及横坐标最小间距。

**定理 1。** 对每个 \(1\le i\le n\)，经过 \(z_w,z_{k_i}\) 的直线有如下性质。

* 对任意 \(P<X<p_i\)，任意异名 \(v\) 只要 \(f_v(X)\ge f_w(X)\)，就有 \(D_{wi}(v)>0\)。特别地，整段内有保留真行的任何目标、有独占标记的任何异名参考，形状点全在严格上方。这对未指定配对同样成立。
* 在同一名单中，
\[
              D_{wi}(k_j)=(c_w-c_{k_j})(S_i-S_j).
                                                                  \tag{3}
\]
  故早者严格在上，晚者严格在下。固定 \(w\) 时，这张矩阵秩至多二，不用作行缩放。
* 第一项有统一余量。若 \(\Delta c=c_v-c_w\)，则
\[
 D_{wi}(v)\ \ge\
 \begin{cases}
       \tfrac12 S_i|\Delta c|,&\Delta c<0,\\
       c_* \Psi(d_w)|\Delta c|,&\Delta c>0 ,
 \end{cases}                                                       \tag{4}
\]
  \(c_*>0\) 为绝对常数。形状点的第一坐标相等时仍有严格正号。

第一项的检验区间可能在 \(p_1=P\) 时为空。每个 \(j<i\) 的整个 [38jb (2)](38jb_triangular_signs_on_all_retained_suffixes.md) 后缀都在 \((P,p_i)\) 内，由 (1) 及该后缀位于第 \(j\) 条开私弦可知。这里额外取得了不同参考共用的平面和对**所有**超过 \(w\) 的列的排除条件。

## 2　二阶差商与可依赖异名的远端守卫

给定 \(U<X<V\)，只要求两端 \(f_w>f_v\)，若 \(f_v(X)\ge f_w(X)\)，则
\[
            \gamma_v-\gamma_w>(c_v-c_w)\,T_w(U,X,V),
       \qquad T_w(U,X,V)=-\sigma f_w[U,X,V].                     \tag{5}
\]
事实上 \(Q_v(t,f_w(t))\) 在三点的符号为正、非正、正。它的二阶差商严格为正。减去恒为零的 \(Q_w(t,f_w(t))\) 后，二阶差商恰为 (5) 左边减右边。近圆共同窗中下弧因子严格为正，允许中点恰好相切。

若三点从 \(L\) 起均在 \(w\) 的同一轴侧和原共同近圆窗内，令 \(e=V-L\)。一致有
\[
              c_0\Psi(e)\le T_w(U,X,V)-t_0\le C_0\Psi(e).        \tag{6}
\]
确实，二阶差商等于三点随机凸组合处二阶导数一半的平均，权重在二维单纯形上均匀，见 38hi §1。对 \(0\le r\le e\)，有
\(\sigma(\kappa_w(L+r)-\kappa_w(L))\asymp r(|L-h_w|+r)\)。
正侧直接用平方横距之差，负侧用 \(r\le |L-h_w|\)，此时 \(2r|L-h_w|-r^2\ge r|L-h_w|\)。组合点到 \(L\) 的距离至多 \(e\)，且以至少 \(1/4\) 的概率不小于 \(e/2\)。这也处理了 \(L=h_w\) 的正侧情形。

取 \(U=P\)。在 \(c_v<c_w\) 一侧，用 \(V=p_i\)。在 \(c_v>c_w\) 一侧，用 \(V=V(v)>R_w^0=L+d_w\) 的原右守卫。[38hr §1](38hr_nested_empty_gaps_with_two_sided_branching.md) 在该轴侧留有两枚这样的原真行。无四圈保证至少一枚不在 \(v\) 中，故那里 \(f_w>f_v\)。守卫可依赖被比较的名字，但所得直线不依赖它。**同一个 \(X\)** 可同时使用这两套端点。(1)、(2)、(6) 给
\[
 \begin{split}
    T_w(P,X,p_i)-t_0 &\le C_0\Psi(a_i)\lesssim\delta S_i,\\
    T_w(P,X,V(v))-t_0 &\ge c_0\Psi(d_w).
 \end{split}                                                       \tag{7}
\]
把 (5) 乘法中的符号分开，代入 \(S_i\lesssim\theta\Psi(d_w)\) 即得第一项和 (4)。当 \(c_v=c_w\) 时 (5) 直接给 \(\gamma_v>\gamma_w\)。(3) 是恒等式。证明完毕。

**可转动的支撑线。** 同一开段上的所有这些 \(z_v\) 同时严格高于经过 \(z_w\)、斜率在
\[
        [\,t_0+C_0\Psi(p_i-L),\ t_0+c_0\Psi(d_w)\,]             \tag{8}
\]
内的每条线。区间包含 \(t_i\)。更精确地对任意固定 \(D>1\)，充分小的 \(\theta=\theta(D)\) 使 \([t_0+S_i/D,t_0+D S_i]\) 包含于 (8)。小量条件只用于保证这一余量及包含，(5) 是精确的。

## 3　两种横区间，一张空集检验表

设 \(e=(w,k_i)\)，简记 \(D_e=D_{wi}\)，取
\[
          J_e=(P_w,p_i),\qquad W_w=(P_w,q_n).
\]
令 \(\mathcal M_v\) 含 \(v\) 的全部独占标记及保留真行横标。在一色中合用这些标记。定理 1 与右守卫版 (5)–(7) 给出
\[
 \begin{array}{ll}
 v\ne w,\ D_e(v)\le0&
       \Longrightarrow\quad\mathcal M_v\cap J_e=\varnothing,\\
 v\ne w,\ D_e(v)\le0,\ c_v\ge c_w&
       \Longrightarrow\quad\mathcal M_v\cap W_w=\varnothing .
 \end{array}                                                       \tag{9}
\]
第二行取 \(U=P_w,V=V(v)\)，甚至可以把 \(W_w\) 扩至 \((P_w,R_w^0]\)，无须 \(X<p_i\)。空参考的标记在两行均指独占标记。对原表还有一条有用的加强。若 \(D_e(v)\le0\)，则在 \(J_e\) 上处处 \(f_v<f_w\)，所以 \(v\) 的**所有原真行**在 \(J_e\) 内至多一枚，否则 \(v,w\) 共真两行。这不要求原真行被保留。第二行同样适用。

各 \(J_e\) 向右按同名用途嵌套。对给定目标 \(k\)，它借用不同参考得到的 \(J_e\) 落在本目标不同的原中心弦内，故互不交。对任意实数 \(X\)，由 (9) 得
\[
        \operatorname{conv}\{z_v:X\in\mathcal M_v\}
          \ \subseteq\
        \bigcap_{e:\,X\in J_e}\{z:\gamma-\gamma_w-t_i(c-c_w)\ge0\}.
                                                                    \tag{10}
\]
若 \(X\) 是保留真行，所有半平面都可取开。每个较早后缀 \(Y_{wj}\)、\(j<i\) 都在同一个 \(J_e\) 内，故 (10) 同时承接 38jb 的计数。反过来，给定一段 \(J_e\)，可把**整段**出现过的异名形状点一次取凸包，\(z_w z_{k_i}\) 是加入两端后凸包的一条下支撑边，其他点均严格在上。这不是全体名称凸包的边。

## 4　整窗与右向导数的备选检验

这里保留另一条直接联结两篇笔记的结论。它不需要第二个独占点或远端守卫，有时能把 §3 的单向排除扩至 \(P_w\) 左方。

仍令 \(P=P_w\)，写 \(I_j=[A_{k_j},B_{k_j}^{\rm end}]\)，用 38jb (1) 的记号
\[
 F_{k_iw}(P+z)=K_i(z+\ell_i)(r_i-z),\qquad K_i>0 .
\]
任意 \(j<i\)，有 \(I_j\subset[P-\delta b_j,P+\delta b_j]\)，因 \(P\in I_j\)、窗长至多 \(\theta d_{k_j}<\delta b_j\)。又 \(b_j<a_i\)，\(r_i\ge(1-O(\delta))a_i\)，后者用 \(P-L<a_j\le\delta b_j\)。因此只要有一份早窗未被 \(F_{k_iw}>0\) 完整包含，必有 \(\ell_i<\delta a_i\)，从而在**全部早窗**上
\[
   F'_{k_iw}(X)=K_i(r_i-\ell_i-2(X-P))
                \ge(1-O(\delta))K_i a_i .                        \tag{11}
\]
否则全部早窗都在 \(k_i\) 本次的同一条原中心弦内。后一类若同一目标有多个用途，则相应整批早窗互不相交。

对 (11) 这一类还可只读一次项。取 \(T_w^P\) 为在 \(P\) 的二阶 Taylor 多项式，写
\[
 \begin{split}
 (Q_v-Q_w)(P+z,T_w^P(P+z))&=H+Vz-Az^2,\\
 A&=\gamma_w-\gamma_v-\kappa_w(P)(C_w-C_v),\\
 \Lambda_{w,X}(v)&=V-A(X-P)\\
   &=(\gamma_v-\gamma_w)(X+P)+B_v-B_w\\
   &\quad+(C_v-C_w)\big(f'_w(P)-\kappa_w(P)(X-P)\big).
 \end{split}
\]
对任何异名 \(v\) 且 \(c_v\le c_w\)，\(P<X\le R_w^0\) 时，\(Q_v(X,f_w(X))\ge H+(X-P)\Lambda_{w,X}(v)\)，理由同 [38iz (1)](38iz_uniform_quadratic_exclusions_for_all_pairs.md)。\(H>0\) 来自独占。因此 \(\Lambda_{w,X}(v)\ge0\) 即排除在这里超过 \(w\)。对上述未包含全部早窗的 \(v=k_i\)，有 \(V=K_i(r_i-\ell_i)\)，\(A=(1+O(\theta))K_i>0\)，故
\[
       (1-O(\delta))a_i\le V/A<\beta_i-P .
\]
严格上界在第二根 \(\beta_i=L+a_i\) 代入 \(0\ge H+(\beta_i-P)\Lambda_{w,\beta_i}(k_i)\) 即得。这个三参数检验覆盖全部早后缀，到本次和以后后缀均已变号。它不能替代 (9) 中的两参数、两方向结论。
