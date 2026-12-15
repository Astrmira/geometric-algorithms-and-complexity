module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section
namespace EpsNets3D.Transversals.Sharing

-- 计数记号依次是最优星、已选星、私有见证数、二重见证数与低点数。
theorem witness_bound {G K P Q L e : ℝ}
    (split : K = P + L) (twice : 2*G - P ≤ 24*K)
    (thrice : 3*G - 2*P - Q ≤ 24*K) (marks : Q ≤ (12+e)*L)
    (ep : 0 ≤ e) :
    (23 + 2*e) * G ≤ (276 + 25*e) * K := by
  have a : 2*G + L ≤ 25*K := by linarith
  have b : 3*G ≤ 26*K + (10+e)*L := by linarith
  linarith only [mul_le_mul_of_nonneg_left a (show 0 ≤ 10+e by linarith), b]

-- 对全部固定交换参数成立，省去对残余边数做除法的特例。
theorem savings {H a R S b W : ℝ}
    (hh : 3 ≤ H) (ha : 4 ≤ a) (hu : a ≤ 9/2) (nb : 0 ≤ b)
    (dense : R-5*S+b ≤ a*W) (star : S-2*b ≤ H*W) :
    (H+1)*R ≤ (5*H+a)*(S+W) := by
  have t := mul_le_mul_of_nonneg_left dense (show 0 ≤ H+1 by linarith)
  have s := mul_le_mul_of_nonneg_left star (show 0 ≤ 5-a by linarith)
  have u := mul_nonneg (show 0 ≤ H+2*a-9 by linarith) nb
  linarith only [t,s,u]

theorem planar_ratio {M R n B S b W G K P Q L : ℝ}
    (mandatory : n ≤ 2*M) (cap : B ≤ 3*n) (joint : B ≤ M + 2*R-S-W)
    (nb : 0 ≤ b) (dense : R-5*S+b ≤ (17/4)*W)
    (trueStars : S-2*b ≤ G) (chosen : 4*K ≤ W)
    (split : K = P + L) (twice : 2*G - P ≤ 24*K)
    (thrice : 3*G - 2*P - Q ≤ 24*K) (marks : Q ≤ (12+1/2)*L) :
    12569*B ≤ 19899*(M+R) := by
  have h := witness_bound split twice thrice marks (by norm_num)
  have star : S-2*b ≤ (577/192)*W := by linarith
  have cost := savings (H:=577/192) (by norm_num) (by norm_num) (by norm_num) nb dense star
  linarith only [mandatory,cap,joint,cost]

-- 双曲分支用三个可观察的候选，消掉最优解内部未知的匹配数和松弛量。
theorem disk_aggregate {a D S L H k : ℝ} (lo : 1/2 ≤ a) (hi : a ≤ 1) (ns : 0 ≤ S)
    (cross : S/2 + a*L/4 + 3*a*H/8 ≤ D)
    (pair : S+k ≤ D) (centers : (1-2*a)*S + a*(L-2*k) ≤ D) :
    3*a*(S+L+H) ≤ (9+2*a)*D := by
  have p := mul_le_mul_of_nonneg_left pair (show 0 ≤ 2*a by linarith)
  have t := mul_nonneg (show 0 ≤ 5-3*a by linarith) ns
  linarith only [p,centers,cross,t]

theorem disk_ratio {a B O n D S L H k M : ℝ}
    (lo : 1/2 ≤ a) (hi : a ≤ 1) (ns : 0 ≤ S) (saving : S ≤ D)
    (nm : 0 ≤ M) (mandatory : n ≤ 2*M) (cap : B ≤ 3*n) (cost : B ≤ 2*O-M-D)
    (active : n-M ≤ S+L+H ∨ 2*n ≤ 3*M)
    (cross : S/2 + a*L/4 + 3*a*H/8 ≤ D)
    (pair : S+k ≤ D) (centers : (1-2*a)*S + a*(L-2*k) ≤ D) :
    (7+3*a/(9+2*a))*B ≤ 12*O := by
  have h := disk_aggregate lo hi ns cross pair centers
  have md : (9+5*a)*n ≤ 2*(9+2*a)*(M+D) := by
    rcases active with h1|h1
    · have t := mul_le_mul_of_nonneg_left h1 (show 0 ≤ 3*a by linarith)
      have u := mul_le_mul_of_nonneg_left mandatory (show 0 ≤ 9-a by linarith)
      linarith only [h,t,u]
    · have t := mul_le_mul_of_nonneg_left h1 (show 0 ≤ 9+5*a by linarith)
      have u := mul_nonneg (show 0 ≤ 9-7*a by linarith) (show 0 ≤ M by linarith)
      have v := mul_nonneg (show 0 ≤ 9+2*a by linarith) (show 0 ≤ D by linarith)
      linarith only [t,u,v]
  have c := mul_le_mul_of_nonneg_left cap (show 0 ≤ 9+5*a by linarith)
  have e := mul_le_mul_of_nonneg_left cost (show 0 ≤ 9+2*a by linarith)
  have v : 0 < 9+2*a := by linarith
  rw [add_mul, div_mul_eq_mul_div, ← le_sub_iff_add_le', div_le_iff₀ v]
  linarith only [c,e,md]

end EpsNets3D.Transversals.Sharing
