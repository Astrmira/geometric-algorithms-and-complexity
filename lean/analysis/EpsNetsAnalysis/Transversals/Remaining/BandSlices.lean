module

public import EpsNetsAnalysis.Transversals.Remaining.BandFamily

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

variable {M t : ℕ}

def strip (i : Fin M) (A : Finset (Fin t)) : Finset (Index M t) :=
  A.image (Prod.mk i)
def hits (F : Index M t → Pt) (B : Ball) : Finset (Index M t) :=
  univ.filter (fun x => B.contains (F x))

@[simp] theorem in_hits {F : Index M t → Pt} {B : Ball} {x : Index M t} :
    x ∈ hits F B ↔ B.contains (F x) := by
  simp [hits]

@[simp] theorem in_strip {i : Fin M} {A : Finset (Fin t)} {x : Index M t} :
    x ∈ strip i A ↔ x.1 = i ∧ x.2 ∈ A := by
  rcases x with ⟨j,a⟩
  simp [strip,eq_comm,and_comm]

theorem strip_inj (i : Fin M) : Function.Injective (Prod.mk i : Fin t → Index M t) :=
  fun _ _ e => congrArg Prod.snd e

@[simp] theorem strip_card (i : Fin M) (A : Finset (Fin t)) : #(strip i A) = #A :=
  card_image_of_injective A (strip_inj i)

theorem strip_sum {W : Type*} [AddCommMonoid W] (w : Index M t → W)
    (i : Fin M) (A : Finset (Fin t)) : ∑ x ∈ strip i A, w x = ∑ a ∈ A, w (i,a) := by
  rw [strip,sum_image (strip_inj i).injOn]

theorem strip_disjoint {i j : Fin M} (n : i ≠ j) (A D : Finset (Fin t)) :
    Disjoint (strip i A) (strip j D) := by
  rw [disjoint_left]
  intro x p u
  exact n ((in_strip.mp p).1.symm.trans (in_strip.mp u).1)

theorem joint_size {i j : Fin M} (n : i ≠ j) (A D : Finset (Fin t)) :
    #(strip i Aᶜ ∪ strip j Dᶜ) = t-#A + (t-#D) := by
  rw [card_union_of_disjoint (strip_disjoint n _ _),strip_card,strip_card,card_compl,card_compl]
  simp

variable [NeZero M] [NeZero t] {F : Index M t → Pt}

theorem Board.cluster (p : Board F) (i : Fin M) :
    ∃ B, hits F B = strip i univ := by
  obtain ⟨B,h⟩ := p.single i
  refine ⟨B,?_⟩
  ext x
  rw [in_hits,h,in_strip]
  simp

theorem Board.joint (p : Board F) {i j : Fin M} (n : i ≠ j) {l u v w : Fin t}
    (a : l ≤ u) (b : v ≤ w) (z : 0 < t-#(Icc l u) + (t-#(Icc v w))) :
    ∃ B, hits F B = strip i (Icc l u)ᶜ ∪ strip j (Icc v w)ᶜ := by
  rw [← joint_size n] at z
  have e (x : Index M t) : x ∈ strip i (Icc l u)ᶜ ∪ strip j (Icc v w)ᶜ ↔ Both i j l u v w x := by
    simp only [mem_union,in_strip,mem_compl,mem_Icc,Both]
  obtain ⟨x,hx⟩ := card_pos.mp z
  obtain ⟨B,k⟩ := p.pair i j l u v w n a b ⟨x,(e x).mp hx⟩
  refine ⟨B,?_⟩
  ext y
  rw [in_hits,e]
  exact k y

end
end EpsNets3D.Transversals.Bands
