module

public import EpsNetsAnalysis.Transversals.Dual.Local
public import EpsNetsAnalysis.Transversals.Dual.Weave
public import EpsNetsAnalysis.Transversals.Dual.Save
public import EpsNetsAnalysis.Transversals.Dual.Split

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {M : V → ℝ → Prop} {K I J : Finset V}
  {U S : Finset ℝ} {x y z : ℝ} {i j : V} {L : ℕ}

theorem runs_congr {f g : ℝ → V} (e : ∀ x ∈ U, f x = g x) :
    runs f U = runs g U := by
  have eq (T) : Diverse f U T ↔ Diverse g U T := by
    unfold Diverse
    constructor
    · rintro ⟨h,w⟩
      refine ⟨h,fun a b c d l => ?_⟩
      obtain ⟨z,s,q,f1,t⟩ := w a b c d l
      exact ⟨z,s,q,f1,by rwa [←e _ s,←e _ (h d)]⟩
    rintro ⟨h,w⟩
    refine ⟨h,fun a b c d l => ?_⟩
    obtain ⟨z,s,q,f1,t⟩ := w a b c d l
    exact ⟨z,s,q,f1,by rwa [e _ s,e _ (h d)]⟩
  unfold runs
  rw [filter_congr (fun x _ => eq x)]

@[simp] theorem mem_labels : i ∈ labels M I x ↔ i ∈ I ∧ M i x := mem_filter

theorem labels_union (M : V → ℝ → Prop) (K I : Finset V) (x : ℝ) :
    labels M (K ∪ I) x = labels M K x ∪ labels M I x := filter_union _ _ _

theorem lbl_sub (M : V → ℝ → Prop) (x : ℝ) (s : I ⊆ J) :
    labels M I x ⊆ labels M J x := filter_subset_filter _ s

def live (M : V → ℝ → Prop) (K : Finset V) (U : Finset ℝ) :=
  U.filter fun x => (labels M K x).Nonempty

@[simp] theorem live_mem : x ∈ live M K U ↔ x ∈ U ∧ (labels M K x).Nonempty := mem_filter

def pick [Nonempty V] (M : V → ℝ → Prop) (K : Finset V) (x : ℝ) : V :=
  if h : (labels M K x).Nonempty then h.choose else Classical.arbitrary V

theorem pick_hit [Nonempty V] (p : x ∈ live M K U) :
    pick M K x ∈ K ∧ M (pick M K x) x := by
  have h := (live_mem.mp p).2
  rw [pick,dite_eq_left h]
  exact mem_labels.mp h.choose_spec

/-- K 是祖先节点，I 是尚未加入的片。每行的两名胜者至少一名来自 I。 -/
structure Pending (M : V → ℝ → Prop) (K I : Finset V) (U : Finset ℝ) : Prop where
  apart : Disjoint K I
  two : ∀ x ∈ U, (labels M (K ∪ I) x).card = 2
  unique : Set.InjOn (labels M (K ∪ I)) ↑U
  rem : ∀ x ∈ U, (labels M I x).Nonempty

theorem Pending.one [Nonempty V] (h : Pending M K I U) (p : x ∈ live M K U) :
    labels M K x = {pick M K x} := by
  have e := h.two x (live_mem.mp p).1
  have d : Disjoint (labels M K x) (labels M I x) :=
    Disjoint.mono (filter_subset _ _) (filter_subset _ _) h.apart
  rw [labels_union,card_union_of_disjoint d] at e
  have q := card_pos.mpr (h.rem x (live_mem.mp p).1)
  exact (eq_of_subset_of_card_le (singleton_subset_iff.mpr (mem_labels.mpr (pick_hit p)))
    (by rw [card_singleton];omega)).symm

theorem Pending.hit_eq [Nonempty V] (h : Pending M K I U) (p : x ∈ live M K U)
    (a : i ∈ K) (b : M i x) : i = pick M K x := by
  have e := mem_labels.mpr ⟨a,b⟩
  rwa [h.one p,mem_singleton] at e

theorem Pending.other (h : Pending M K I U) (p : x ∈ live M K U) :
    (labels M I x).card = 1 := by
  have e := h.two x (live_mem.mp p).1
  have d : Disjoint (labels M K x) (labels M I x) :=
    Disjoint.mono (filter_subset _ _) (filter_subset _ _) h.apart
  rw [labels_union,card_union_of_disjoint d] at e
  have q := card_pos.mpr (h.rem x (live_mem.mp p).1)
  have r := card_pos.mpr (live_mem.mp p).2
  omega

theorem Pending.join (h : Pending M K I U) (s : J ⊆ I) :
    Pending M (K ∪ J) (I \ J) (live M (I \ J) U) := by
  have eq : K ∪ J ∪ (I \ J) = K ∪ I := by
    rw [union_assoc,union_sdiff_of_subset s]
  have a : Disjoint J (I \ J) := disjoint_left.mpr fun _ p e => (mem_sdiff.mp e).2 p
  refine ⟨disjoint_union_left.mpr ⟨Disjoint.mono_right sdiff_subset h.apart,a⟩,
    fun x p => ?_,?_,fun x p => (live_mem.mp p).2⟩
  · rw [eq]; exact h.two x (live_mem.mp p).1
  rw [eq]
  exact h.unique.mono (show ↑(live M (I \ J) U) ⊆ (↑U:Set ℝ) from filter_subset _ _)

end
end EpsNets3D.Transversals.Dual
