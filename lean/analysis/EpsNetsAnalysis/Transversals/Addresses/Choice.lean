module

public import EpsNetsAnalysis.Transversals.Addresses.Cover
public import EpsNetsAnalysis.Transversals.Addresses.Precision

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

open LocalBall
variable {N : ℕ} {R : ℝ} {x : Fin N → Bits} {S : Finset (Fin N)}

def active (N : ℕ) (R : ℝ) (z : ℕ) :=
  ((256*2^z:ℕ):ℝ) ≤ R ∧ required z ≤ N

def target (N : ℕ) (R : ℝ) := min (N:ℝ) (R*(1+Real.log R))

theorem inactive (r : 1 ≤ R) (h : ¬active N R n) : target N R ≤ required n := by
  by_cases u : required n ≤ N
  · have v : R ≤ (2:ℝ)^(8+n) := by
      have w : R < ((256*2^n:ℕ):ℝ) := lt_of_not_ge (fun a => h ⟨a,u⟩)
      rw [pow_add]
      norm_num at w ⊢
      exact w.le
    have l := log_le_log (by linarith : 0<R) v
    rw [log_pow] at l
    have b : Real.log R ≤ 8+n := by
      have s := mul_le_mul_of_nonneg_left (log_le_sub_one_of_pos (by norm_num : (0:ℝ)<2))
        (Nat.cast_nonneg (α:=ℝ) (8+n))
      push_cast at l s
      linarith
    apply (min_le_right _ _).trans
    apply (mul_le_mul v (add_le_add_right b 1) (by linarith [Real.log_nonneg r])
      (by positivity)).trans
    unfold required
    rw [pow_add]
    push_cast
    nlinarith only [pow_nonneg (by norm_num : (0:ℝ)≤2) n,
      mul_nonneg (Nat.cast_nonneg (α:=ℝ) n) (pow_nonneg (by norm_num : (0:ℝ)≤2) n)]
  exact (min_le_left _ _).trans (by exact_mod_cast (le_of_not_ge u))

theorem first_gap (N : ℕ) (R : ℝ) : ∃ z, ¬active N R z ∧
    (z=512 ∨ ∃ j, 512 ≤ j ∧ z=j+1 ∧ active N R j) := by
  have h : ∃ m, ¬active N R (512+m) := by
    refine ⟨N,fun v => ?_⟩
    have a : N < required (512+N) := by
      unfold required
      exact lt_of_lt_of_le (by omega : N < 8192*(512+N+1))
        (Nat.le_mul_of_pos_right _ (by positivity))
    exact (not_lt.mpr v.2) a
  refine ⟨_,Nat.find_spec h,?_⟩
  cases e : Nat.find h with
  | zero => exact .inl rfl
  | succ j =>
    exact .inr ⟨512+j,by omega,rfl,not_not.mp (Nat.find_min h (show j < Nat.find h by omega))⟩

theorem one_hit (r : 1 ≤ R) (q : Net (point ∘ x) R S) : 1 ≤ S.card := by
  have e : univ.filter (fun i => dist ((point ∘ x) i) common < 1) = univ :=
    filter_true_of_mem (fun _ _ => covers_all _)
  obtain ⟨i,h,_⟩ := q common (by simp) (by
    rw [e,card_univ,Fintype.card_fin]
    exact le_mul_of_one_le_left (by positivity) r)
  exact card_pos.mpr ⟨i,h⟩

set_option exponentiation.threshold 620 in
theorem demand (p : Good x) (r : 1 ≤ R) (q : Net (point ∘ x) R S) :
    target N R ≤ (2:ℝ)^600 * S.card := by
  obtain ⟨z,g,v⟩ := first_gap N R
  apply (inactive r g).trans
  suffices required z ≤ 2^600 * S.card by exact_mod_cast this
  rcases v with rfl|⟨j,a,rfl,b⟩
  · have u := one_hit r q
    apply le_trans _ (Nat.le_mul_of_pos_right _ u)
    rw [show (600:ℕ) = 88+512 by decide,pow_add]
    exact Nat.mul_le_mul_right _ (by norm_num : 8192*(512+1) ≤ 2^88)
  have l := Resolution.useful (p j a b.2) (by rw [level_eq];exact b.1) q
  rw [level_eq] at l
  unfold required
  rw [pow_succ]
  have s := Nat.mul_le_mul_right (2^j) (show j+1+1 ≤ 2*(j+1) by omega)
  rw [Nat.mul_assoc] at s
  calc
    _ ≤ 32768 * ((j+1)*2^j) := by
      rw [Nat.mul_assoc,←Nat.mul_assoc (j+1+1)]
      omega
    _ ≤ _ := (Nat.mul_le_mul_left 32768 l).trans (by
      rw [←Nat.mul_assoc]
      refine Nat.mul_le_mul_right _ ?_
      exact le_trans (by norm_num : 32768 * 5000000 ≤ 2^40)
        (Nat.pow_le_pow_right (by decide : 0<2) (by decide : 40≤600)))

def factor : ℝ := 1 / 2^600

theorem factor_pos : 0 < factor := by unfold factor;positivity

def AllThresholds (X : Fin N → Space) := ∀ R : ℝ, 1 ≤ R → ∀ S : Finset (Fin N),
    Net X R S → factor * min (N:ℝ) (R*(1+Real.log R)) ≤ S.card

theorem Good.all (p : Good x) : AllThresholds (point ∘ x) := by
  intro R h S q
  rw [factor,one_div,inv_mul_le_iff₀ (by positivity)]
  exact demand p h q

theorem every_progression (a d N : ℕ) (u : Odd d) :
    AllThresholds (fun i : Fin N => sequence (a+d*i.val)) :=
  (progress_good a d N u).all

end
end EpsNets3D.Transversals.Addresses
