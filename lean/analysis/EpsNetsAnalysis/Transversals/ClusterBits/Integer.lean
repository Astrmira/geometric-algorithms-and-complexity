module

public import EpsNetsAnalysis.Transversals.ClusterBits.Band
public import EpsNetsAnalysis.Transversals.ClusterBits.Contact

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

open Filter Topology
variable {w v : Site} {G H : Circle} {s t' δ : ℝ}


variable [NeZero m] {f : Node m → Space 3} {B τ : ℝ}

theorem Good.clear (h : Good s δ) (b : 1 ≤ B) (l : Band s δ B⁻¹ m) :
    Clear B (nodeAt (m:=m) s δ B⁻¹) := by
  have v : 0 < B := by linarith
  refine ⟨b,?_,?_,h.forward l (inv_pos.mpr v),?_,?_⟩
  · intro j
    suffices B⁻¹ * ‖nodeAt s δ B⁻¹ j‖ < 1 by
      rw [inv_mul_lt_iff₀ v,mul_one] at this
      exact this.le
    rcases j with i|D
    · rw [candidate]
      exact (l i.2 0).small _
    rw [demand]
    exact (l 0 (copy D)).bounded _
  · intro i j
    rw [candidate,candidate]
    exact ((l i.2 j.2).group i.1 j.1).le
  · intro D i
    rw [candidate,demand]
    exact ((l i.2 (copy D)).back (idx D) i.1).le
  intro D F t
  rw [demand,demand]
  exact ((l (copy D) (copy F)).opposite (idx D) (idx F) t).le

theorem integer : ∃ C : ℕ, ∀ m : ℕ, [NeZero m] →
    ∃ f : Node m → Space 3, Valid f ∧ Function.Injective f ∧ Strict f ∧
      opt (Eucl f) = 3 ∧ lp (Eucl f) = 28*(m:ℝ)/(22*m-1) ∧
      ∀ i j,∃ z : ℤ, f i j = (z:ℝ) ∧ |z| ≤ (C:ℤ)*m^5 := by
  obtain ⟨s,δ,h⟩ := constants
  obtain ⟨K,a,g⟩ := h.band
  refine ⟨401*K^5,?_⟩
  intro n inst
  let B := (K:ℝ)*n
  have b : 1 ≤ B := one_le_mul_of_one_le_of_one_le (by exact_mod_cast a)
    (by exact_mod_cast (NeZero.one_le : 1 ≤ n))
  let f := nodeAt (m:=n) s δ B⁻¹
  have e : Clear B f := h.clear b (g n)
  have u := e.round
  refine ⟨_,u.valid,u.table.injective,u,u.table.integral,fractional u.table,?_⟩
  intro i j
  refine ⟨Round.integer (Round.budget 3 B) (f i) j,rfl,?_⟩
  have w := Round.bound b (e.size i) j
  have r : |(Round.integer (Round.budget 3 B) (f i) j:ℝ)| ≤ 401*(K:ℝ)^5*n^5 := by
    apply w.trans
    simp only [B,Nat.cast_ofNat]
    exact le_of_eq (by ring)
  exact_mod_cast r

end
end EpsNets3D.Transversals.Cluster
