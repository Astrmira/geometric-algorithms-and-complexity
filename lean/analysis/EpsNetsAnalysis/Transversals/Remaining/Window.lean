module

public import Mathlib.Data.Nat.Basic

@[expose] public section
namespace EpsNets3D.Transversals.Window

-- 遍历两个已排序的点带。第 i 个位置覆盖六格循环窗口中的第 i % 6 格。
def slot (i : ℕ) := i % 6
def one (i : ℕ) := 2 ^ slot i
def pattern (j : ℕ) : ℕ :=
  match j with
  | 0 => 0xaaaaaaaaaaaaaaaa
  | 1 => 0xcccccccccccccccc
  | 2 => 0xf0f0f0f0f0f0f0f0
  | 3 => 0xff00ff00ff00ff00
  | 4 => 0xffff0000ffff0000
  | _ => 0xffffffff00000000

theorem slot_lt (i : ℕ) : slot i < 6 := Nat.mod_lt i (by decide)

set_option maxHeartbeats 1000000 in
private theorem masks :
    ∀ s : Fin 6, pattern s < 2^64 ∧
      ∀ w : Fin 64, (pattern s).testBit w = w.val.testBit s := by decide +kernel

theorem pat (i w : ℕ) (h : w < 64) :
    (pattern (slot i)).testBit w = w.testBit (slot i) :=
  (masks ⟨_, slot_lt i⟩).2 ⟨w,h⟩

def update (s w : ℕ) (a : Bool) :=
  if a then w ||| 2^s else w ^^^ (w &&& 2^s)

set_option maxHeartbeats 1000000 in
private theorem bounds :
    ∀ s : Fin 6, ∀ w : Fin 64,
    let a := update s w true
    let b := update s w false
    a < 64 ∧ b < 64 ∧ (a = w ∨ a = w.val + 2^s.val) ∧
      (b = w ∨ b + 2^s.val = w.val) := by decide +kernel

def hist (U : ℕ → Bool) : ℕ → ℕ
  | 0 => 0
  | i+1 => update (slot i) (hist U i) (U i)

theorem small (U : ℕ → Bool) (i : ℕ) : hist U i < 64 := by
  induction i with
  | zero => exact Nat.zero_lt_succ _
  | succ i ih =>
    have b := bounds ⟨_,slot_lt i⟩ ⟨_,ih⟩
    rw [hist]
    cases U i
    · exact b.2.1
    · exact b.1

theorem rise {U : ℕ → Bool} {i : ℕ} (h : U i = true) :
    hist U (i+1) = hist U i ∨ hist U (i+1) = hist U i + one i := by
  rw [hist,h]
  exact (bounds ⟨_,slot_lt i⟩ ⟨_,small U i⟩).2.2.1

theorem fall {U : ℕ → Bool} {i : ℕ} (h : U i = false) :
    hist U (i+1) = hist U i ∨ hist U (i+1) + one i = hist U i := by
  rw [hist,h]
  exact (bounds ⟨_,slot_lt i⟩ ⟨_,small U i⟩).2.2.2

theorem tail_bit (U : ℕ → Bool) (j i : ℕ) (a : j < i) (b : i ≤ j+6) :
    (hist U i).testBit (slot j) = U j := by
  induction i with
  | zero => omega
  | succ i ih =>
    rw [hist]
    by_cases e : j = i
    · subst j
      cases e : U i <;>
        simp only [update, Bool.false_eq_true,↓reduceIte,Nat.testBit_or,
          Nat.testBit_xor,Nat.testBit_and,Nat.testBit_two_pow,decide_true] <;>
        cases (hist U i).testBit (slot i) <;> rfl
    · have n : slot i ≠ slot j := by unfold slot; omega
      cases e : U i <;>
        simp [update,Nat.testBit_or,Nat.testBit_xor,Nat.testBit_and,
          n, ih (by omega) (by omega)]

-- 位下标由已选数和窗口内容共同确定。
def count (U : ℕ → Bool) : ℕ → ℕ
  | 0 => 0
  | i+1 => if U i then count U i + 1 else count U i

def idx (U : ℕ → Bool) (i : ℕ) := 64*count U i + hist U i

theorem count_le (U : ℕ → Bool) (i : ℕ) : count U i ≤ i := by
  induction i with
  | zero => exact Nat.le_refl _
  | succ i h => rw [count]; split <;> omega

def repeatUnits : ℕ → ℕ
  | 0 => 0
  | k+1 => 1 + 2^64 * repeatUnits k

theorem row_bit {x n k w : ℕ} (h : x < 2^64) (hw : w < 64) (hk : k < n) :
    (x * repeatUnits n).testBit (64*k+w) = x.testBit w := by
  induction n generalizing k with
  | zero => omega
  | succ n ih =>
    rw [repeatUnits,Nat.mul_add,Nat.mul_one,Nat.mul_left_comm x (2^64)]
    cases k with
    | zero =>
      simp only [Nat.mul_zero,Nat.zero_add]
      have m := Nat.testBit_mod_two_pow (x+2^64*(x*repeatUnits n)) 64 w
      rw [Nat.add_mul_mod_self_left,Nat.mod_eq_of_lt h,decide_eq_true hw,Bool.true_and] at m
      exact m.symm
    | succ k =>
      rw [show 64*(k+1)+w = 64*k+w+64 by omega,Nat.testBit_add,
        Nat.add_mul_div_left _ _ (by decide : 0 < 2^64),Nat.div_eq_of_lt h,Nat.zero_add]
      exact ih (by omega)

end EpsNets3D.Transversals.Window
