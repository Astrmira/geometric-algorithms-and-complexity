module

public import EpsNetsAnalysis.Transversals.Clones.Sites

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

variable {x y z ρ : ℝ}
open Filter Topology

def scaled (f : I → ℚ) (d : ℝ) (i : V I) :=
  if i.1 then d • T (f i.2) else U (f i.2)

omit [Fintype I] in
theorem scaled_one (f : I → ℚ) : scaled f 1 = node f := by
  ext i
  unfold scaled node
  rw [one_smul]

omit [Fintype I] in
theorem continuous_scaled (f : I → ℚ) (u : V I) :
    Continuous (fun d => scaled f d u) := by
  unfold scaled
  split <;> fun_prop

omit [Fintype I] in
theorem numeric (f : I → ℚ) (d : ℚ) (u : V I) (i : Fin 2) :
    ∃ q : ℚ, (q:ℝ) = scaled f d u i := by
  rcases u with ⟨b,j⟩
  let z := f j
  let t := z^2+(z⁻¹)^2
  cases b
  · cases i using Fin.cases
    · exact ⟨z/t,by simp [t,z,scaled,U,P]⟩
    next i =>
      fin_cases i
      exact ⟨z⁻¹/t,by simp [t,z,scaled,U,P]⟩
  cases i using Fin.cases
  · exact ⟨d*(z⁻¹/4),by simp [z,scaled,T]⟩
  next i =>
    fin_cases i
    exact ⟨d*(z/4),by simp [z,scaled,T]⟩

def Off (u v : V I) := u.1 = false ∧ v.1 = true ∧ u.2 = v.2

omit [Fintype I] in
theorem off_neg (f : I → ℚ) (l : ∀ i, 0 < (f i:ℝ)) (u v : V I)
    (o : Off u v) (r : d < 1) : margin (scaled f d u) (scaled f d v) < 0 := by
  rcases u with ⟨b,i⟩;rcases v with ⟨c,j⟩
  change b=false ∧ c=true ∧ i=j at o
  rcases o with ⟨rfl,rfl,rfl⟩
  have g := l i
  have z := P_pos g
  have t := pairing g g
  rw [sub_self,zero_pow (by decide : 2≠0)] at t
  have a := sub_eq_zero.mp ((mul_eq_zero.mp t).resolve_right (by positivity))
  change 2*inner ℝ (U (f i)) (d • T (f i)) - ‖U (f i)‖^2 < 0
  rw [real_inner_smul_right,mul_left_comm,a,U_norm g]
  exact sub_neg.mpr (mul_lt_of_lt_one_left (by positivity) r)

end
end EpsNets3D.Transversals.Clone
