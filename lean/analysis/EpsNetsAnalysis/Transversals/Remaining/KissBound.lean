module

public import EpsNetsAnalysis.Transversals.Remaining.KissLegendre
public import EpsNetsAnalysis.Transversals.Remaining.KissRow
public import EpsNetsAnalysis.Transversals.Remaining.DistanceGreedy

@[expose] public section
namespace EpsNets3D.Transversals.Kissing
open Finset Nav
open scoped Classical
noncomputable section

theorem expansion (t : ℝ) :
    f t - 500 = 935*leg1 t + 1750*leg2 t + 942*leg3 t + 997*leg4 t +
      35*leg5 t + 193*leg9 t := by
  unfold f leg1 leg2 leg3 leg4 leg5 leg9
  ring

theorem kernel : Positive (fun x y w => f (w+x*y)-500) := by
  intro ι s v h
  simp only [expansion,sum_add_distrib,← mul_sum]
  have a := pos1 h
  have b := pos2 h
  have c := pos3 h
  have d := pos4 h
  have e := pos5 h
  have k := pos9 h
  linarith

variable {I : Type} {s : Finset I} {v : I → Space 3}

theorem Code.lower (c : Code s v) : 500 * (s.card:ℝ)^2 ≤
    ∑ i ∈ s, ∑ j ∈ s, f (inner ℝ (v i) (v j)) := by
  have h := kernel (x:=v) (S:=s) c.unit
  have e (i j : I) : inner ℝ (v i) (v j) =
      v i 0 * v j 0 + v i 1 * v j 1 + v i 2 * v j 2 := by
    rw [Nav.inner_sum,Fin.sum_univ_three]
  simp only [e]
  simp only [sum_sub_distrib,sum_const,nsmul_eq_mul] at h
  linarith

/-- 三维单位球面上相互距离至少一的点至多十二个，包含内积等于二分之一的情形。 -/
theorem Code.twelve (c : Code s v) : s.card ≤ 12 := by
  have h := c.lower.trans c.bill
  by_contra! q
  have a : 13 ≤ (s.card:ℝ) := by exact_mod_cast show 13 ≤ s.card by omega
  nlinarith

theorem spheres (S : Finset (Space 3)) (u : ∀ x ∈ S, ‖x‖ = 1)
    (p : ∀ x ∈ S, ∀ y ∈ S, x ≠ y → 1 ≤ dist x y) : S.card ≤ 12 := by
  apply Code.twelve (v:=id)
  constructor
  · intro x h
    simp [u x h]
  intro x a y b n
  have h := p x a y b n
  rw [dist_eq_norm] at h
  have e := norm_sub_sq_real x y
  rw [u _ a,u _ b] at e
  change inner ℝ x y ≤ _
  nlinarith

theorem from_run (ok : Valid v) (h : Cube.Run v s) : Code s (axis ∘ v) := by
  constructor
  · intro i _
    simp [axis_norm (ok i)]
  intro i hi j hj e
  have b : 1 ≤ dist (axis (v i)) (axis (v j)) := by
    rcases h.2 i hi j hj e with ⟨a,b⟩|⟨a,b⟩
    · exact (axis_far (ok i) (ok j) a b).1
    rw [dist_comm]
    exact (axis_far (ok j) (ok i) a b).1
  rw [dist_eq_norm] at b
  have k := norm_sub_sq_real (axis (v i)) (axis (v j))
  rw [axis_norm (ok i),axis_norm (ok j)] at k
  change inner ℝ (axis (v i)) (axis (v j)) ≤ _
  nlinarith

theorem small_budget [Fintype I] (ok : Valid v) : opt (Eucl v) ≤ 12 := by
  obtain ⟨G,h⟩ := GreedyCap.exists_run ok
  have c : Cover (Eucl v) G := by
    intro i
    obtain ⟨j,l,k,_⟩ := h.1 i
    exact ⟨j,l,k⟩
  exact c.opt_le.trans (from_run ok h).twelve

end
end EpsNets3D.Transversals.Kissing
