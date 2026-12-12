# 38ix　用旧参考截出当前空隙，越界需要两个量同时刷新纪录

[38iw](38iw_quadratic_comparisons_across_repeated_borrowers.md) 的二次式可直接用于保留表，不需要把其他目标再抽成空列。以下只用一色，保留 [38it (1)](38it_all_orders_localization_of_crossing_partners.md) 的左右两端余量。每个间隙指定一枚非末尾晚参考，得到不重复的原私弦族。所有旧伙伴始终是同一批全假参考 \(S\) 中的名字。

## 1　旧伙伴的选取与例外数

对固定参考 \(w\)，按原弦顺序考察其各次出现。当前出现对应目标 \(k\) 的间隙 \((x,y)\)。记 \(\mathcal A\) 为所有与 \(w\) 的某一条**更早**原弦从左侧交错的参考 \(i\)。这里交错的两条弦都取自所指定的族，保留原来的独占标记。当前目标与一个旧伙伴的两次三交都在同一参考 \(w\) 上。旧伙伴各自使用的 \(w\) 弦之间不必互异。

除了至多 \(7s\) 次出现，\(\mathcal A\) 非空。事实上在全族中根本没有左伙伴的弦两两不内交，[38in (1)](38in_projecting_private_gaps_and_regrouping_references.md) 计入至多 \(6s\) 条。再对每名免去第一次有左伙伴的弦即可。若只需一名旧伙伴，可以在这第一次就固定一个，随后每次一直使用它。由此只需每枚参考存一个旧名字。以下更强的必要条件允许检验全部旧伙伴。

## 2　用列系数作开区间检验

用 38iw 的参考坐标 \(L=L_w^0\)，记 \(k,w\) 的三根为 \(L-u_k,L+a_k,L+b_k\)，同理记 \(i,w\) 的三根。由 38it (1) 有
\[
     x<L-u_k<L<L+a_k<y,\qquad
     L-x\le\delta b_k,\qquad a_k,u_k\le\delta b_k .
\]
对任一 \(i\in\mathcal A\)，有 \(b_i<a_k\)。以
\(\lambda_i=\sigma(C_w-C_i)>0,\ \lambda_k=\sigma(C_w-C_k)>0\)
定义
\[
 D_{ik}(X-L)=
   \frac{Q_w(X,Y)-Q_i(X,Y)}{\lambda_i}
      -\frac{Q_w(X,Y)-Q_k(X,Y)}{\lambda_k}.
\]
这里 \(Y\) 可任取，完全消掉。取开区间
\[
             U_i=\{X:D_{ik}(X-L)>0\},\qquad
             U=\bigcap_{i\in\mathcal A} U_i .
\]
则
\[
  \boxed{\quad
      [L+a_k/4,L+a_k/2]\subset U,\qquad
                  \sup U_i<L+a_k<y\quad(i\in\mathcal A).
  \quad}                                                          \tag{1}
\]
右端由 38iw (3)。左边用 38iw (8) 前的系数估计，在 \(a_k/4\le z\le a_k/2\) 上
\[
 |G_i(z)-\sigma(f_w(L+z)-T_{2,w}(L+z))|
                       \lesssim S_i a_k^2 .
\]
这里 \(T_{2,w}\) 为 \(w\) 在 \(L\) 的切二次式，确切地说左侧是
\(|G_i(0)+G_i'(0)z+S_i z^2|\)，因 \(u_i,a_i\le\delta b_i<\delta a_k\)。余项自身至多 \(C\Psi_w(a_k)a_k^2\)，故 \(|G_i(z)|\lesssim\delta S_k a_k^2\)。另一方面 38iw (5) 给
\(-G_k(z)\gtrsim S_k a_k^2\)，即得 (1)。

## 3　能否整个留在目标间隙内

若某个 \(i\) 有 \(\lambda_i\ge\lambda_k\)，则 \(U_i\) 避开目标 \(k\) 的全部保留真行。确实，在任一这样的实际数据点 \((X,Y)\) 上，
\[
        \lambda_k D_{ik}
          =Q_k-\left(1-\frac{\lambda_k}{\lambda_i}\right)Q_w
                            -\frac{\lambda_k}{\lambda_i}Q_i<0 .   \tag{2}
\]
因为 \(Q_k<0\)，\(Q_i,Q_w>0\)。所以 \(U_i\subset(x,y)\)。这正是使用全假参考的好处。

还有一个独立条件。若 \(U_i\not\subset(x,y)\)，由 (1) 得 \(x\in U_i\)。写 \(d=L-x>u_k\)，则
\[
 \boxed{\qquad
   \lambda_k>\lambda_i,\qquad u_k>u_i,\qquad
       0< d-u_k
          \le C\frac{\Psi_w(d+a_k)}{\Psi_w(b_k)}(d-u_i)
          \le C'\delta(d-u_i).
       \qquad}                                                    \tag{3}
\]
第一项已由 (2) 得到。为证其余部分，由 38iw (4) 的论证，在
\([-d,a_k]\) 上 \(G_k''=2S_k(1+O(\delta))\)，因为 \(d\le\delta b_k\)。从前两根作二次插值，得
\[
    0<c S_k(d-u_k)(d+a_k)\le G_k(-d)<G_i(-d) .
\]
故 \(d>u_i\)，否则 \(-d\) 落在 \(i\) 的前两根之间。对 \(G_i(-d)\) 直接用三根插值的绝对上界，
\[
    G_i(-d)\lesssim (|L-h_w|+d+b_i)(d-u_i)(d+a_i)(d+b_i)
        \le C\Psi_w(d+a_k)(d+a_k)(d-u_i).
\]
消去 \(d+a_k\)，并用 \(S_k\asymp\Psi_w(b_k)\)，得 (3) 的定量估计。取 \(C'\delta<1\) 就有 \(u_k>u_i\)。

由此，除 §1 的线性例外外，若连 \(U\) 都向左越出 \((x,y)\)，则当前目标同时满足
\[
     \lambda_k>\max_{i\in\mathcal A}\lambda_i,\qquad
     u_k>\max_{i\in\mathcal A} u_i .                             \tag{4}
\]
否则一枚旧伙伴的二次式就足以在真实间隙内部切出 (1) 那么长的一段。越界时还有
\[
    0<L-u_k-L_k^0\le 2(d-u_k)\lesssim \delta u_k.                 \tag{5}
\]
这里用 38it (1) 的 \(x-L_k^0\le (L-u_k-L_k^0)/2\)。换言之，第一根必须非常靠近目标自己的左锚。这与 \(u_k\) 从参考左锚向左量并不矛盾。

**范围。** (4) 比较的是当前目标和过去的空参考伙伴，两类名单有区别。不能推成当前目标超过所有过去的目标，也不能仅凭刷新纪录断言次数有界。即使每次都有 \(U_i\subset(x,y)\)，不同目标的所得开区间仍可相交，同一目标用的是不同二次式。这里提供了一种统一的列系数检验和越界必要条件，尚未由此建立 38ig 所需的跨行总量界。
