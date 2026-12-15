module

public import EpsNetsAnalysis.Transversals.Staircase.SevenPath

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

variable {I : Type} [Fintype I] [Nonempty I] {w M : I → ℝ} {h U : ℝ}

-- 符号权之和为零，所以任何节点至多占绝对权总和的一半。
omit [Nonempty I] in
theorem half_weight (hw : ∑ i, w i = 0) (k : I) : 2*|w k| ≤ ∑ i, |w i| := by
  have hs := add_sum_erase (univ : Finset I) w (mem_univ k)
  rw [hw] at hs
  have he : ∑ i ∈ univ.erase k, w i = -w k := by linarith
  have hb := abs_sum_le_sum_abs w (univ.erase k)
  rw [he,abs_neg] at hb
  have ht := add_sum_erase (univ : Finset I) (fun i => |w i|) (mem_univ k)
  linarith

theorem affine_gap {x y a b c d : ℝ} (hd : h ≤ |x-y|) :
    h*(|a|+|c|) ≤ (|a*x+b|+|c*x+d|) + (|a*y+b|+|c*y+d|) := by
  have hh (u v : ℝ) : h*|u| ≤ |u*x+v| + |u*y+v| := by
    have ht := mul_le_mul_of_nonneg_right hd (abs_nonneg u)
    rw [← abs_mul,show (x-y)*u = (u*x+v)-(u*y+v) by ring] at ht
    exact ht.trans (abs_sub _ _)
  linarith [hh a b,hh c d]

-- 选择 M 最小的点即可同时处理两条仿射函数，无须分别选择根。
theorem weight_floor (hw : ∑ i, w i = 0)
    (hh : 0 ≤ h) (hu : 0 ≤ U) (hm : ∀ i, 0 ≤ M i)
    (hd : ∀ i j, i ≠ j → h*U ≤ M i + M j) :
    h*U * (∑ i, |w i|) ≤ 4 * ∑ i, |w i| * M i := by
  obtain ⟨k,_,hk⟩ := univ.exists_min_image M univ_nonempty
  have ha : (∑ i ∈ univ.erase k, |w i|) * (h*U) ≤
      2 * ∑ i ∈ univ.erase k, |w i| * M i := by
    rw [sum_mul,mul_sum]
    refine sum_le_sum (fun i hi => ?_)
    have he := (mem_erase.mp hi).1
    have hv := hd i k he
    have hx := hk i (mem_univ _)
    linarith [mul_le_mul_of_nonneg_left (show h*U ≤ 2*M i by linarith) (abs_nonneg (w i))]
  have hb := add_sum_erase (univ : Finset I) (fun i => |w i|) (mem_univ k)
  have hc := add_sum_erase (univ : Finset I) (fun i => |w i| * M i) (mem_univ k)
  have hv : ∑ i, |w i| ≤ 2 * ∑ i ∈ univ.erase k, |w i| := by linarith [half_weight hw k]
  linarith [mul_le_mul_of_nonneg_left hv (mul_nonneg hh hu),mul_nonneg (abs_nonneg (w k)) (hm k)]

theorem no_flat_alternation {z : I → ℝ} {c ε : ℝ}
    (hw : ∑ i, w i = 0) (hp : 0 < ∑ i, |w i|) (hz : ∑ i, w i * z i = 0)
    (hh : 0 < h) (hu : 0 ≤ U) (hc : 0 ≤ c) (he : 4*ε < c*U)
    (hm : ∀ i, 0 ≤ M i) (hd : ∀ i j, i ≠ j → h*U ≤ M i + M j)
    (err : ∀ i, c * |w i| * M i ≤ w i*z i + ε*h*|w i|) : False := by
  have ht := sum_le_sum (s:=univ) (fun i _ => err i)
  simp only [mul_assoc c,← mul_sum,sum_add_distrib,hz,zero_add] at ht
  have hl := mul_le_mul_of_nonneg_left (weight_floor hw hh.le hu hm hd) hc
  have hs := mul_lt_mul_of_pos_right he (mul_pos hh hp)
  linarith

end
end EpsNets3D.Transversals.Staircase
