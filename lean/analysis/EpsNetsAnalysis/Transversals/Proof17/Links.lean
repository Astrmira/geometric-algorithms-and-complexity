module

public import EpsNetsAnalysis.Transversals.Proof17.Incidence

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

def across (v : A → Space 3) (D : Finset A) :=
  univ.filter fun x => x ∉ D ∧ Fan.facet v (insert x D)

def nb (v : A → Space 3) (x : A) := across v {x}

theorem step_sum (v : A → Space 3) (D : Finset A) :
    (∑ T : Parts A (D.card+1), flag (D ⊆ T.val) * flag (Fan.facet v T.val)) =
      ((across v D).card : ℝ) := by
  let f (x : A) (h : x ∉ D) : Parts A (D.card+1) :=
    ⟨insert x D,mem_powersetCard.mpr ⟨subset_univ _,card_insert_of_notMem h⟩⟩
  have u (x) (l : x ∈ Dᶜ) := mem_compl.mp l
  have r : (∑ x ∈ Dᶜ, flag (Fan.facet v (insert x D))) =
      ∑ T : Parts A (D.card+1), flag (D ⊆ T.val) * flag (Fan.facet v T.val) := by
    refine sum_bij_ne_zero (fun x h _ => f x (u x h)) (fun _ _ _ => mem_univ _) ?_ ?_ ?_
    · intro i mi _ j _ _ e
      have eq : insert i D = insert j D := congrArg Subtype.val e
      have p : i ∈ insert j D := eq ▸ mem_insert_self i D
      exact (mem_insert.mp p).resolve_right (u i mi)
    · intro T _ nz
      have l := size_part T
      have r : D ⊆ T.val := by
        by_contra n
        exact nz (by simp [flag,n])
      obtain ⟨x,h,b⟩ := exists_mem_notMem_of_card_lt_card (show D.card < T.val.card by omega)
      have t := eq_of_subset_of_card_le (insert_subset h r)
        (show T.val.card ≤ (insert x D).card by rw [l,card_insert_of_notMem b])
      refine ⟨x,mem_compl.mpr b,?_,Subtype.ext t⟩
      rw [t]
      exact right_ne_zero_of_mul nz
    intro x h _
    have r : D ⊆ (f x (u x h)).val := subset_insert ..
    rw [show flag (D ⊆ (f x (u x h)).val) = 1 from ite_eq_left r,one_mul]
  rw [← r,flag_sum]
  congr 2
  ext
  simp [across]

theorem in_nb : y ∈ nb v x ↔ y ≠ x ∧ Fan.facet v {y,x} := by
  simp [nb,across]

theorem rev : y ∈ nb v x ↔ x ∈ nb v y := by
  rw [in_nb,in_nb,pair_comm,ne_comm]

theorem nself (v : A → Space 3) (x : A) : x ∉ nb v x :=
  fun m => (in_nb.mp m).1 rfl

theorem pair_iff (e : points v univ = univ) (d : y ≠ x) :
    y ∈ nb v x ↔ pairTop v univ y x := by
  rw [in_nb,and_iff_right d,edge_iff e (mem_univ _) (mem_univ _) d]
  constructor
  · rintro ⟨a,h,l⟩
    exact ⟨a,h y (by simp) x (by simp),fun i _ n m =>
      sub_pos.mp (l i (by simp [n,m]) y (by simp))⟩
  rintro ⟨a,h,l⟩
  refine ⟨a,fun i u j t => ?_,fun i u j t => ?_⟩
  · simp only [mem_insert,mem_singleton] at u t
    rcases u with rfl|rfl <;> rcases t with rfl|rfl <;> first | rfl | assumption | exact h.symm
  have r := l i (mem_univ _) (fun q => u (by simp [q])) (fun q => u (by simp [q]))
  rw [shift_eq,sub_pos]
  rcases mem_insert.mp t with t|t
  · rwa [t]
  rw [mem_singleton.mp t,← h];exact r

end
end EpsNets3D.Transversals.Records.Small
