module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenBoard

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {a b : I} {s : ℝ}
  {r f f' : ℕ → I} {m n i j : ℕ}

def permBits (m t A : ℕ) : ℕ → ℕ
  | 0 => 0
  | i+1 => Nat.lor (permBits m t A i) (if A.testBit i then bit (rename m t i) else 0)

theorem rename_lt (t : ℕ) (h : t/4 < m) (p : i < m+2) : rename m t i < m+2 := by
  rcases i with _|(_|i)
  · simp only [rename,pairStart];split <;> omega
  · simp only [rename,pairStart];split <;> omega
  exact Nat.add_lt_add_right (turn_lt _ h (by omega)) 2

omit [Fintype I] in
theorem sel_empty (f : ℕ → I) : sel f 0 = ∅ := by simp [sel,pick]

theorem cut_pick {a l : ℕ} (h : a < bit l) (s : l ≤ n) :
    pick n a = pick l a := by
  ext i;simp only [mem_pick]
  exact ⟨fun u => ⟨pick_lt h u.2,u.2⟩,fun u => ⟨u.1.trans_le s,u.2⟩⟩

omit [Fintype I] in
theorem perm_table (f : ℕ → I) (m t A n : ℕ) (mx : m ≤ 9) (h : t/4 < m) (b : n ≤ m+2) :
    (pick n A).image (f ∘ rename m t) = sel f (permBits m t A n) := by
  induction n with
  | zero => simp [permBits,pick,sel_empty]
  | succ n ih =>
    rw [permBits,sel_or,← ih (by omega)]
    by_cases z : A.testBit n
    · have l := rename_lt t h (show n < m+2 by omega)
      have e : pick (n+1) A = insert n (pick n A) := by
        simp [pick,range_add_one,filter_insert,z]
      rw [e,image_insert,ite_eq_left z,sel_bit f (i:=rename m t n) (by omega),union_comm,singleton_union]
      rfl
    have e : pick (n+1) A = pick n A := by simp [pick,range_add_one,filter_insert,z]
    rw [e,ite_eq_right z,sel_empty,union_empty]

def stays (m t : ℕ) (W : ℕ → ℕ) (k : ℕ) : Bool :=
  decide (W k < bit (m+2)) && (permBits m t (W k) (m+2) == W k)

def skips (m t : ℕ) (W : ℕ → ℕ) (k : ℕ) : ℕ → Bool
  | 0 => true
  | d+1 => skips m t W k d && stays m t W (k+d)

theorem no_change {t d : ℕ} {W : ℕ → ℕ} {k : ℕ}
    (h : skips m t W k d = true) (lo : k ≤ i) (hi : i < k+d) : stays m t W i = true := by
  induction d with
  | zero => omega
  | succ d ih =>
    rw [skips,Bool.and_eq_true] at h
    rcases Nat.eq_or_lt_of_le (show i ≤ k+d by omega) with e|l
    · rw [e];exact h.2
    exact ih h.1 l

end
end EpsNets3D.Transversals.Eleven
