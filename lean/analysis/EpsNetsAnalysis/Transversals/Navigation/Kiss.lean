module

public import EpsNetsAnalysis.Transversals.Navigation.Euclid
public import EpsNetsAnalysis.Transversals.Navigation.Greedy

@[expose] public section

namespace EpsNets3D.Transversals.Nav
noncomputable section
open scoped Classical
open Finset


variable {I J K D : Type} {R : I → J → Prop} {S T : Finset I}
  {w : I → ℝ} {y : J → ℝ} {i : I} {j : J} {B : ℝ} {n : ℕ}

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x : I → H} {u v : H}

structure Spherical (A : Finset H) : Prop where
  unit : ∀ u ∈ A, ‖u‖ = 1
  sep : ∀ u ∈ A, ∀ v ∈ A, u ≠ v → 1 ≤ dist u v

def amounts (H : Type) [NormedAddCommGroup H] [InnerProductSpace ℝ H] :=
  {n : ℕ | ∃ A : Finset H, Spherical A ∧ A.card = n}

def kiss (H : Type) [NormedAddCommGroup H] [InnerProductSpace ℝ H] :=
  sSup (amounts H)

variable [FiniteDimensional ℝ H]

theorem bounded : BddAbove (amounts H) := by
  obtain ⟨P,_,f,g⟩ := (isCompact_sphere (0:H) 1).finite_cover_balls
    (by norm_num : (0:ℝ) < 1/2)
  refine ⟨f.toFinset.card,?_⟩
  rintro _ ⟨A,u,rfl⟩
  have w (i : H) (h : i ∈ A) : ∃ z ∈ f.toFinset, dist i z < 1/2 := by
    have b : i ∈ Metric.sphere (0:H) 1 := by
      rw [Metric.mem_sphere,dist_zero_right];exact u.unit _ h
    simpa only [Set.mem_iUnion,exists_prop,Metric.mem_ball,Set.Finite.mem_toFinset] using g b
  choose! z a c using w
  apply card_le_card_of_injOn z a
  intro i v j t e
  by_contra l
  have d := c i v
  rw [e] at d
  have k := c j t
  rw [dist_comm] at k
  linarith [u.sep i v j t l,dist_triangle i (z j) j]

theorem Spherical.le {A : Finset H} (g : Spherical A) : A.card ≤ kiss H :=
  le_csSup bounded ⟨_,g,rfl⟩

theorem kissing_config (H : Type) [NormedAddCommGroup H] [InnerProductSpace ℝ H]
    [FiniteDimensional ℝ H] : ∃ A : Finset H, Spherical A ∧ A.card = kiss H :=
  Nat.sSup_mem (s:=amounts H) ⟨0,∅,⟨by simp,by simp⟩,rfl⟩ bounded

end
end EpsNets3D.Transversals.Nav
