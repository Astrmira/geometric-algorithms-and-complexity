module

public import EpsNetsAnalysis.TwoB.Scores

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {u κ ε l G t δ α ξ x D ω r d : ℝ} {v : Curve}

/-- 外列在新端口的共同值给出内列的一次项修正。 -/
def correction (v : Curve) (D δ t x α r : ℝ) : ℝ :=
  (v.out (δ*D)).raw (δ*t*x) - α*r + 4*δ*x

theorem out_control (H : Accuracy l κ ε G) (h : Close v t u ε)
    (hu : l ≤ u) (hu' : u ≤ 1) (ht : 0 < t) (hx : 0 < x) (hx' : x ≤ 1)
    (hd : 0 < δ) (hd' : δ ≤ ξ/100) (hD : 0 < D) (hD' : D ≤ 2)
    (hw : ω ≤ 1) (hξ : ξ ≤ ω/100) (hs : D*ε ≤ ξ*x/100) (hr : |α*r| ≤ ω/10)
    (he : D*u = x*(1+α*r)) :
    Close (v.out (δ*D)) (δ*t*x) 1 ω ∧
    |correction v D δ t x α r| ≤ ξ ∧ 1 ≤ (v.out (δ*D)).a := by
  obtain ⟨ha,_,_,ha'⟩ := h.bounds H ht hu hu'
  have hb : |(v.out (δ*D)).b / (δ*t*x) - (1+α*r)| ≤ ξ/100 := by
    have z : (v.out (δ*D)).b / (δ*t*x) - (1+α*r) = D * (v.b/t - u) / x := by
      unfold Curve.out
      dsimp only
      field_simp
      linear_combination t*he
    rw [z,abs_div,abs_mul,abs_of_pos hD,abs_of_pos hx,div_le_iff₀ hx]
    linarith only [hs,mul_le_mul_of_nonneg_left h.b hD.le]
  have k0 := mul_pos hd hD
  have ks : δ*D ≤ 2*δ := by nlinarith
  have za : 1 ≤ (v.out (δ*D)).a := by
    change 1 ≤ 1 + δ*D*v.a
    linarith only [mul_pos k0 ha]
  have aa : (v.out (δ*D)).a ≤ 1 + 4*δ := by
    change 1 + δ*D*v.a ≤ 1 + 4*δ
    linarith only [mul_le_mul_of_nonneg_left ha' k0.le,ks]
  have zc : 0 ≤ (v.out (δ*D)).c := mul_nonneg k0.le h.c0
  have wt : 0 ≤ (v.out (δ*D)).c * (δ*t*x) := mul_nonneg zc (by positivity)
  have ac : (v.out (δ*D)).c * (δ*t*x) ≤ 2*δ := by
    change δ*D*v.c*(δ*t*x) ≤ 2*δ
    have small : δ ≤ 1 := by linarith
    have w : δ*t*x ≤ t := by
      calc
        _ ≤ 1*t*1 := by gcongr
        _ = _ := by ring
    have g : v.c * (δ*t*x) ≤ 1 :=
      (mul_le_mul_of_nonneg_left w h.c0).trans (h.c.trans (by linarith [H.e1]))
    linarith only [mul_le_mul_of_nonneg_left g k0.le,ks]
  have y := abs_le.mp hb
  have yr := abs_le.mp hr
  refine ⟨⟨?_,?_,zc,by linarith⟩,?_,za⟩
  · rw [abs_le]
    constructor <;> linarith
  · rw [abs_le]
    constructor <;> linarith
  · unfold correction Curve.raw
    rw [abs_le]
    constructor <;> linarith [mul_pos hd hx, mul_le_mul_of_nonneg_left hx' hd.le]

theorem ins_control (h : Close v x (u/α) (ε/100))
    (hα : 0 < α) (hα' : α ≤ 1/100) (ht : 0 < t) (hx : 0 < x) (hx' : x ≤ 1)
    (hd : 0 < δ) (hd' : δ ≤ ξ/100) (hξ : ξ ≤ ε/100) (he : |d| ≤ ξ) :
    Close (v.ins α δ t d) (δ*t*x) u ε ∧ 4/t ≤ (v.ins α δ t d).c := by
  have b : (v.ins α δ t d).b / (δ*t*x) - u = α * (v.b / x - u/α) := by
    unfold Curve.ins
    dsimp only
    field_simp
  have a : (v.ins α δ t d).a - u = α * (v.a-u/α) - d := by
    unfold Curve.ins
    dsimp only
    field_simp
    ring
  have c : (v.ins α δ t d).c * (δ*t*x) = α * (v.c*x) + 4*δ*x := by
    unfold Curve.ins
    dsimp only
    field_simp
  have w : 4/t ≤ (v.ins α δ t d).c :=
    le_add_of_nonneg_left (div_nonneg (mul_nonneg hα.le h.c0) (by positivity))
  have y : ε/100 * α ≤ ε/100 := by
    apply mul_le_of_le_one_right <;> linarith
  refine ⟨⟨?_,?_,le_trans (by positivity) w,?_⟩,w⟩
  · rw [b,abs_mul,abs_of_pos hα]
    linarith only [mul_le_mul_of_nonneg_left h.b hα.le,y,hd,hd',hξ]
  · rw [a]
    have k := abs_sub (α * (v.a-u/α)) d
    rw [abs_mul,abs_of_pos hα] at k
    linarith only [k,he,mul_le_mul_of_nonneg_left h.a hα.le,y,hd,hd',hξ]
  · rw [c]
    linarith only [mul_le_mul_of_nonneg_left h.c hα.le,
      mul_le_mul_of_nonneg_left hx' hd.le,y,hd,hd',hξ]

theorem ins_tie (w : Curve) (h : v.raw x = r) (ht : 0 < t) (hd : 0 < δ) (hx : 0 < x) :
    (v.ins α δ t (correction w D δ t x α r)).raw (δ*t*x) =
       (w.out (δ*D)).raw (δ*t*x) := by
  rw [← h]
  unfold Curve.ins correction Curve.raw
  dsimp only
  field_simp
  ring

end
end EpsNets3D.TwoB
