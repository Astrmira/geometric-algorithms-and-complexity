module

public import EpsNetsAnalysis.Transversals.Pockets.Minimal

@[expose] public section

namespace EpsNets3D.Transversals.Pockets
noncomputable section
open scoped Classical
open Finset

variable {I J : Type} {X : Finset I} {T : Finset J}
  {B V W : J → Finset I} {q : J → ℕ} {m : ℕ → ℕ}
  {R Q : ℕ} {x : I} {j k : J}


def tag (q : J → ℕ) (W : J → Finset I) (j : J) := (q j,W j)

variable [DecidableEq I] {z : ℕ × Finset I}


def base (T : Finset J) (B : J → Finset I) (q : J → ℕ)
    (W : J → Finset I) (z : ℕ × Finset I) :=
  (T.filter fun j => tag q W j=z).biUnion B

theorem mem : x ∈ base T B q W z ↔ ∃ j ∈ T,tag q W j=z ∧ x ∈ B j := by
  simp only [base,mem_biUnion,mem_filter,and_assoc]

theorem sub (a : ∀ j ∈ T,B j ⊆ X) : base T B q W z ⊆ X := by
  intro _ h
  obtain ⟨j,b,_,c⟩ := mem.mp h
  exact a _ b c

theorem own (s : j ∈ T) : B j ⊆ base T B q W (tag q W j) :=
  fun _ h => mem.mpr ⟨j,s,rfl,h⟩

omit [DecidableEq I] in
theorem top (c : Chain T B) (k : ℕ) (h : j ∈ T) (t : q j=k) (u : x ∈ B j) :
    ∃ l ∈ T,q l=k ∧ ∀ i ∈ T,q i=k → x ∈ B i → B i ⊆ B l := by
  let Z := T.filter fun i => q i=k ∧ x ∈ B i
  have p : j ∈ Z := mem_filter.mpr ⟨h,t,u⟩
  obtain ⟨l,a,r⟩ := exists_max_image Z (fun l => (B l).card) ⟨j,p⟩
  obtain ⟨b,w,v⟩ := mem_filter.mp a
  refine ⟨l,b,w,fun i e s y => ?_⟩
  exact (c i e l b x y v).elim id (fun d =>
    (eq_of_subset_of_card_le d (r i (mem_filter.mpr ⟨e,s,y⟩))).symm.subset)

def slice (T : Finset J) (B : J → Finset I) (q : J → ℕ) (W : J → Finset I)
    (x : I) (k : ℕ) :=
  (Occurrences.through (T.image (tag q W)) (base T B q W) x).filter fun z => z.1=k

theorem hit {u : ℕ} (h : z ∈ slice T B q W x u) :
    ∃ j ∈ T,q j=u ∧ W j=z.2 ∧ x ∈ B j := by
  obtain ⟨a,t⟩ := mem_filter.mp h
  obtain ⟨j,b,r,c⟩ := mem.mp (Occurrences.incident.mp a).2
  exact ⟨j,b,(congrArg Prod.fst r).trans t,congrArg Prod.snd r,c⟩

end
end EpsNets3D.Transversals.Pockets
