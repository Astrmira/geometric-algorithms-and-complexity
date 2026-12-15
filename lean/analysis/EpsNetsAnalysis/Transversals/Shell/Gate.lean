module

public import EpsNetsAnalysis.Transversals.Shell.Phase

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}

variable {R Q P₀ : ℕ}


def Gate (X : Finset I) (Y : I → ℝ) (σ : Bool) (a : ℝ) (m : ℕ) (ι : ℤ) :=
  ¬room X Y σ ι a m ∧ room X Y σ (ι+1) a m

theorem gate (s : ¬room X Y σ l a m) (v : room X Y σ r a m) :
    ∃ ι,Gate X Y σ a m ι := by
  have d : l < r := lt_of_not_ge fun t => s (v.up t)
  let U := (Icc l r).filter fun k => ¬room X Y σ k a m
  have u : l ∈ U := mem_filter.mpr ⟨mem_Icc.mpr ⟨le_rfl,d.le⟩,s⟩
  obtain ⟨z,t,p⟩ := exists_max_image U id ⟨l,u⟩
  obtain ⟨e,h⟩ := mem_filter.mp t
  obtain ⟨f,g⟩ := mem_Icc.mp e
  have w : z < r := g.lt_of_ne (fun j => h (j.symm ▸ v))
  refine ⟨z,h,?_⟩
  by_contra n
  have : z+1 ≤ z := p _ (mem_filter.mpr ⟨mem_Icc.mpr ⟨by omega,by omega⟩,n⟩)
  omega

theorem Gate.unique (u : Gate X Y σ a m ι) (v : Gate X Y σ a m δ) : ι=δ := by
  have e : ¬ι+1 ≤ δ := fun t => v.1 (u.2.up t)
  have f : ¬δ+1 ≤ ι := fun t => u.1 (v.2.up t)
  omega

theorem Gate.move (v : Gate X Y σ a m ι) (u : p ∈ block X Y σ ι a) :
    Gate X Y σ (Y p) m ι := by
  unfold Gate room at *
  rw [coincide X Y (member.mp u).2,coincide X Y
    (nested (show ι ≤ ι+1 by omega) (member.mp u).2)]
  exact v

theorem Gate.encloses (v : Gate X Y σ a (threshold X Y σ R l a) ι)
    (u : p ∈ block X Y σ (start b l i) a) (z : Last X Y σ R b l a i) :
    p ∈ block X Y σ ι a ∧ start b l i ≤ ι ∧ ι ≤ l := by
  have f : ¬ι+1 ≤ start b l i := fun t => z (v.2.up t)
  have e : ¬l ≤ ι := fun t => v.1 ((initial_room u R).up t)
  have h : start b l i ≤ ι := by omega
  exact ⟨along _ _ _ _ h u,h,by omega⟩

theorem Interior.restrict {U : Finset I} (h : Interior X S Y g b ξ t a i p)
    (m : p ∈ U) (u : U ⊆ X) : Interior U S Y g b ξ t a i p :=
  ⟨m,h.time,h.above,h.spare,fun _ d => h.inner _ (u d)⟩

end
end EpsNets3D.Transversals.Shell
