module

public import EpsNetsAnalysis.Transversals.Multi.Compare
public import EpsNetsAnalysis.Transversals.Precision.Bits

@[expose] public section

namespace EpsNets3D.Transversals.Multi
noncomputable section
open scoped Classical
open Finset

open Real
variable {Ω : Type} [Nonempty Ω] {N k r n : ℕ} {η q : ℝ} {I G : Finset ℕ} {A : Finset Ω} {f : Ω → ℕ → ℕ}


open Precision

variable {α ρ : Type} {R : ρ → α → Prop} {D : α → Prop} {Q : ρ → Prop} {b : ℕ}

abbrev Sites (D : α → Prop) (N : ℕ) := {P : Finset α // P.card=N ∧ ∀ x ∈ P,D x}

def tau (R : ρ → α → Prop) (P : Sites D N) (r : ℕ) :=
  smallestStrongNet R ((r:ℝ)/N) P.val

theorem sites (R : ρ → α → Prop) (D : α → Prop) (p : 0 < N)
    (m : ∀ r ∈ I,0 < r) : Family N I (tau (N:=N) (D:=D) R) := by
  refine ⟨p,?_,?_⟩
  · intro P r v
    have a := m r v
    exact (Grid.least_size R (by positivity : (0:ℝ) < r/N)
      (card_pos.mp (p.trans_eq P.property.1.symm))).trans_eq P.property.1
  intro P r a s _ z
  have r0 := m r a
  obtain ⟨A,w,c⟩ := Grid.least R (by positivity : (0:ℝ) < r/N)
    (card_pos.mp (p.trans_eq P.property.1.symm))
  have h : StrongNetAtLeast R ((s:ℝ)/N) P.val A := by
    refine ⟨w.1,fun B t => w.2 B (le_trans ?_ t)⟩
    exact mul_le_mul_of_nonneg_right
      (div_le_div_of_nonneg_right (by exact_mod_cast z) (Nat.cast_nonneg _)) (Nat.cast_nonneg _)
  exact Nat.sInf_le (show tau R P r ∈
     {k | ∃ U,StrongNetAtLeast R ((s:ℝ)/N) P.val U ∧ U.card=k} from ⟨_,h,c⟩)

theorem transfer (p : 0 < N) (v : 0 < r) {a : ℝ}
    (h : HardAt (Fit R Q) D N (N/(r:ℝ)) a) :
    a ≤ peak (tau (N:=N) (D:=D) R) r := by
  obtain ⟨X,e,g,w⟩ := h
  let P : Sites D N := ⟨X,e,g⟩
  obtain ⟨S,y,c⟩ := Grid.least R (by positivity : (0:ℝ) < r/N)
    (card_pos.mp (p.trans_eq e.symm))
  have t : StrongNetAtLeast (Fit R Q) (1/((N:ℝ)/r)) X S := by
    rw [one_div,inv_div]
    exact ⟨y.1,fun B => y.2 B.val⟩
  have b := (sites R D p (I:={r}) (by simpa using v)).bounded (mem_singleton_self _)
  apply (w S t).trans
  rw [c]
  exact Nat.cast_le.mpr (le_csSup b ⟨P,rfl⟩)

theorem price_bits (p : 0 < N) (v : 0 < r) (u : r ≤ N) (h : logarithmic N b) :
    scale N b (N/(r:ℝ))/1024 ≤ peak (tau (N:=N) (D:=ShortPair b) Oval.test) r ∧
    scale N b (N/(r:ℝ))/1024 ≤ peak (tau (N:=N) (D:=onParabola b) ContinuousBall3.contains) r := by
  have l := lower_both p h (show (1:ℝ) ≤ N/(r:ℝ) by
    rw [one_le_div (by positivity)];exact_mod_cast u)
  exact ⟨transfer p v l.1,transfer p v l.2⟩

theorem bits_nonempty (p : 0 < N) (h : logarithmic N b) :
    Nonempty (Sites (ShortPair b) N) ∧ Nonempty (Sites (onParabola b) N) := by
  obtain ⟨⟨P,v,w,_⟩,⟨S,m,q,_⟩⟩ := lower_both p h le_rfl
  exact ⟨⟨⟨P,v,w⟩⟩,⟨⟨S,m,q⟩⟩⟩


end
end EpsNets3D.Transversals.Multi
