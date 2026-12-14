module

public import EpsNetsAnalysis.Transversals.Precision.Stride

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


variable {R : ρ → α → Prop} {D : ℕ → α → Prop} {Q : ℕ → ρ → Prop}
namespace Table

variable (G : Table R D Q d m) {i j l : ℕ}

theorem copies (a : i ≤ 2^L) {r : Label} (p : r ∈ labels d) {c : Cell} (v : c ∈ cells d) :
    R (G.test c (stride m l)) (G.point r (move m L j i)) ↔ j=l ∧ hit d c r := by
  have s : 0 ≤ jitter m L i := by unfold jitter;positivity
  rw [G.test_iff,move]
  by_cases h : j=l
  · rw [h,show G.X r+(stride m l+jitter m L i)-(G.A c+stride m l)=
        G.X r+jitter m L i-G.A c by ring]
    have u : (G.X r-G.A c)^2 ≠ G.Y c r := by
      by_cases w : hit d c r
      · exact (G.left _ p _ v w).ne
      exact (G.right _ p _ v w).ne'
    rw [preserve (G.xbits r) (G.abits c) (G.ybits c r) s (jitter_le a) u]
    exact ⟨fun e => ⟨rfl,by_contra fun z => (G.right _ p _ v z).not_ge e.le⟩,
      fun e => G.left _ p _ v e.2⟩
  exact iff_of_false (apart h (G.xbits r) (G.abits c) (G.ybits c r) s (jitter_le a)).not_gt
    (fun e => h e.1)

end Table

abbrev Addr (q d : ℕ) := Fin q × ↥(labels d)

def Realized (R : ρ → α → Prop) (z : Fin N → Addr q d) (x : Fin N → α) :=
  ∀ j : Fin q,∀ c ∈ cells d,∃ F,∀ i,R F (x i) ↔
    (z i).1 = j ∧ hit d c (z i).2.val

def budgetOK (b m L : ℕ) := 20*m+6*L+44 < b

theorem Table.encode (G : Table R D Q d m) (a : N ≤ 2^L) (v : q ≤ 2^L)
    (e : budgetOK b m L) (z : Fin N → Addr q d) :
    ∃ x : Fin N → α,Function.Injective x ∧ (∀ i,D b (x i)) ∧
      Realized (Fit R (Q b)) z x := by
  let x := fun i => G.point (z i).2.val (move m L (z i).1.val i.val)
  have p (i : Fin N) := i.isLt.le.trans a
  have r (j : Fin q) := j.isLt.le.trans v
  unfold budgetOK at e
  refine ⟨x,?_,fun i => G.point_ok _ (move_bits (p i) (r _)) (by omega),?_⟩
  · intro i j l
    have u := congrArg G.read l
    simp only [x,G.abscissa] at u
    exact Fin.ext (move_inj (G.xbits _) (G.xbits _) (p i) (p j) u)
  intro j c h
  refine ⟨⟨G.test c (stride m j.val),G.test_ok _ (stride_bits (r j)) (by omega)⟩,fun i => ?_⟩
  exact (G.copies (p i) (z i).2.property h).trans (and_congr Fin.val_inj Iff.rfl)

end
end EpsNets3D.Transversals.Precision
