module

public import EpsNetsAnalysis.Transversals.Proof17.LastTile

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [DecidableEq A] [Fintype A] [Fintype B] [Field K]
  {G : Gallery A B d} {θ : Fin d → A → K} {V W : Multiset A → K}

def combine {J : Type} (M : B → J → K) : (B → K) →ₗ[K] (J → K) where
  toFun c j := ∑ i, c i * M i j
  map_add' c e := by ext j;simp [add_mul,sum_add_distrib]
  map_smul' a c := by ext j;simp [mul_sum,mul_assoc]

theorem triangular (r : B → ℕ) (M : B → B → K)
    (diag : ∀ i, M i i ≠ 0) (lt : ∀ i j, i ≠ j → M i j ≠ 0 → r j < r i) :
    Function.Injective (combine M) := by
  rw [injective_iff_map_eq_zero]
  intro c h
  funext i
  by_contra n
  obtain ⟨j,m,l⟩ := exists_max_image (univ.filter fun z => c z ≠ 0) r
    ⟨i,mem_filter.mpr ⟨mem_univ _,n⟩⟩
  have a : (∑ i, c i * M i j) = 0 := congrFun h j
  rw [sum_eq_single_of_mem j (mem_univ _) (fun t _ d => by
    by_cases v : c t = 0
    · rw [v,zero_mul]
    have b := l t (mem_filter.mpr ⟨mem_univ _,v⟩)
    exact mul_eq_zero_of_right _ (Classical.byContradiction (fun p => b.not_gt (lt t j d p))))] at a
  exact mul_ne_zero (mem_filter.mp m).2 (diag j) a

/-- 同一向量在各块的基中的坐标。标号在块内当且仅当相应坐标非零。 -/
structure Chart (G : Gallery A B d) (θ : Fin d → A → K) where
  value : Fin d → K
  z : B → A → K
  valid : ∀ i a, z i a ≠ 0 ↔ a ∈ G.tile i
  coeff : ∀ i r, (∑ a, θ r a * z i a) = value r

def mono (z : A → K) (M : Multiset A) := (M.map z).prod

omit [Fintype B] in
theorem Chart.domain (C : Chart G θ) (i) (M : Multiset A) :
    mono (C.z i) M ≠ 0 ↔ M.toFinset ⊆ G.tile i := by
  unfold mono
  rw [Ne,Multiset.prod_eq_zero_iff,Multiset.mem_map]
  constructor
  · exact fun n a m => (C.valid i a).mp (fun h => n ⟨a,Multiset.mem_toFinset.mp m,h⟩)
  rintro h ⟨a,m,n⟩
  exact (C.valid i a).mpr (h (Multiset.mem_toFinset.mpr m)) n

def Chart.weight (C : Chart G θ) (c : B → K) (M : Multiset A) :=
  ∑ i, c i * mono (C.z i) M

theorem Chart.choose (C : Chart G θ) :
    ∃ c, ∀ j, C.weight c (G.lower j).val = if (G.lower j).card = d then 1 else 0 := by
  let M (i j : B) := mono (C.z i) (G.lower j).val
  have h (i j) : M i j ≠ 0 ↔ G.lower j ⊆ G.tile i := by
    unfold M;rw [C.domain,val_toFinset]
  have t := triangular G.height M (fun i => (h i i).mpr (G.sub i))
    (fun i j e u => (G.up ((h i j).mp u)).resolve_left e.symm)
  obtain ⟨c,q⟩ := (LinearMap.injective_iff_surjective_of_finrank_eq_finrank rfl).mp t
    (fun j => if (G.lower j).card = d then 1 else 0)
  exact ⟨c,fun j => congrFun q j⟩

end
end EpsNets3D.Transversals.Records.Stair
