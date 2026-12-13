module

public import EpsNetsAnalysis.TwoB.CarrierPositive

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Upper
open scoped ContDiff

variable {x y : ℝ → ℝ} {w : Wt} {t l h a b : ℝ}

def ellipse (u : 0 < w 0) (v : 0 < w 1) (d : 0 < size w) : Ell :=
  ⟨ox w,oy w,Real.sqrt (size w / w 0),Real.sqrt (size w / w 1),
    Real.sqrt_pos.mpr (div_pos d u),Real.sqrt_pos.mpr (div_pos d v)⟩

theorem ellipse_ratio (u : 0 < w 0) (v : 0 < w 1) (d : 0 < size w) (ph : 0 < h)
    (s : cone l h w) : allowed l h (ellipse u v d) := by
  have p := (ellipse u v d).a_pos
  have q := (ellipse u v d).b_pos
  refine ⟨le_of_sq_le_sq ?_ p.le,le_of_sq_le_sq ?_ (mul_pos ph q).le⟩
  · simp only [ellipse,mul_pow,Real.sq_sqrt (div_pos d u).le,Real.sq_sqrt (div_pos d v).le]
    field_simp
    linarith only [s.2.2.1]
  · simp only [ellipse,mul_pow,Real.sq_sqrt (div_pos d u).le,Real.sq_sqrt (div_pos d v).le]
    field_simp
    linarith only [s.2.2.2]

theorem ellipse_level (u : 0 < w 0) (v : 0 < w 1) (d : 0 < size w) (x y : ℝ → ℝ) :
    level x y (ellipse u v d) = fun r => (size w)⁻¹ * form (basis x y) w r := by
  funext r
  rw [form_sq u v]
  simp only [level,radialSq,ellipse,div_pow,Real.sq_sqrt (div_pos d u).le,
    Real.sq_sqrt (div_pos d v).le]
  field_simp

/-- 固定紧弧上的统一线性界若失败，某枚真椭圆必须与弧无限阶接触。
    轴比可落在桶端点。非零曲率排除仿射极限与退化成点的二次式。 -/
theorem contact (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y)
    (r : ∀ t ∈ Set.Icc a b, bent x y t) (p : 0 < l) (ph : l ≤ h)
    (z : ¬linear x y (Set.Icc a b) (allowed l h)) :
    ∃ E : Ell, allowed l h E ∧ ∃ t ∈ Set.Icc a b, flatAt (level x y E) t := by
  obtain ⟨w,s,t,q,g⟩ := cone_obstruction m n p z
  obtain ⟨u,v⟩ := coeff_positive m n (r t q) g s p
  have d := size_pos m n (r t q) g u v
  refine ⟨ellipse u v d,ellipse_ratio u v d (p.trans_le ph) s.2,t,q,?_⟩
  intro k
  rw [ellipse_level,iteratedDeriv_const_mul_field,g k,mul_zero]

theorem no_contact_linear (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y)
    (r : ∀ t ∈ Set.Icc a b, bent x y t) (p : 0 < l) (ph : l ≤ h)
    (q : ∀ E, allowed l h E → ∀ t ∈ Set.Icc a b, ¬flatAt (level x y E) t) :
    linear x y (Set.Icc a b) (allowed l h) := by
  by_contra z
  obtain ⟨E,u,t,w,d⟩ := contact m n r p ph z
  exact q E u t w d

end
end EpsNets3D.TwoB.Carrier
