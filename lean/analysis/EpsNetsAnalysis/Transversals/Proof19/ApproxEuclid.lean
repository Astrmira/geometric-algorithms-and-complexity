module

public import EpsNetsAnalysis.Transversals.Proof19.ApproxInstances

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Reduce
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J L K U V : Type} {R : I → J → Prop} {k n d : ℕ} {C B : ℝ}
variable [Fintype I] [Fintype J] [Nonempty I] [Nonempty J]

theorem directed {L : Type} [Fintype L] [Nonempty L]
    (h : Solvable R) (a : ∀ j, (req R j).card ≤ k)
    (g : 0 ≤ C) (f : C < B) (u : 2^k ≤ Fintype.card L)
    (l : 3*C ≤ (B-C)*Fintype.card L) :
    let N := Fintype.card (instanceType L I J)
    ∃ d ≤ 7003*bits N, ∃ x : instanceType L I J → Space d,
      Whole x (cap N (12*k+7)) ∧ Rule (many L R) x ∧ Factor R (graph x) C B := by
  let M := Block (L×I) (L×J)
  have p : 0 < Fintype.card M^2 := by simp [M,Block]
  let : NeZero (Fintype.card M^2) := ⟨p.ne'⟩
  let N := Fintype.card (instanceType L I J)
  have z : 0 < N := by unfold N;rw [length_formula];positivity
  have w : k ≤ bits N := range_bound L u
  obtain ⟨d,v,x,q,b⟩ := (frequency (K:=bundle L I J) (N:=N) rfl (arity a) (w.trans (bits_le z))).2
  have c : Fintype.card M^2 = Fintype.card (bundle L I J) := (Fintype.card_fin _).symm
  exact ⟨d,by change d ≤ 7003*bits N;omega,x,q,b,approximation (by rw [←c];exact p) h
    (euclid (solvable _ h) b c) g f l⟩

theorem directed_transfer (h : Solvable R) (a : ∀ j, (req R j).card ≤ k)
    (g : 0 ≤ C) (f : C < B) :
    let L := Fin (pads C B k)
    let N := Fintype.card (instanceType L I J)
    ∃ d ≤ 7003*bits N, ∃ x : instanceType L I J → Space d,
      Whole x (cap N (12*k+7)) ∧ Rule (many L R) x ∧ Factor R (graph x) C B := by
  obtain ⟨p,u,l⟩ := padding f k
  let : NeZero (pads C B k) := ⟨p.ne'⟩
  exact directed (L:=Fin (pads C B k)) h a g f (by simpa) (by simpa)

end
end EpsNets3D.Transversals.Hard.Reduce
