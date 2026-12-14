module

public import EpsNetsAnalysis.Transversals.Remaining.FixEdges

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {d : Stars.Task I} {u : I} {C : Finset I}
  {S : Graph I} {A : I → Graph I}

def bonus (d : Stars.Task I) (C : Finset I) (A : I → Graph I) (u v : I) :=
  if u ∈ C ∧ v ∉ C ∧ asks d v u then extra (count d C (change A u ∅) v) else 0

omit [Fintype I] in
theorem bonus_le (d : Stars.Task I) (C : Finset I) (A : I → Graph I) (u v : I) :
    bonus d C A u v ≤ 3 := by
  unfold bonus extra
  split_ifs <;> omega

omit [Fintype I] in
theorem marginal (d : Stars.Task I) (C : Finset I) (A : I → Graph I) (u v : I) (S : Graph I) :
    value (count d C (change A u S) v) =
    value (count d C (change A u ∅) v) + if {u,v} ∈ S then bonus d C A u v else 0 := by
  by_cases h : u ∈ C
  · have r := change_sum (f:=fun i => mark d C i v) (A:=A) (S:=S) h
    have t := change_sum (f:=fun i => mark d C i v) (A:=A) (S:=∅) h
    have z : mark d C u v ∅ = 0 := by simp [mark]
    have a : count d C (change A u S) v = count d C (change A u ∅) v + mark d C u v S := by
      unfold count
      omega
    rw [a]
    by_cases m : {u,v} ∈ S
    · by_cases g : v ∉ C ∧ asks d v u
      · simp [mark,m,bonus,h,g.1,g.2,rise]
      rcases not_and_or.mp g with f|f
      · simp [mark,m,bonus,not_not.mp f]
      simp [mark,m,bonus,f]
    simp [mark,m]
  have e : count d C (change A u S) v = count d C (change A u ∅) v :=
    sum_congr rfl (fun i m => by
      have n : i ≠ u := fun r => h (r ▸ m)
      simp [change,n])
  simp [e,bonus,h]

theorem image_score (q : d.row u S) (f : I → ℕ) :
    ∑ v, (if {u,v} ∈ S then f v else 0) = ∑ e ∈ S, f (farEnd u e) := by
  have a (e) (m : e ∈ S) : farEnd u e ≠ u ∧ e = {u,farEnd u e} :=
    far_spec (d.simple e (inc.mp (q.1 m)).1) (inc.mp (q.1 m)).2
  have k : univ.filter (fun v => {u,v} ∈ S) = S.image (farEnd u) := by
    ext v
    simp only [mem_filter,mem_univ,true_and,mem_image]
    constructor
    · intro m
      have l : v ≠ u := fun e => by
        have p := d.simple _ (inc.mp (q.1 m)).1
        simp [e] at p
      exact ⟨_,m,far_pair l⟩
    rintro ⟨e,m,rfl⟩
    rw [← (a e m).2]
    exact m
  rw [← sum_filter,k,sum_image]
  intro e m t n r
  exact (a e m).2.trans ((congrArg (fun v => ({u,v} : Finset I)) r).trans (a t n).2.symm)

end
end EpsNets3D.Transversals.Choice
