module

public import EpsNetsAnalysis.Transversals.Occurrences.Charge

@[expose] public section

namespace EpsNets3D.Transversals.ShortWindows
noncomputable section
open scoped Classical
open Finset

open Real Occurrences
variable {I J : Type} {D L i j a b d s p : ℕ} {x y w t h r : ℝ}
  {X A : Finset I} {Y : Finset J} {S : J → Finset I}


abbrev Tag := (ℕ × ℕ) × ℤ

def count (a b : ℕ) := 2^(b-a+1)

def addr (x : ℝ) (a : ℕ) := ⌊x/(2:ℝ)^a⌋

def tag (a b : ℕ) (t : ℝ) : Tag := ((a,b),addr t a+1)

def span (c : Tag) (x : ℝ) :=
  c.2 ≤ addr x c.1.1 ∧ addr x c.1.1 < c.2+count c.1.1 c.1.2

def strip (X : Finset I) (g : I → ℝ) (c : Tag) := X.filter fun i => span c (g i)

theorem in_strip {g : I → ℝ} {c : Tag} {u : I} :
    u ∈ strip X g c ↔ u ∈ X ∧ span c (g u) := mem_filter

theorem ahead (m : span (tag a b t) x) : t < x := by
  have q : addr t a < addr x a := m.1
  exact lt_of_not_ge fun h => not_le.mpr q
    (Int.floor_mono (div_le_div_of_nonneg_right h (by positivity)))

theorem within (h : a ≤ b) (p : 2^a ≤ x-t) (q : x-t < 2^(b+1)) :
    span (tag a b t) x := by
  have e : (0:ℝ) < 2^a := by positivity
  have r : t/(2:ℝ)^a+1 ≤ x/2^a := by
    rw [le_div_iff₀ e,add_mul,div_mul_cancel₀ _ e.ne']
    linarith
  have g : (2:ℝ)^a*count a b = 2^(b+1) := by
    unfold count
    push_cast
    rw [← pow_add,show a+(b-a+1)=b+1 by omega]
  have l : x/(2:ℝ)^a < t/2^a+count a b := by
    rw [div_lt_iff₀ e,add_mul,div_mul_cancel₀ _ e.ne']
    linarith
  have c := Int.floor_mono r
  have u := Int.floor_mono l.le
  rw [Int.floor_add_one] at c
  rw [Int.floor_add_natCast] at u
  change addr t a+1 ≤ addr x a ∧ addr x a < addr t a+1+count a b
  exact ⟨c,by unfold addr;omega⟩

def time (t x : ℝ) (i : ℕ) := 2^i ≤ x-t ∧ x-t < 2^(i+1)

theorem reaches (h : time t x i) (p : a ≤ i) (q : i ≤ b) :
    span (tag a b t) x :=
  within (p.trans q) ((pow_le_pow_right₀ (by norm_num) p).trans h.1)
    (h.2.trans_le (pow_le_pow_right₀ (by norm_num) (Nat.succ_le_succ q)))

end
end EpsNets3D.Transversals.ShortWindows
