module

public import EpsNetsAnalysis.Transversals.Stability.Active

@[expose] public section

namespace EpsNets3D.Transversals.Stability
noncomputable section
open scoped Classical
open Finset Nav Filter Topology

variable {I : Type} {d : ℕ} {v : I → Space d} {S : Finset I}


abbrev Coeff (d : ℕ) := Space d × ℝ × ℝ

def lifted (v : I → Space d) : Option I → Coeff d →ₗ[ℝ] ℝ
  | none => { toFun := fun x => x.2.2, map_add' := by intros; rfl, map_smul' := by intros; rfl }
  | some i =>
    { toFun := fun x => 2*inner ℝ (v i) x.1 + x.2.1 - x.2.2*‖v i‖^2
      map_add' := by intros; simp only [Prod.fst_add,Prod.snd_add,inner_add_right];ring
      map_smul' := by intros; simp only [Prod.smul_fst,Prod.smul_snd,inner_smul_right,smul_eq_mul,RingHom.id_apply];ring }

def sign (S : Finset I) : Option I → ℝ
  | none => 1
  | some i => if i ∈ S then 1 else -1

theorem sign_ne (S : Finset I) : ∀ i, sign S i ≠ 0 := by
  rintro (_|i)
  · exact one_ne_zero
  simp [sign]
  split <;> norm_num

def OpenTrace (v : I → Space d) (S : Finset I) :=
  ∃ c : Space d, ∃ r : ℝ, 0 < r ∧ ∀ i, i ∈ S ↔ dist (v i) c < r

theorem power (v : I → Space d) (i : I) (c : Space d) (u : ℝ) :
    lifted v (some i) (c,u,1) = u + ‖c‖^2 - dist (v i) c ^ 2 := by
  simp [lifted,dist_eq_norm,norm_sub_sq_real]
  ring

theorem realize (m : S.Nonempty) (h : OpenTrace v S) : Pattern (lifted v) (sign S) := by
  obtain ⟨c,r,p,t⟩ := h
  obtain ⟨i,w,e⟩ := exists_max_image S (fun j => dist (v j) c) m
  let R := (dist (v i) c + r)/2
  have b := (t i).mp w
  have a : 0 < R := by unfold R; positivity
  refine ⟨(c,R^2-‖c‖^2,1),?_⟩
  rintro (_|j)
  · change (0:ℝ) < 1*1
    norm_num
  rw [power,sign]
  by_cases y : j ∈ S
  · have z : dist (v j) c < R := by unfold R;linarith [e j y]
    rw [ite_eq_left y]
    nlinarith [dist_nonneg (x:=v j) (y:=c)]
  have z : R < dist (v j) c := by
    unfold R
    linarith [not_lt.mp (mt (t j).mpr y)]
  rw [ite_eq_right y]
  nlinarith

theorem decode (m : S.Nonempty) (h : Pattern (lifted v) (sign S)) : OpenTrace v S := by
  obtain ⟨x,h⟩ := h
  have p : 0 < x.2.2 := by
    have t : 0 < 1*x.2.2 := h none
    linarith
  let c := (x.2.2)⁻¹ • x.1
  let u := (x.2.2)⁻¹ * x.2.1
  have a (i : I) : 0 < (if i ∈ S then (1:ℝ) else -1) * (u+‖c‖^2 - dist (v i) c ^ 2) := by
    rw [←power,show (c,u,(1:ℝ)) = (x.2.2)⁻¹ • x by
      exact Prod.ext rfl (Prod.ext rfl (inv_mul_cancel₀ p.ne').symm),map_smul,smul_eq_mul,mul_left_comm]
    exact mul_pos (by positivity) (h (some i))
  obtain ⟨i,e⟩ := m
  have b := a i
  rw [ite_eq_left e] at b
  have z : 0 < u+‖c‖^2 := by nlinarith [sq_nonneg (dist (v i) c)]
  refine ⟨c,Real.sqrt (u+‖c‖^2),Real.sqrt_pos.mpr z,fun j => ?_⟩
  rw [Real.lt_sqrt (dist_nonneg)]
  have t := a j
  by_cases q : j ∈ S
  · rw [ite_eq_left q] at t
    exact iff_of_true q (by linarith)
  rw [ite_eq_right q] at t
  exact iff_of_false q (by linarith)

end
end EpsNets3D.Transversals.Stability
