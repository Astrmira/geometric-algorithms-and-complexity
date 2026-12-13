module

public import EpsNetsAnalysis.Transversals.Grid.Real
public import EpsNetsAnalysis.Transversals.Grid.Fixed

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


open BinaryGrid Substitution
variable {α ρ : Type} {R : ρ → α → Prop} {N k d : ℕ} {t : ℝ}

def profile (N : ℕ) (t : ℝ) := min (N:ℝ) (t*(1+Real.log t))

def Multiple (R : ρ → α → Prop) :=
  (∀ d : ℕ, 1 ≤ d → ∃ x, Represents R d x) ∧
  (∃ F, Seed R F ∧ Closed R F) ∧
  ∀ P : Finset α, P.Nonempty → ∃ A, ∀ i ∈ P, R A i

theorem near (h : 4 ≤ t) :
    ∃ d : ℕ, 1 ≤ d ∧ 2^d ≤ t/2 ∧ t/4 < 2^d ∧
      t*(1+lg t) ≤ 16*(labels d).card := by
  obtain ⟨d,p,u⟩ := exists_nat_pow_near (x := t/2) (y := (2:ℝ))
    (by linarith) (by norm_num)
  rw [pow_succ] at u
  have a : 1 ≤ d := by
    by_contra! z
    rw [show d = 0 by omega,pow_zero] at u
    linarith
  have b : lg t ≤ (d:ℝ)+2 := by
    have v := lg_mono (by linarith : 0 < t)
      (show t ≤ 2^(d+2) by rw [pow_add];linarith)
    rw [lg_pow] at v
    push_cast at v
    exact v
  have e : 4*((labels d).card:ℝ) = ((d:ℝ)+3)*2^d := by exact_mod_cast labels_card a
  refine ⟨d,a,p,by linarith,?_⟩
  linarith only [e,mul_le_mul_of_nonneg_left b (by linarith : 0 ≤ t),
    mul_lt_mul_of_pos_right u (show 0 < (d:ℝ)+3 by positivity)]

theorem sparse_part (a : 0 < N) (b : 0 < k) (t : ℝ) (p : 4 ≤ t) (eq : 1/t = (k:ℝ)/N)
    (l : 1 ≤ d) (c : (2:ℝ)^d ≤ t/2) (m : N ≤ (labels d).card)
    {x} (rep : Represents R d x) :
    3*(N:ℝ)/4 ≤ (H R N k : ℝ) := by
  obtain ⟨L,v,w⟩ := exists_subset_card_eq m
  have g : 2*2^(d-1) = 2^d := by conv_rhs => rw [show d = d-1+1 by omega,pow_succ']
  have sub : L ⊆ left d (2^(d-1)) := by rwa [all_left g]
  have n : (L.image x).card = N := (card_image_of_injOn (rep.inj.mono v)).trans w
  have ne : (L.image x).Nonempty := card_pos.mp (a.trans_eq n.symm)
  have h : 1/4 ≥ (1/t)*(2^(d-1):ℝ) := by
    have y : 2*(2:ℝ)^(d-1) = 2^d := by exact_mod_cast g
    rw [one_div t,inv_mul_eq_div,ge_iff_le,div_le_iff₀ (by linarith)]
    linarith
  have e : 3*(N:ℝ)/4 ≤ (H R (L.image x).card k : ℝ) := by
    apply H_ge b ne
    intro U u
    rw [n,←eq] at u
    have q := strict_lower rep g.le sub u.toStrict
    rw [w,Nat.cast_pow,Nat.cast_ofNat] at q
    linarith only [q,mul_le_mul_of_nonneg_left h (Nat.cast_nonneg N : (0:ℝ) ≤ N)]
  rwa [n] at e

theorem dense_part [Infinite α] {F : ρ → α → ℝ}
    (a : 0 < N) (b : 0 < k) (t : ℝ) (p : 4 ≤ t) (eq : 1/t = (k:ℝ)/N)
    (l : 1 ≤ d) (c : (2:ℝ)^d ≤ t/2) (m : (labels d).card ≤ N)
    (s : Seed R F) (cl : Closed R F) :
    ((labels d).card:ℝ) ≤ 2*(H R N k : ℝ) := by
  obtain ⟨P,T,sz,ha,lo⟩ := s d l
  have hp : P.Nonempty := card_pos.mp (by rw [sz];exact card_pos.mpr ⟨(0,0,0),by simp⟩)
  have tp : 0 < t := by linarith
  obtain ⟨V,v,h⟩ := padded cl hp ha (by positivity) lo (by positivity : 0 < 1/t)
    (by push_cast;rw [one_div,inv_mul_eq_div,div_le_iff₀ tp];linarith) N (by rwa [sz])
  have g : ((labels d).card:ℝ)/2 ≤ (H R V.card k : ℝ) := by
    apply H_ge b (card_pos.mp (a.trans_eq v.symm))
    intro U u
    rw [v,←eq] at u
    rw [div_le_iff₀ (by norm_num),mul_comm]
    exact_mod_cast h _ u.toStrict
  rw [v] at g
  linarith

end
end EpsNets3D.Transversals.Grid
