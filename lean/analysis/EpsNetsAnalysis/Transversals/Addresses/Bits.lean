module

public import EpsNetsAnalysis.Transversals.Lines.Labels

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

abbrev Bits := ℕ → Fin 2

def digits (i : ℕ) : Bits := fun j => ⟨i/2^j%2, Nat.mod_lt _ (by decide)⟩

def Agree (x y : Bits) (n : ℕ) := ∀ i < n, x i = y i

def shift (x : Bits) (n : ℕ) : Bits := fun i => x (n+i)

variable {x y : Bits}

theorem Agree.mono (h : Agree x y m) (l : n ≤ m) : Agree x y n :=
  fun _ e => h _ (e.trans_le l)

theorem agree_add : Agree x y (m+n) ↔ Agree x y m ∧ Agree (shift x m) (shift y m) n := by
  constructor
  · intro h
    exact ⟨h.mono (by omega),fun i u => h _ (Nat.add_lt_add_left u m)⟩
  rintro ⟨u,v⟩ i w
  by_cases t : i < m
  · exact u i t
  obtain ⟨j,rfl⟩ := Nat.exists_eq_add_of_le (le_of_not_gt t)
  exact v j (by omega)

theorem agree_succ : Agree x y (n+1) ↔ Agree x y n ∧ x n = y n := by
  refine ⟨fun h => ⟨h.mono (by omega),h n (by omega)⟩,?_⟩
  rintro ⟨u,v⟩ i w
  rcases Nat.lt_or_eq_of_le (Nat.le_of_lt_succ w) with e|rfl
  · exact u i e
  exact v

/-- 低位在前的编号用于等差子列，高位在前的编号用于条带。 -/
def low (x : Bits) : ℕ → ℕ
  | 0 => 0
  | n+1 => low x n + 2^n * (x n).val

def high (x : Bits) : ℕ → ℕ
  | 0 => 0
  | n+1 => 2*high x n + (x n).val

theorem low_lt (x : Bits) (n : ℕ) : low x n < 2^n := by
  induction n with
  | zero => simp [low]
  | succ n ih =>
    rw [low,pow_succ]
    have u : (x n).val ≤ 1 := by omega
    have v := Nat.mul_le_mul_left (2^n) u
    omega

theorem high_lt (x : Bits) (n : ℕ) : high x n < 2^n := by
  induction n with
  | zero => simp [high]
  | succ n ih =>
    rw [high,pow_succ]
    omega

def lo (x : Bits) (n : ℕ) : Fin (2^n) := ⟨low x n,low_lt x n⟩
def hi (x : Bits) (n : ℕ) : Fin (2^n) := ⟨high x n,high_lt x n⟩

theorem low_eq : low x n = low y n ↔ Agree x y n := by
  induction n with
  | zero => simp [Agree,low]
  | succ n ih =>
    rw [low,low,agree_succ,←ih]
    have v := low_lt x n
    have w := low_lt y n
    constructor
    · intro e
      have u := congrArg (· % (2^n : ℕ)) e
      simp only [Nat.add_mul_mod_self_left,Nat.mod_eq_of_lt v,Nat.mod_eq_of_lt w] at u
      rw [u] at e
      exact ⟨u,Fin.ext (Nat.eq_of_mul_eq_mul_left (by positivity) (Nat.add_left_cancel e))⟩
    rintro ⟨a,b⟩
    rw [a,b]

theorem high_eq : high x n = high y n ↔ Agree x y n := by
  induction n with
  | zero => simp [Agree,high]
  | succ n ih =>
    rw [high,high,agree_succ,←ih,Fin.ext_iff]
    omega

theorem lo_eq : lo x n = lo y n ↔ Agree x y n := Fin.ext_iff.trans low_eq

theorem hi_eq : hi x n = hi y n ↔ Agree x y n := Fin.ext_iff.trans high_eq

theorem low_digits (i n : ℕ) : low (digits i) n = i%2^n := by
  induction n with
  | zero => simp [low,Nat.mod_one]
  | succ n ih => rw [low,ih,pow_succ,Nat.mod_mul];rfl

theorem lo_digits (i : Fin (2^n)) : lo (digits i.val) n = i := by
  apply Fin.ext
  exact (low_digits _ _).trans (Nat.mod_eq_of_lt i.isLt)

theorem high_read (x : Bits) (u : n ≤ m) :
    high x m / 2^(m-n) = high x n := by
  induction m, u using Nat.le_induction with
  | base => simp
  | succ m h ih =>
    rw [Nat.succ_sub h,pow_succ',←Nat.div_div_eq_div_mul,high,
      show (2*high x m + (x m).val)/2 = high x m by omega,ih]

theorem shift_twice (x : Bits) (a b : ℕ) : shift (shift x a) b = shift x (a+b) := by
  ext i; simp [shift,Nat.add_assoc]

end
end EpsNets3D.Transversals.Addresses
