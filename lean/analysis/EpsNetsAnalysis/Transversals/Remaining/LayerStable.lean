module

public import EpsNetsAnalysis.Transversals.Remaining.LayerAvoid

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Nav Filter Topology
variable {A : Type} {U : Finset A} {K : Submodule ℝ Score} {w : A → Score →ₗ[ℝ] ℝ}
  {x y : Score}

def plusSet (w : A → Score →ₗ[ℝ] ℝ) (U : Finset A) (a : Score) :=
  U.filter fun i => 0 < w i a

def StableAt (w : A → Score →ₗ[ℝ] ℝ) (U : Finset A) (a b : Score) :=
  ∀ i ∈ U, w i a ≠ 0 → (0 < w i b ↔ 0 < w i a)

theorem stable_near (w : A → Score →ₗ[ℝ] ℝ) (U : Finset A) (a : ℝ → Score)
    (c : ∀ i, Continuous (fun t => w i (a t))) (t : ℝ) :
    ∀ᶠ s in 𝓝 t, StableAt w U (a t) (a s) := by
  refine (eventually_all_finset _).mpr fun i _ => ?_
  rcases lt_trichotomy 0 (w i (a t)) with p|p|p
  · exact ((c i).continuousAt.eventually (eventually_gt_nhds p)).mono
      fun _ e _ => iff_of_true e p
  · exact Eventually.of_forall fun _ e => (e p.symm).elim
  exact ((c i).continuousAt.eventually (eventually_lt_nhds p)).mono
    fun _ e _ => iff_of_false (not_lt_of_gt e) p.not_gt

variable [DecidableEq A]
def Solo (w : A → Score →ₗ[ℝ] ℝ) (U : Finset A) (a : Score) :=
  ∀ i ∈ U, ∀ j ∈ U, i ≠ j → w i a = 0 → w j a ≠ 0

def Walls (K : Submodule ℝ Score) (w : A → Score →ₗ[ℝ] ℝ) (U : Finset A)
    (F : Finset A → ℝ) :=
  ∀ a ∈ K, ∀ i ∈ U, w i a = 0 → Clear w (U.erase i) a →
    F (insert i (plusSet w U a)) = F (plusSet w U a)

variable {F : Finset A → ℝ}

theorem Walls.equal (r : Walls K w U F) (h : x ∈ K) (s : Solo w U x)
    (e : StableAt w U x y) : F (plusSet w U y) = F (plusSet w U x) := by
  by_cases u : plusSet w U y ⊆ plusSet w U x
  · have d : plusSet w U x ⊆ plusSet w U y := by
      intro i g
      obtain ⟨m,p⟩ := mem_filter.mp g
      exact mem_filter.mpr ⟨m,(e i m p.ne').mpr p⟩
    rw [Subset.antisymm u d]
  obtain ⟨i,b,t⟩ := not_subset.mp u
  obtain ⟨m,l⟩ := mem_filter.mp b
  have n : w i x = 0 := Classical.byContradiction fun z =>
    t (mem_filter.mpr ⟨m,(e i m z).mp l⟩)
  have k : Clear w (U.erase i) x := fun j p =>
    s i m j (mem_of_mem_erase p) (ne_of_mem_erase p).symm n
  have a : plusSet w U y = insert i (plusSet w U x) := by
    ext j
    rw [mem_insert,plusSet,plusSet,mem_filter,mem_filter]
    by_cases q : j = i
    · subst j;simp [l,m]
    by_cases f : j ∈ U
    · simp [q,f,e j f (k j (mem_erase.mpr ⟨q,f⟩))]
    simp [q,f]
  rw [a,r _ h i m n k]

end
end EpsNets3D.Transversals.Records
