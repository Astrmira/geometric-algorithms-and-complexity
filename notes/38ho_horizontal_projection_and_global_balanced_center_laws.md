# 38ho　水平投影的三次尺度与整枚椭圆的中心条件

[38ak §6](38ak_collinear_centers_and_three_chord_slopes.md) 已用三个公共点的水平投影 \(U\) 处理若干中心律。[38aq](38aq_free_vertical_center_analytic_horizontal_binding.md) 另有固定解析图的结果，常数可依赖该图。这里用 [38hn](38hn_two_endpoint_scales_and_joint_cut_prices.md) 的一次项估计，证明 \(U\) 与**本列端点处**的临界值之差在哪个尺度上。由此可在两个轴向都使用三列割线法。

## 1　整枚椭圆的结论

对水平、竖直半轴 \(a_i,b_i\) 以及中心 \((h_i,k_i)\)，写
\[
  \gamma_i=b_i^2/a_i^2,\qquad X_i=1/\gamma_i,\qquad
                 g_{ij}=\frac{h_j-h_i}{X_j-X_i}\quad(X_i\ne X_j).
\]
**定理 1。** 假设轴比 \(a_i/b_i\) 在任一倍率二桶内。假设存在实数 \(T_i\)，使每对 \(X_i<X_j\) 都满足
\[
    T_i\le g_{ij}\le T_j,\qquad
  R^{-1}(g_{ij}-T_i)\le T_j-g_{ij}\le R(g_{ij}-T_i),\quad R\ge1, \tag{1}
\]
或整批同时将 \(h,T\) 取负后满足 (1)。则给定点选点、给定椭圆选椭圆，两侧的带权强 \(\varepsilon\)-网均有 \(O_R(1/\varepsilon)\) 大小。另一中心坐标 \(k_i\) 和绝对尺寸任意。也允许交换物理轴、取固定有限个这种类的并。相同的 \(X\) 不相互检验。对 \(c\)-胖椭圆若逐桶满足同样条件，得到 \(O_R((1+\log c)/\varepsilon)\)（并类数固定）。

例如，令 \(h=F(a^2/b^2)\)，可以用 [38hk §4](38hk_terminal_slopes_and_balanced_shape_laws.md) 的全部割线平衡条件，允许整体取负。任意二次函数都可取 \(R=1\)，含任意线性项，允许 \(F'\) 变号。也可取 \(F(X)=X^p\) 加任意仿射项，\(p\) 为任意固定实数，因为桶内 \(X_{\max}/X_{\min}\le4\)，非零二阶导数的绝对值比至多 \(4^{|p-2|}\)。同桶不同输入可以用不同函数，常数仅要求 (1) 一致。特别地，纵中心独立变化时，旧形状平面 \((-2k,\gamma)\) 可以任意取点。

## 2　两端的水平投影估计

在真实近圆上弧窗中沿用 38hn (1)–(5)。在所选端部已作必要的横向反射，所有量均用新坐标计算。记
\[
 U_{il}=\frac{\gamma_l h_l-\gamma_i h_i}{\gamma_l-\gamma_i}
       =h_v-X_v g_{il},\qquad
 U_v^0=h_v+\frac{(L_v-h_v)^3}{a_v^2},\qquad
                  \Phi_v(x)=x(D_v+x)^2,\quad v=i,l .             \tag{2}
\]
由 38hi，\(s=\Delta\gamma/\Delta C\) 被固定正常数夹住，故 \(X_i\ne X_l\)。令 \(e=r_3-L_v,\ z_2=r_2-L_v\)。

**引理 2。** 每对实际端部私行都有 \(h_i<h_l\)，并且对两端同时有
\[
 U_{il}-U_v^0\asymp e(D_v+e)(D_v+z_2)>0 .                       \tag{3}
\]
尤其
\[
    c\Phi_v(A_v)\le U_{il}-U_v^0,\qquad
             U_{il}-U_l^0\le C\Phi_l(Z_l).                     \tag{4}
\]
最后一个上界限于晚列，不能用早列自己的 \(Z_i\) 代替。

**证明。** 先记一个与 38ak 中余弦乘积等价的代数式。取三处交点在同一条弧 \(v\) 上的坐标 \(x_j=r_j-h_v,\ y_j=f_v(r_j)-k_v>0\)。插值抛物线的顶点横坐标为 \(U_{il}\)。由 \(y_j^2+\gamma_v x_j^2=b_v^2\)，两点割线给
\[
     2s(U_{il}-h_v)=(x_1+x_2)\big(s-\gamma_v/(y_1+y_2)\big).
\]
将第一、二根间与第二、三根间的斜率相减，消去 \(s\) 在右侧的出现，得
\[
 U_{il}-h_v=\frac{\gamma_v^2(x_1+x_2)(x_2+x_3)(x_3+x_1)}
                  {2s(y_1+y_2)(y_2+y_3)(y_3+y_1)} .              \tag{5}
\]
在正侧取 \(v=i\)，三项 \(x_j\) 皆正。负侧取 \(v=l\)，三项皆负。因 \(U_{il}-h_i=\gamma_l(h_l-h_i)/\Delta\gamma\)，\(U_{il}-h_l=\gamma_i(h_l-h_i)/\Delta\gamma\)，且 \(\Delta\gamma\) 符号为 \(\sigma\)，两种情形都有 \(h_i<h_l\)。

利用 \(U_v^0=L_v+f'_v(L_v)/(2\kappa_v)\)，展开 38hn (2) 得精确式
\[
 U_{il}-U_v^0=\frac{\rho_{il;v}}{s}
          \left[D_v(1-D_v^2/a_v^2)+\sigma H_{il;v}\right].       \tag{6}
\]
只需证明方括号与 \(D_v+z_2\) 同阶。整个紧窗内 \(1-D_v^2/a_v^2\ge c_0>0\)。

* 负侧两端都有 \(d_v\le D_v\)。早列 \(|H_{il;i}|\le C\theta d_i\)，晚列 \(|H_{il;l}|\le C Z_l\le C\theta d_l\)。取 \(\theta\) 足够小，方括号与 \(D_v\) 同阶，且 \(z_2\le\theta d_v\)。
* 正侧早列由 38hn (4) 直接有 \(H_{il;i}\asymp z_2\)。正侧晚列在 \(D_l\) 大于任一预定小常数时，由 \(|H_{il;l}|\le C\theta d_l\) 及窗宽有界即可。
* 剩下正侧晚列靠近水平切线。先在早列用 (5)，得到 \(0<U_{il}-h_i\le C(r_2-h_i)\)，这里第一因子至多 \(2(r_2-h_i)\)，其余有界。因此 \(0<h_l-h_i\le C|\Delta\gamma|(r_2-h_i)\)。取近圆窗充分小，使其至多 \((r_2-h_i)/20\)，于是 \(h_l-h_i\le (D_l+z_2)/19\)。从 \(r_1>h_i\) 得
\[
       z_1=r_1-L_l\ge-D_l-(D_l+z_2)/19.
\]
  于是 \(\delta=\max(|z_1|,z_2)\le 2(D_l+z_2)\)。取 \(D_l\) 的分界使 \(1-D_l^2/a_l^2\ge9/10\)，由 38hn (4) 得
\[
  D_l(1-D_l^2/a_l^2)+H_{il;l}
    \ge \tfrac9{10}D_l+\tfrac12(z_2-D_l)
                   -\tfrac1{38}(D_l+z_2)-O(\theta)(D_l+z_2).
\]
  这给出统一正下界，上界也由 \(\delta\) 的控制得到。估计没有除以 \(D_l\)。

把上述结论与 38hn (4) 合并即得 (3)。两端 \(e\ge z_2\ge A_v\)，晚列 \(e\le Z_l\)，推出 (4)。证毕。

## 3　不换轴时，从中心割线到本列切点

对任意三列 \(i<j<l\)（按组内横序），还需要
\[
                    U_{jl}-U_j^0\le C\Phi_l(Z_l).               \tag{7}
\]
取 \(j,l\) 的三根。由 38hk (5)–(6) 之间的几何比较，在前两根间取导数相等点，得 \(D_j\le C(D_l+r_3-L_l)\) 且 \(r_3-L_j\le(r_3-L_l)/(1-\theta)\)。把这两个不等式代入 (3) 即得 (7)。

固定侧别及端部。此时 \(X\) 在组中严格单调。用 (1) 的相应符号，令 \(V_v=h_v-X_v T_v\)，横向反射时 \(h,T\) 一起取负。若按原下标是凹律，则 \(T\) 取回原坐标的斜率。由于
\(U_{ij}=h_j-X_jg_{ij}\)，有以下两种情形。

* \(U_{ij}\ge U_{jl}\)。由 \(g_{ij},g_{jl}\) 夹住 \(T_j\)，有
\[
           c\Phi_j(A_j)\le U_{jl}-U_j^0
              \le V_j-U_j^0\le U_{ij}-U_j^0\le C\Phi_j(Z_j).
\]
* \(U_{ij}< U_{jl}\)。此时 \(g_{ij}>g_{jl}\)，沿组三列的 \(T\) 非增，\(T_j\) 在两者之间且 \(T_l\le g_{jl}\)。由 (1) 得
\[
 0\le V_l-U_{jl}=X_l(g_{jl}-T_l)
        \le R(X_l/X_j)(U_{jl}-U_{ij})\le C R\Phi_l(Z_l).
\]
  末式用 \(U_{ij}\ge U_j^0\) 及 (7)。故
\[
       c\Phi_l(A_l)\le V_l-U_l^0\le C'(1+R)\Phi_l(Z_l).
\]

只要候选数为正，按 38hn §2 用 \(\Phi_v\) 的逆函数放刀。可在由上下常数给出的候选区间里额外按二倍细分，用 \(O(1+\log(1+R))\) 刀，不必让 \(\theta\) 随 \(R\) 变化。从而每组三列至少一列触刀。横中心在某一侧按横序严格递增，若 \(g\) 在该侧取不对的符号，则连两列都不能出现。上面无需假设 \(g\) 在输入族上符号一致。

## 4　换轴后无需反函数有界导数

交换两条物理轴，再按需对新的坐标作平移、缩放及反射，此时 [38hk](38hk_terminal_slopes_and_balanced_shape_laws.md) 的形状点是
\[
                  (u_i,v_i)=(a h_i+b,\ d X_i),\qquad a\ne0,\quad d>0 .
\]
只需检查真实三列，\(s_{ij},s_{jl}\in[c_*,C_*]\) 为统一正紧区间，且
\(\sigma s_{ij}<\sigma s_{jl}\)。置
\[
  r_{ij}=1/s_{ij}=(a/d)g_{ij},\qquad t_i=(a/d)T_i .
\]
由于 \(v\) 沿组严格单调，(1) 保证 \(r_{ij}>r_{jl}\) 时
\(r_{ij}\ge t_j\ge r_{jl}\ge t_l\)，反向全反。因此
\[
   0\le\sigma(r_{jl}-t_l)\le R\,|r_{ij}-r_{jl}|.
\]
逐列把 \(t_l\) 投影到 \([1/C_*,1/c_*]\) 得 \(\widehat t_l\)，再取 \(S_l=1/\widehat t_l\)。截断保留上述序向且只会缩小距离。取倒数在此区间上一致双 Lipschitz，故
\[
       0\le\sigma(S_l-s_{jl})\le C R\,\sigma(s_{jl}-s_{ij}).
\]
这是 38hk (2)。允许原 \(T_l\) 为零、任意大或反号，也不要求 \(h\) 全局可逆。三列中相邻的 \(X\) 相异，因为 \(v\) 严格单调。

## 5　推回完整边界

不换轴的物理归一把 \(h\) 变成 \(a h+b\)，\(X\) 乘正数，(1) 的比值不变。前两节在每个近圆图窗都得到每列常数刀，依 [38hk §3](38hk_terminal_slopes_and_balanced_shape_laws.md) 的守卫及同色弦论证，任意保留原标识的无四圈子表有 \(O_R(n+m)\) 条真关联。该论证只需要每组三列至少一列触刀，并不要求总由末列支付。严格化在有限点集上可略缩每枚椭圆的两半轴同一比例，保持 \(X,h\) 和真值，再扰动数据。标识克隆可直接复制，或在严格余量内继续作这种缩放。

若任一侧的单桶线性界失败，[38x §1](38x_duality_of_linear_strong_nets.md) 的诱导抽取给最小度无界的无四圈近正则表。用 [38v §2–5](38v_sampling_two_points_localizes_single_bucket.md) 只选子表并归一至足够小的近圆图窗，仍有任意大最小度，与上段矛盾。这里**不做**以公共刺点为中心的逐列位似，后者未必保持中心律。对有限实权可用有理逼近、门槛减半和克隆。多桶的原始方向逐桶取网求并；对偶方向给每桶均以原总权的 \(\varepsilon\) 除以桶数作门槛，局部费用按桶权求和即可。定理 1 得证。

**界限。** 这允许横、纵位置在平面上变化，允许 \((-2k,\gamma)\) 没有任何凸性，却仍限制 \((1/\gamma,h)\) 的割线。任一坐标律均不能由一般轴平行自动推出。全自由单桶的两侧线性界仍待证。
