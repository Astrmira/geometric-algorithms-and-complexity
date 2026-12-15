module

public import EpsNetsAnalysis.Transversals.Remaining.HeavyBox

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d : ℕ} {I : Type} [Fintype I] {X : I → Point d} {T : Finset I}

def liftedPoint (x : Point d) : Test (d+1) where
  toFun w := w 0 + w (Fin.succ 0)*(∑ i,(x i)^2) + ∑ i,w i.succ.succ*x i
  map_add' u v := by simp only [Pi.add_apply,add_mul,sum_add_distrib]; ring
  map_smul' l v := by
    simp only [Pi.smul_apply,smul_eq_mul,RingHom.id_apply,mul_add,mul_sum,mul_assoc]

def liftedBall (c : Point d) (ρ : ℝ) : Vec (d+1) :=
  Fin.cons (ρ-∑ i,(c i)^2) (Fin.cons (-1) fun i : Fin d => 2*c i)

theorem exact_score (x c : Point d) (ρ : ℝ) :
    liftedPoint x (liftedBall c ρ) = ρ - sqdist x c := by
  simp [liftedPoint,liftedBall,sqdist]
  simp_rw [sub_sq,sum_add_distrib,sum_sub_distrib]
  rw [show ∑ i,2*c i*x i = ∑ i,2*x i*c i from sum_congr rfl fun _ _ => by ring]
  ring

theorem strict_ball (h : ClosedTrace X T) : Strict (liftedPoint ∘ X) T := by
  obtain ⟨c,ρ,eq⟩ := h
  obtain ⟨l,hl,separate⟩ := margin (fun i => sqdist (X i) c-ρ)
  refine ⟨liftedBall c (ρ+l),?_⟩
  intro i
  by_cases m : i ∈ T
  · simp only [sgn,m,↓reduceIte,Function.comp_apply,exact_score]
    linarith [(eq i).mp m]
  · have p := lt_of_not_ge (mt (eq i).mpr m)
    have t := separate i (sub_pos.mpr p).ne'
    rw [abs_of_pos (sub_pos.mpr p)] at t
    simp only [sgn,m,↓reduceIte,Function.comp_apply,LinearMap.neg_apply,exact_score]
    linarith

end
end EpsNets3D.Transversals.GridEntropy
