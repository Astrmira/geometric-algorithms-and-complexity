module

public import EpsNetsAnalysis.Transversals.Slice.Compare
public import EpsNetsAnalysis.Transversals.Ordered.Alternation

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A B : Curve} {U S T : Finset I} {f g : I → ℝ}

/-- 在共同域内只保留右端点条件。 -/
structure Arc (U S : Finset I) (f g : I → ℝ) (A : Curve) (l u : ℝ) : Prop where
  valid : ∀ y ∈ Set.Icc l u, 0 ≤ A.rad y
  test : ∀ i ∈ U, i ∈ S ↔ g i ∈ Set.Icc l u ∧ f i < A.edge (g i)

structure Zig (U S T : Finset I) (g : I → ℝ) (p : ℕ → I) (n : ℕ) : Prop where
  ord : ∀ i j, i ≤ j → j < n → g (p i) ≤ g (p j)
  mem : ∀ i,i<n → p i ∈ U
  left : ∀ i,i<n → (p i ∈ S ↔ i%2=0)
  right : ∀ i,i<n → (p i ∈ T ↔ i%2=1)

variable {p : ℕ → I}

omit [Fintype I] [DecidableEq I] in
theorem Zig.interval (h : Zig U S T g p 30) (v : ∀ i ∈ U, i ∈ S → g i ∈ Set.Icc l u)
    (w : ∀ i ∈ U,i ∈ T → g i ∈ Set.Icc x y) {i : ℕ} (a : 2 ≤ i) (b : i ≤ 27) :
    g (p i) ∈ Set.Icc l u ∧ g (p i) ∈ Set.Icc x y := by
  have L (j : ℕ) (j0 : j < 30) (e : j%2=0) :=
    v _ (h.mem j j0) ((h.left j j0).mpr e)
  have R (j : ℕ) (j0 : j < 30) (e : j%2=1) :=
    w _ (h.mem j j0) ((h.right j j0).mpr e)
  exact ⟨⟨(L 0 (by decide) rfl).1.trans (h.ord _ _ (by omega) (by omega)),
    (h.ord _ 28 (by omega) (by decide)).trans (L 28 (by decide) rfl).2⟩,
    ⟨(R 1 (by decide) rfl).1.trans (h.ord _ _ (by omega) (by omega)),
    (h.ord _ 29 (by omega) (by decide)).trans (R 29 (by decide) rfl).2⟩⟩

omit [Fintype I] [DecidableEq I] in
theorem Zig.compare (h : Zig U S T g p 30) (v : Arc U S f g A l u) (w : Arc U T f g B x y)
    {i : ℕ} (a : 2 ≤ i) (b : i ≤ 27) :
    (0 ≤ A.rad (g (p i)) ∧ 0 ≤ B.rad (g (p i))) ∧
    (B.edge (g (p i)) < A.edge (g (p i)) ↔ i%2=0) ∧
    (A.edge (g (p i)) < B.edge (g (p i)) ↔ i%2=1) := by
  obtain ⟨e,r⟩ := h.interval (fun j z t => ((v.test j z).mp t).1)
    (fun j z t => ((w.test j z).mp t).1) a b
  have m := h.mem i (by omega)
  refine ⟨⟨v.valid _ e,w.valid _ r⟩,?_⟩
  have s := h.left i (by omega)
  have t := h.right i (by omega)
  rw [v.test _ m,and_iff_right e] at s
  rw [w.test _ m,and_iff_right r] at t
  by_cases q : i%2=0
  · have z := lt_of_le_of_lt (le_of_not_gt (t.not.mpr (by omega))) (s.mpr q)
    exact ⟨iff_of_true z q,iff_of_false z.not_gt (by omega)⟩
  have z := lt_of_le_of_lt (le_of_not_gt (s.not.mpr q)) (t.mpr (by omega))
  exact ⟨iff_of_false z.not_gt q,iff_of_true z (by omega)⟩


end
end EpsNets3D.Transversals.Slice
