module

public import EpsNetsAnalysis.TwoB.Base

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {l κ ε G u t x z : ℝ} {v : Curve}

theorem Close.bounds (h : Close v t u ε) (H : Accuracy l κ ε G)
    (ht : 0 < t) (hu : l ≤ u) (hv : u ≤ 1) :
    0 < v.a ∧ l/2*t ≤ v.b ∧ v.b ≤ 2*t ∧ v.a ≤ 2 := by
  have he := H.eu
  have hp := H.lp
  have ha := abs_le.mp h.a
  have hb := abs_le.mp h.b
  refine ⟨by linarith, ?_, ?_, by linarith⟩
  · exact (le_div_iff₀ ht).mp (by linarith)
  · exact (div_le_iff₀ ht).mp (by linarith)

theorem Close.future (h : Close v t u ε) (H : Accuracy l κ ε G)
    (ht : 0 < t) (hu : l ≤ u) (hv : u ≤ 1) (hx : 0 < x) (hs : G*x ≤ t) :
    v.score κ x < -10 := by
  obtain ⟨a,b,_,_⟩ := h.bounds H ht hu hv
  have h1 : 50 ≤ κ * (v.b / x) := by
    rw [← mul_div_assoc]
    apply (le_div_iff₀ hx).mpr
    have h2 := mul_le_mul_of_nonneg_left hs (mul_pos H.kp H.lp).le
    have h3 := mul_le_mul_of_nonneg_right H.far hx.le
    linarith only [h2,h3,mul_le_mul_of_nonneg_left b H.kp.le]
  have hs' := suppressed H.kp (by linarith [H.k1]) h1
  unfold Curve.score Curve.raw
  linarith only [hs',a,mul_nonneg h.c0 hx.le]

theorem Close.past (h : Close v t u ε) (H : Accuracy l κ ε G)
    (ht : 0 < t) (hu : l ≤ u) (hv : u ≤ 1) (hx : 0 < x) (hs : G*t ≤ 2*x) :
    v.score κ x < -(l/2) := by
  obtain ⟨_,_,b,_⟩ := h.bounds H ht hu hv
  have big : 100 ≤ l*G := by
    linarith only [H.far,mul_le_mul_of_nonneg_right (show κ ≤ 1 by linarith [H.k1])
      (mul_pos H.lp H.gp).le]
  have hb : v.b / x ≤ l / 8 := by
    apply (div_le_iff₀ hx).mpr
    linarith only [b,mul_le_mul_of_nonneg_left hs H.lp.le,
      mul_le_mul_of_nonneg_right big ht.le, mul_pos H.lp hx]
  unfold Curve.score Curve.raw
  linarith only [hb,(abs_le.mp h.a).1,hu,H.eu,H.lp,mul_nonneg h.c0 hx.le,
    mul_nonneg H.kp.le (sq_nonneg (v.b / x))]

theorem Close.near (h : Close v t u ε) (H : Accuracy l κ ε G)
    (ht : 0 < t) (hu : l ≤ u) (hv : u ≤ 1) (hz : 3/4 ≤ z) (h1 : z ≤ 1) :
    -(l/2) < v.score κ (z*t) := by
  obtain ⟨_,b0,b,_⟩ := h.bounds H ht hu hv
  have hp : 0 < v.b := lt_of_lt_of_le (by have := H.lp; positivity) b0
  have hz' : 0 < z := by linarith
  have hx := mul_pos hz' ht
  have ht1 : z*t ≤ t := by nlinarith
  have hm : v.b / t ≤ v.b / (z*t) := div_le_div_of_nonneg_left hp.le hx ht1
  have hb : v.b / (z*t) ≤ 3 := (div_le_iff₀ hx).mpr (by nlinarith)
  have low : 0 ≤ v.b / (z*t) := (div_pos hp hx).le
  have bd : (v.b / (z*t))^2 ≤ 9 := by nlinarith
  have hs := mul_le_mul_of_nonneg_left ht1 h.c0
  have hra := (abs_le.mp (h.raw_bound ht)).1
  unfold Curve.score Curve.raw at *
  linarith only [hra,hm,hs,mul_le_mul_of_nonneg_left bd H.kp.le,H.ku,H.eu,H.lp]

def Curve.out (v : Curve) (K : ℝ) : Curve := ⟨K*v.b, 1 + K*v.a, K*v.c⟩
def Curve.ins (v : Curve) (α δ t d : ℝ) : Curve :=
  ⟨α*(δ*t)*v.b, α*v.a-d, α*v.c/(δ*t)+4/t⟩

theorem Curve.out_score (v : Curve) (K κ x : ℝ) :
    (v.out K).score κ x = K * v.score (κ*K) x - 1 := by
  unfold score raw out
  simp only [div_eq_mul_inv]
  ring

theorem Curve.ins_score (v : Curve) (α δ t d κ x : ℝ)
    (hδ : 0 < δ) (ht : 0 < t) (hx : 0 < x) :
    (v.ins α δ t d).score κ (δ*t*x) = α * v.score (κ*α) x - 4*δ*x + d := by
  unfold score raw ins
  dsimp only
  field_simp
  ring

theorem Curve.out_past (h : Close v t 1 ε) (H : Accuracy l κ ε G) (ht : 0 < t)
    (ha : 1 ≤ v.a) (hx : 0 < x) (hs : G*t ≤ x) :
    v.score κ x < -(1/2) := by
  have hb := (h.bounds H ht H.lu le_rfl).2.2.1
  have ht2 := mul_le_mul_of_nonneg_right H.big ht.le
  have hu : v.b/x < 1/2 := (div_lt_iff₀ hx).mpr (by linarith)
  unfold score raw
  linarith only [ha,hu,mul_nonneg h.c0 hx.le,mul_nonneg H.kp.le (sq_nonneg (v.b/x))]

theorem Curve.ins_past {t₀ δ : ℝ} (h : Close v t u ε) (H : Accuracy l κ ε G)
    (ht : 0 < t) (hu : l ≤ u) (hv : u ≤ 1) (ht₀ : 0 < t₀)
    (hc : 4/t₀ ≤ v.c) (hδ : δ ≤ 1/100) (hs : t ≤ δ*t₀) (hx : 3/4*t₀ ≤ x) :
    v.score κ x < -2 := by
  have hx0 : 0 < x := by linarith
  obtain ⟨a,_,b,_⟩ := h.bounds H ht hu hv
  have he : v.b / x ≤ 1/2 := by
    apply (div_le_iff₀ hx0).mpr
    linarith only [b,hs,mul_le_mul_of_nonneg_right hδ ht₀.le,ht₀,hx]
  have cb : 3 ≤ v.c*x := by
    apply le_trans _ (mul_le_mul_of_nonneg_right hc hx0.le)
    rw [div_mul_eq_mul_div, le_div_iff₀ ht₀]
    linarith
  unfold score raw
  linarith only [he,a,cb,mul_nonneg H.kp.le (sq_nonneg (v.b/x))]

/-- 旧端口上平移前的主项是严格凹二次式。 -/
theorem cut_error {τ ω : ℝ} (h : Close v t u ε) (H : Accuracy l κ ε G)
    (ht : 0 < t) (hu : l ≤ u) (hv : u ≤ 1) (hp : 0 < ω)
    (hk : κ ≤ ω / 500) (he : ε ≤ ω / 1000)
    (htau : 0 ≤ τ) (htau' : τ ≤ 2) (e : z = 1 - κ*τ) :
    |(v.score κ (z*t) - v.raw t)/κ - (τ*u-u^2)| < ω/3 := by
  have hz : 3/4 ≤ z := by nlinarith [H.kp,H.k1]
  have hz0 : 0 < z := by linarith
  have hz1 : z ≤ 1 := by nlinarith [H.kp]
  have heq : (v.score κ (z*t) - v.raw t)/κ =
      τ * (v.b/(z*t) + v.c*t) - (v.b/(z*t))^2 := by
    unfold Curve.score Curve.raw
    rw [div_eq_iff (ne_of_gt H.kp)]
    field_simp
    rw [e]
    ring
  have H0 := H.lp
  have b := abs_le.mp h.b
  have aux : |v.b/(z*t) - u| ≤ 2*ε + 4*κ := by
    rw [show v.b/(z*t) = (v.b/t)/z by ring, abs_le]
    constructor
    · rw [le_sub_iff_add_le,le_div_iff₀ hz0]
      have a := mul_le_mul_of_nonneg_right hz (show 0 ≤ 2*ε + 4*κ by linarith [H.ep,H.kp])
      linarith only [a,b.1,mul_le_mul_of_nonneg_left hz1 (H0.le.trans hu),H.ep,H.kp]
    · rw [sub_le_iff_le_add,div_le_iff₀ hz0]
      have a := mul_le_mul_of_nonneg_right hz (show 0 ≤ 2*ε + 4*κ by linarith [H.ep,H.kp])
      have k : u*(1-z) ≤ 2*κ := by nlinarith [H.kp]
      linarith only [a,b.2,k,H.ep,H.kp]
  have bpos := (h.bounds H ht hu hv).2.1
  have b0 : 0 ≤ v.b/(z*t) := div_nonneg
    (le_trans (by have := H.lp; positivity) bpos) (by positivity)
  have bs : |τ - (v.b/(z*t) + u)| ≤ 5 := by
    have e1 := (abs_le.mp aux).2
    rw [abs_le]
    constructor <;> linarith [H.e1,H.k1]
  have ax := mul_le_mul aux bs (abs_nonneg _) (by linarith [H.ep,H.kp])
  rw [← abs_mul] at ax
  have ca : 0 ≤ τ*(v.c*t) := mul_nonneg htau (mul_nonneg h.c0 ht.le)
  have cb := mul_le_mul htau' h.c (mul_nonneg h.c0 ht.le) (by norm_num)
  rw [heq,abs_lt]
  have a := abs_le.mp ax
  constructor <;> linarith only [a.1,a.2,hp,hk,he,ca,cb]

end
end EpsNets3D.TwoB
