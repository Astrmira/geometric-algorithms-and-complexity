module

public import EpsNetsAnalysis.Transversals.Slice.Zig

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A B : Curve} {U S T : Finset I} {f g : I → ℝ} {p : ℕ → I}

theorem no_run (F : ℕ → ℕ) (m : F 27 ≤ 24)
    (h : ∀ i, 2 ≤ i → i < 27 → F i < F (i+1)) : False := by
  have q (i : ℕ) (l : 2 ≤ i) (r : i ≤ 27) : i ≤ 2 + F i := by
    induction i with
    | zero => omega
    | succ i ih =>
      by_cases u : 2 ≤ i
      · have := ih u (by omega)
        have := h i u (by omega)
        omega
      omega
  have := q 27 (by decide) le_rfl
  omega

omit [Fintype I] [DecidableEq I] in
theorem Zig.block (h : Zig U S T g p 30) (v : Arc U S f g A l u) (w : Arc U T f g B x y) :
    False := by
  rcases le_total A.a B.a with e|e
  · apply no_run (fun i => compareIndex A B (g (p i))) (compare_bound ..)
    intro i a b
    have z := h.ord i (i+1) (by omega) (by omega)
    apply lt_of_le_of_ne (compare_mono _ _ z)
    intro t
    obtain ⟨⟨m,n⟩,r,_⟩ := h.compare v w a b.le
    obtain ⟨⟨j,k⟩,s,_⟩ := h.compare v w (show 2 ≤ i+1 by omega) b
    have q := r.symm.trans ((compare_same e z t m n j k).trans s)
    omega
  apply no_run (fun i => compareIndex B A (g (p i))) (compare_bound ..)
  intro i a b
  have z := h.ord i (i+1) (by omega) (by omega)
  apply lt_of_le_of_ne (compare_mono _ _ z)
  intro t
  obtain ⟨⟨m,n⟩,_,r⟩ := h.compare v w a b.le
  obtain ⟨⟨j,k⟩,_,s⟩ := h.compare v w (show 2 ≤ i+1 by omega) b
  have q := r.symm.trans ((compare_same e z t n m k j).trans s)
  omega

omit [Fintype I] [DecidableEq I] in
theorem Arc.block (v : Arc U S f g A l u) (w : Arc U T f g B x y) :
    ¬ Ordered.Alt g U S T 32 := by
  intro m
  obtain ⟨p,h,q⟩ := m.shorter (show 30 ≤ 32 by decide)
  have a : Zig U S T g p 30 :=
    ⟨h,fun i b => (q i b).1,fun i b => (q i b).2.1,fun i b => (q i b).2.2⟩
  exact a.block v w


end
end EpsNets3D.Transversals.Slice
