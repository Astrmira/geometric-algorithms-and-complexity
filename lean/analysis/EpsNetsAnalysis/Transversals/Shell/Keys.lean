module

public import EpsNetsAnalysis.Transversals.Shell.Walk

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

variable {K W h L₀ : ℝ}


abbrev Key := ℕ × ℤ × ℤ

def stamp (Y g : I → ℝ) (b : ℕ) (ι : ℤ) (σ τ : Bool) (i : ℕ) (p : I) : Key :=
  (i,row σ (rough b ι) Y i p,thin τ g i p)

def event (X : Finset I) (Y : I → ℝ) (b : ℕ) (ι : ℤ) (σ : Bool) (K : ℝ) (i : ℕ) (p : I) :=
  small X Y σ (rough b ι) (deep b ι) K (Y p) i

def pool (X : Finset I) (Y g : I → ℝ) (b : ℕ) (ι : ℤ) (σ τ : Bool) (K : ℝ) (k : Key) :=
  X.filter fun p => stamp Y g b ι σ τ k.1 p=k ∧ event X Y b ι σ K k.1 p

def keys (X : Finset I) (Y g : I → ℝ) (b : ℕ) (ι : ℤ) (σ τ : Bool) (K : ℝ) (D : ℕ) :=
  (range D).biUnion fun i => (X.filter (event X Y b ι σ K i)).image (stamp Y g b ι σ τ i)

variable {k : Key}

theorem pool_in : p ∈ pool X Y g b ι σ τ K k ↔
    p ∈ X ∧ stamp Y g b ι σ τ k.1 p=k ∧ event X Y b ι σ K k.1 p := mem_filter

theorem key_in (v : k ∈ keys X Y g b ι σ τ K D) :
    k.1 < D ∧ (pool X Y g b ι σ τ K k).Nonempty := by
  obtain ⟨i,m,l⟩ := mem_biUnion.mp v
  obtain ⟨p,u,rfl⟩ := mem_image.mp l
  obtain ⟨a,t⟩ := mem_filter.mp u
  exact ⟨mem_range.mp m,p,pool_in.mpr ⟨a,rfl,t⟩⟩

theorem activated (v : i < D) (s : p ∈ X) (u : event X Y b ι σ K i p) :
    stamp Y g b ι σ τ i p ∈ keys X Y g b ι σ τ K D :=
  mem_biUnion.mpr ⟨i,mem_range.mpr v,mem_image_of_mem _ (mem_filter.mpr ⟨s,u⟩)⟩

theorem incidence (X : Finset I) (Y g : I → ℝ) (b : ℕ) (ι : ℤ) (σ τ : Bool) (D : ℕ)
    (e : 0 < K) (w : 0 ≤ L₀) (p : log X.card ≤ L₀) :
    ∑ k ∈ keys X Y g b ι σ τ K D,((pool X Y g b ι σ τ K k).card:ℝ) ≤
      Drops.allowance 6 L₀ K * X.card := by
  apply Occurrences.count (U:=pool X Y g b ι σ τ K) (fun _ _ => filter_subset ..)
  intro x _
  let T := Occurrences.through (keys X Y g b ι σ τ K D) (pool X Y g b ι σ τ K) x
  have r (k) (v : k ∈ T) := (pool_in.mp (Occurrences.incident.mp v).2).2
  have l : Set.InjOn Prod.fst (T:Set Key) := by
    intro z m k n a
    exact (r z m).1.symm.trans ((congrArg (fun i => stamp Y g b ι σ τ i x) a).trans (r k n).1)
  change (T.card:ℝ) ≤ _
  rw [←card_image_of_injOn l]
  apply losses (Y:=Y) (σ:=σ) (a:=Y x) e w p (clock b ι)
  intro i t
  obtain ⟨k,m,rfl⟩ := mem_image.mp t
  exact (r k m).2

end
end EpsNets3D.Transversals.Shell
