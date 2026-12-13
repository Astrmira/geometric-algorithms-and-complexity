module

public import EpsNetsAnalysis.Transversals.Halfplane.Fan
public import EpsNetsAnalysis.Transversals.Halfplane.Cuts

@[expose] public section

namespace EpsNets3D.Transversals.Flat
noncomputable section
open scoped Classical
open Finset


open Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  [FiniteDimensional ℝ H] {A B P : Finset H} {u v q x : H}

variable {D : Half H} {F : J → Half H}

omit [FiniteDimensional ℝ H] in
theorem Private.sign (h : Private A u D) (w : H → ℝ) (o : ∀ a ∈ A, 0 ≤ w a)
    (k : w u = 0) : D.f (∑ a ∈ A, w a • a) ≤ (∑ a ∈ A,w a)*D.b := by
  rw [map_sum,sum_mul]
  refine sum_le_sum (fun a v => ?_)
  rw [map_smul,smul_eq_mul]
  by_cases e : a = u
  · simp [e,k]
  exact mul_le_mul_of_nonneg_left (le_of_not_gt (fun t => e (h.2 _ v t))) (o _ v)

/-- 若交中已有一个凸包内的点，所有同时满足各顶点私有测试的点均在该凸包中。 -/
theorem confined (m : finrank ℝ H < A.card) (e : x ∈ convexHull ℝ (A:Set H))
    (p : ∀ a ∈ A, ∃ D, Private A a D ∧ x ∈ inside D ∧ q ∈ inside D) :
    q ∈ convexHull ℝ (A:Set H) := by
  have dep : ¬ LinearIndepOn ℝ (fun u => u-q) (A:Set H) := by
    intro c
    have b : LinearIndependent ℝ (fun z : A => z.val-q) := c
    have v := b.fintype_card_le_finrank
    rw [Fintype.card_coe] at v
    exact m.not_ge v
  obtain ⟨g,d,l,r⟩ := orient dep
  obtain ⟨w,o,s,k⟩ := Finset.mem_convexHull'.mp e
  by_cases a : ∀ u ∈ A, 0 ≤ g u
  · have c : 0 < ∑ i ∈ A,g i := sum_pos' a r
    refine Finset.mem_convexHull'.mpr ⟨fun i => (∑ j ∈ A,g j)⁻¹ * g i,
      fun i y => mul_nonneg (by positivity) (a _ y),?_,?_⟩
    · rw [←mul_sum,inv_mul_cancel₀ c.ne']
    · simp only [mul_smul,←Finset.smul_sum,d,inv_smul_smul₀ c.ne']
  push Not at a
  obtain ⟨a,v,z⟩ := a
  obtain ⟨u,b,u',v',z',o'⟩ := trim w (fun i => -g i) o ⟨a,v,neg_pos.mpr z⟩
  obtain ⟨D,h,t,y⟩ := p u u'
  have s' := h.sign _ o' z'
  simp only [mul_neg,sub_neg_eq_add,sum_add_distrib,←mul_sum,s,add_smul,mul_smul,
    ←Finset.smul_sum,k,d,map_add,map_smul,smul_eq_mul] at s'
  have a0 : D.b < D.f x := t
  have g0 : D.b < D.f q := y
  linarith only [a0,s',mul_le_mul_of_nonneg_left g0.le (mul_nonneg v' l)]

end
end EpsNets3D.Transversals.Flat
