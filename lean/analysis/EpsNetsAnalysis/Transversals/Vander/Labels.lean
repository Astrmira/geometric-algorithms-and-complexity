module

public import EpsNetsAnalysis.Transversals.Vander.Chart

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

open PowerSlice CurveOrder
variable {I J : Type} {U S A : Finset I} {p q : I} {V Y : I → ℝ}
  {l r c o : ℝ} {D : ℕ}

variable {F : Panel b}


def labels (b : ℕ) := Icc 1 b ×ˢ Icc 1 b

theorem number (b : ℕ) : ((labels b).card:ℝ)=b*b := by
  simp [labels,Nat.card_Icc]

def Region (U S A : Finset I) (V Y : I → ℝ) (o : ℝ) (b : ℕ) :=
  ∃ (F : Panel b) (s : ℝ),F.covers U S V Y ∧ Origin F o s ∧ A ⊆ U ∧
    ∀ p ∈ A,Tail F o s (V p) (Y p)

theorem Region.split (a : Region U S A V Y o b) (e : Thick b n) (g : ∀ p ∈ U,V p < o) :
    ∃ T : ℕ × ℕ → Finset I,(∀ p ∈ A,∃ k ∈ labels b,p ∈ T k) ∧
      ∀ k,(T k).Nonempty → Charted U S (T k) V Y (axis n k.1 k.2 V o) (margin b n) n := by
  obtain ⟨F,s,l,r,t,z⟩ := a
  let T := fun (k : ℕ × ℕ) => A.filter fun p =>
    Pair b (back F.P o) (front F.Q s) k.1 k.2 (o-V p)
  refine ⟨T,?_,?_⟩
  · intro x h
    obtain ⟨i,j,p⟩ := (z x h).pair r
    exact ⟨(i,j),mem_product.mpr ⟨mem_Icc.mpr ⟨p.first.1,p.first.2.1⟩,
      mem_Icc.mpr ⟨p.second.1,p.second.2.1⟩⟩,mem_filter.mpr ⟨h,p⟩⟩
  intro k h
  exact chart e l r g ((filter_subset _ _).trans t) h
    (fun _ a => ⟨z _ (mem_filter.mp a).1,(mem_filter.mp a).2⟩)

end
end EpsNets3D.Transversals.Vander
