module

public import EpsNetsAnalysis.Transversals.FullCubic.Differences

@[expose] public section

namespace EpsNets3D.Transversals.Scroll
noncomputable section
open scoped Classical
open Finset TwoB FullCubic

structure Test where
  a : ℝ
  b : ℝ
  c : ℝ
  m : ℝ
  n : ℝ
  guard : ℝ
  slope_pos : 0 < n
  past : 0 < m+n*guard

def den (f : Test) (x : ℝ) := f.m + f.n*x

def score (f : Test) (p : ℝ × ℝ) :=
  f.a + p.1*(f.b + p.1*f.c) + den f p.1 * p.2

def clipped (f : Test) (p : ℝ × ℝ) : Prop := f.guard < p.1 ∧ score f p < 0

def onlyHit (f g : Test) (p : ℝ × ℝ) : Prop := clipped f p ∧ ¬ clipped g p

def cross (f g : Test) : CubicPoly :=
  ⟨f.m*g.a, f.m*g.b+f.n*g.a, f.m*g.c+f.n*g.b, f.n*g.c⟩

theorem determinant (f g : Test) (p : ℝ × ℝ) :
    gap (cross f g) (cross g f) p.1 = den f p.1 * score g p - den g p.1 * score f p := by
  unfold gap cross score den CubicPoly.eval
  dsimp only
  ring

variable {f g : Test} {p a b c d e : ℝ × ℝ}

theorem after {x : ℝ} (h : f.guard < x) : 0 < den f x := by
  unfold den
  linarith only [f.past,mul_lt_mul_of_pos_left h f.slope_pos]

theorem positive (h : onlyHit f g p) (hg : g.guard < p.1) :
    0 < gap (cross f g) (cross g f) p.1 := by
  have hk : 0 ≤ score g p := le_of_not_gt fun e => h.2 ⟨hg,e⟩
  rw [determinant]
  exact sub_pos.mpr ((mul_neg_of_pos_of_neg (after hg) h.1.2).trans_le
    (mul_nonneg (after h.1.1).le hk))

theorem negative (h : onlyHit g f p) (hf : f.guard < p.1) :
    gap (cross f g) (cross g f) p.1 < 0 := by
  have he := positive h hf
  unfold gap at *
  linarith

-- 若首个专有命中位于对方起点之前，用更早的守卫补上五项比较的第一项。
theorem clipped_exclusion
    (hg : f.guard < g.guard → den g f.guard ≤ 0 ∧
      ∃ y : ℝ, 0 ≤ score f (f.guard,y) ∧ 0 < score g (f.guard,y))
    (h₁ : a.1 < b.1) (h₂ : b.1 < c.1) (h₃ : c.1 < d.1) (h₄ : d.1 < e.1)
    (ha : onlyHit f g a) (hb : onlyHit g f b) (hc : onlyHit f g c)
    (hd : onlyHit g f d) (he : onlyHit f g e) : False := by
  have hB := negative hb (ha.1.1.trans h₁)
  have hC := positive hc (hb.1.1.trans h₂)
  have hD := negative hd (hc.1.1.trans h₃)
  have hE := positive he (hd.1.1.trans h₄)
  by_cases hm : g.guard < a.1
  · exact no_alternation h₁ h₂ h₃ h₄ (hB.trans (positive ha hm)) (hB.trans hC)
      (hD.trans hC) (hD.trans hE)
  obtain ⟨hu,y,hv,hw⟩ := hg (ha.1.1.trans_le (le_of_not_gt hm))
  have hA : 0 < gap (cross f g) (cross g f) f.guard := by
    rw [determinant f g (f.guard,y)]
    exact sub_pos.mpr ((mul_nonpos_of_nonpos_of_nonneg hu hv).trans_lt (mul_pos f.past hw))
  exact no_alternation (ha.1.1.trans h₁) h₂ h₃ h₄ (hB.trans hA) (hB.trans hC)
    (hD.trans hC) (hD.trans hE)

end
end EpsNets3D.Transversals.Scroll
