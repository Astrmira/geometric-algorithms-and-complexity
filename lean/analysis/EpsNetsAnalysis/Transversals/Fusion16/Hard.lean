module

public import EpsNetsAnalysis.Transversals.Fusion16.Reproduce
public import EpsNetsAnalysis.Transversals.Tower.Ledger

@[expose] public section

namespace EpsNets3D.Transversals.Fusion16
noncomputable section
open scoped Classical
open Finset

open Real Shared Nav

variable {I J A B X U V W Y : Type} {n d k m : ℕ} {u : Bool} {a b H F Z : ℝ}

open Embedding16


open Tower

def Example (d N : ℕ) (w t H : ℝ) :=
  ∃ (P : Fin N → Space d) (v : Fin N), Function.Injective P ∧ short P H ∧
    lp (fromSite P v) ≤ w ∧ t ≤ gap (fromSite P v) ∧ ∀ u,t ≤ gap (graph P u)

theorem Example.mono {w t C w' t' C' : ℝ} (h : Example d n w t C)
    (a : w ≤ w') (b : t' ≤ t) (c : C ≤ C') : Example d n w' t' C' := by
  obtain ⟨P,v,i,j,l,s,g⟩ := h
  refine ⟨P,v,i,?_,l.trans a,b.trans s,fun u => b.trans (g u)⟩
  intro x k
  obtain ⟨z,e,m⟩ := j x k
  exact ⟨z,e,m.trans c⟩

def fee := kappa 3 + 1

theorem positive_fee : 1 ≤ fee := le_add_of_nonneg_left (Nat.cast_nonneg _)

theorem hardness [Fintype X] [Fintype Y] {N : ℕ} (B : Ledger X F Z)
    (T : Encoded B.earns B.allows Y H) (h : 1 ≤ H)
    (p : 1 < N) (l : Fintype.card Y+3 ≤ d)
    (s : Fintype.card X * (kappa (Fintype.card Y+3)+1) < (N:ℝ))
    (w : F+fee ≤ a) (g : 0 ≤ b) (r : b*(F+fee) ≤ Z) :
    Example d N a b (6*N*H) := by
  let _ : Nontrivial (Fin N) := Fintype.one_lt_card_iff_nontrivial.mp (by simpa using p)
  let q := N-Fintype.card X
  have v : Fintype.card X < N := by
    have u : 0 ≤ kappa (Fintype.card Y+3) := Nat.cast_nonneg _
    exact Nat.cast_lt (α:=ℝ) |>.mp (lt_of_le_of_lt
      (le_mul_of_one_le_right (Nat.cast_nonneg _) (by linarith)) s)
  have qp : 0 < q := by unfold q;omega
  let _ : NeZero q := ⟨qp.ne'⟩
  let U := Fin q
  obtain ⟨L⟩ := shell U
  obtain ⟨e⟩ : Nonempty (Y ⊕ Fin 3 ↪ Fin d) := Function.Embedding.nonempty_of_card_le
    (by simpa using l)
  let E : Join X U (Fin N) := Fintype.equivOfCardEq (by
    simp only [U,Fintype.card_sum,Fintype.card_fin]
    unfold q
    omega)
  have t : Fintype.card X * kappa (Fintype.card (Y ⊕ Fin 3)) ≤ (Fintype.card U:ℝ) := by
    rw [Fintype.card_sum,Fintype.card_fin,show Fintype.card U = q from Fintype.card_fin _,
      show q = N-Fintype.card X from rfl,Nat.cast_sub v.le]
    linarith
  let P := mapSites E T L e
  have i : Function.Injective P := map_injective ..
  have m := reproduce E T L e
  obtain ⟨u⟩ := (inferInstance : Nonempty U)
  have z : lp (fromSite P (fresh E u)) ≤ F+fee := by
    refine (m.single_upper i B.fractional u).trans ?_
    rw [B.mass,fee]
    exact add_le_add le_rfl ((extra E T L e u).trans (le_add_of_nonneg_right zero_le_one))
  refine ⟨P,fresh E u,i,?_,z.trans w,?_,?_⟩
  · intro x j
    obtain ⟨c,a,k⟩ := map_short E T L e h x j
    refine ⟨c,a,k.trans (mul_le_mul_of_nonneg_right
      (mul_le_mul_of_nonneg_left (Nat.cast_le.mpr ?_) (by norm_num)) (by linarith))⟩
    rw [show Fintype.card U=q from Fintype.card_fin _]
    exact Nat.sub_le ..
  · let _ := dest_nonempty (fresh E u)
    rw [gap,le_div_iff₀ (show 0 < lp (fromSite P (fresh E u)) from zero_lt_one.trans_le (shifted i (fresh E u)).solvable.one)]
    exact (mul_le_mul_of_nonneg_left z g).trans (r.trans (m.single_lower i B.integral u))
  intro o
  let _ := demand_nonempty (Fin N)
  rw [gap,le_div_iff₀ (zero_lt_one.trans_le (solvable_graph i o).one)]
  have k := m.global_upper i B.fractional
    (fun x => cheap_row e _ (bundled_inj E T L) (old E x)) (extra E T L e) t o
  rw [B.mass,add_assoc] at k
  refine (mul_le_mul_of_nonneg_left k g).trans ?_
  rw [mul_left_comm]
  exact (mul_le_mul_of_nonneg_left r (Nat.cast_nonneg _)).trans (m.global_lower i B.integral o)

end
end EpsNets3D.Transversals.Fusion16
