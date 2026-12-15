module

public import EpsNetsAnalysis.Transversals.Heights.Relations

@[expose] public section

namespace EpsNets3D.Transversals.Heights
noncomputable section
open scoped Classical
open Finset

variable {E : Type} [AddCommGroup E] [Module ℝ E] [FiniteDimensional ℝ E]
  {v : Row → E}

theorem constrained (v : Row → E) (d : Module.finrank ℝ E ≤ 4) (k : Fin 3) :
    ∃ w, Rel v w ∧ w ≠ 0 ∧ w (false,k) = 0 := by
  have m : ¬ LinearIndependent ℝ (fun i : Row => (v i,if i=(false,k) then (1:ℝ) else 0)) := by
    intro h
    have t := h.fintype_card_le_finrank
    simp [Row,Module.finrank_prod] at t
    omega
  obtain ⟨w,h,i,r⟩ := Fintype.not_linearIndependent_iff.mp m
  refine ⟨w,?_,fun z => r (congrFun z i),?_⟩
  · simpa only [Rel,map_sum,map_smul,map_zero,LinearMap.coe_fst] using
      congrArg (LinearMap.fst ℝ E ℝ) h
  simpa [map_sum,map_smul,ite_mul,mul_ite] using congrArg (LinearMap.snd ℝ E ℝ) h

-- 在前两个不同位置分别令系数为零，再线性组合消去第三个位置。
theorem rank_obstruction (h : Rich v) (d : Module.finrank ℝ E ≤ 4) : False := by
  obtain ⟨w,r,n,e⟩ := constrained v d 0
  obtain ⟨u,s,m,f⟩ := constrained v d 1
  have p := same_sign h r n 0 1 2 (by decide) (by decide) (by decide) e
  have q := same_sign h s m 1 0 2 (by decide) (by decide) (by decide) f
  let z : Row → ℝ := fun i => u (false,2)*w i-w (false,2)*u i
  have v₀ : z (false,0)*z (false,1) < 0 := by
    dsimp [z]
    rw [e,f]
    nlinarith only [mul_pos p q]
  have v₁ : Rel v z := by
    unfold Rel at *
    simp only [z,sub_smul,mul_smul,sum_sub_distrib,← smul_sum,r,s,smul_zero,sub_zero]
  have v₂ : z ≠ 0 := by
    intro a
    simp [a] at v₀
  exact v₀.not_ge (same_sign h v₁ v₂ 2 0 1 (by decide) (by decide) (by decide)
    (by unfold z; ring)).le

end
end EpsNets3D.Transversals.Heights
