module

public import Mathlib.Algebra.BigOperators.Fin
public import Mathlib.Data.Fin.VecNotation
public import Mathlib.Tactic.FinCases

@[expose] public section
namespace EpsNets3D.Transversals.Ternary

abbrev D := Fin 3
abbrev Row := D → D

-- 以数位 1 的个数加四倍数位 2 的个数编码无序类型。
def tag (v : Row) := (v 0).val ^ 2 + (v 1).val ^ 2 + (v 2).val ^ 2

def endpoint (v : Row) : ℕ :=
  match tag v with
  | 0 => 0
  | 1 | 4 => 1
  | 6 => 4
  | 9 => 5
  | 12 => 6
  | _ => 3

def bill (v : Row) : ℕ :=
  match tag v with
  | 0 => 1
  | 1 => 2
  | 2 | 4 => 5
  | 3 | 5 => 7
  | 6 => 8
  | 8 | 9 => 11
  | _ => 13

def left (v : Row) := if tag v = 1 then 1 else 0
def right (v : Row) := if tag v = 6 then 1 else 0
def bit (a : Bool) : ℕ := if a then 1 else 0

set_option maxRecDepth 8192
set_option maxHeartbeats 6000000

-- 二进端点的可行性有 8 种，局部高度有 27 种。
private theorem outside_check :
    ∀ (i j k : D) (a b c : Bool),
      (bit a ≤ j.val ∧ bit a ≤ k.val ∧ bit b ≤ i.val ∧ bit b ≤ k.val ∧
        bit c ≤ i.val ∧ bit c ≤ j.val) →
      (bit a + (if bit a < i.val then 1 else 0)) +
      (bit b + (if bit b < j.val then 1 else 0)) +
      (bit c + (if bit c < k.val then 1 else 0)) ≤ endpoint ![i,j,k] := by
  decide +kernel

private theorem ext3 (v : Row) : ![v 0, v 1, v 2] = v := by
  funext i
  fin_cases i <;> rfl

theorem outside (v : Row) (a b : D → Bool)
    (change : ∀ i j, i ≠ j → bit (a i) ≤ (v j).val)
    (stay : ∀ i, b i = true → bit (a i) < (v i).val) :
    (∑ i, (bit (a i) + bit (b i))) ≤ endpoint v := by
  have h (i) : bit (a i) + bit (b i) ≤
      bit (a i) + (if bit (a i) < (v i).val then 1 else 0) := by
    cases e : b i with
    | false => simp [bit]
    | true => rw [ite_eq_left (stay i e)]; exact le_rfl
  have g := outside_check (v 0) (v 1) (v 2) (a 0) (a 1) (a 2)
    ⟨change 0 1 (by decide),change 0 2 (by decide),change 1 0 (by decide),
     change 1 2 (by decide),change 2 0 (by decide),change 2 1 (by decide)⟩
  rw [ext3] at g
  rw [Fin.sum_univ_three]
  exact (Nat.add_le_add (Nat.add_le_add (h 0) (h 1)) (h 2)).trans g

def room (i j : D) := if i.val+j.val < 2 then 1 else 0

private theorem middle_check :
    ∀ (i j k u v w : D),
      (i.val+v.val ≤ 2 ∧ i.val+w.val ≤ 2 ∧ j.val+u.val ≤ 2 ∧
       j.val+w.val ≤ 2 ∧ k.val+u.val ≤ 2 ∧ k.val+v.val ≤ 2) →
      let cost := 2*(room i u + room j v + room k w) + bill ![i,j,k] + bill ![u,v,w]
      cost ≤ 14 ∧ (cost = 14 → left ![i,j,k] = right ![u,v,w]) := by
  decide +kernel

theorem middle (v w : Row) (b : D → Bool)
    (change : ∀ i j, i ≠ j → (v i).val + (w j).val ≤ 2)
    (stay : ∀ i, b i = true → (v i).val + (w i).val < 2) :
    let cost := 2*(∑ i, bit (b i)) + bill v + bill w
    cost ≤ 14 ∧ (cost = 14 → left v = right w) := by
  have g := middle_check (v 0) (v 1) (v 2) (w 0) (w 1) (w 2)
    ⟨change 0 1 (by decide),change 0 2 (by decide),change 1 0 (by decide),
     change 1 2 (by decide),change 2 0 (by decide),change 2 1 (by decide)⟩
  rw [ext3,ext3] at g
  have h (i) : bit (b i) ≤ room (v i) (w i) := by
    cases e : b i with
    | false => exact Nat.zero_le _
    | true => unfold room; rw [ite_eq_left (stay i e)]; exact le_rfl
  dsimp only at g ⊢
  rw [Fin.sum_univ_three]
  have t := Nat.add_le_add (Nat.add_le_add (h 0) (h 1)) (h 2)
  exact ⟨by omega,fun eq => g.2 (by omega)⟩

-- 等号时，每个端面恰有一条 001 型线，112 型线的条数只能是零或二。
private theorem face_check :
    ∀ (a b c d e f g h i : D),
      let u : Row := ![a,b,c]
      let v : Row := ![d,e,f]
      let w : Row := ![g,h,i]
      let cost := 2*(endpoint ![a,d,g] + endpoint ![b,e,h] + endpoint ![c,f,i])
      let cap := 4+(bill u + bill v + bill w)
      cost ≤ cap ∧ (cost = cap →
        left u + left v + left w = 1 ∧ (right u + right v + right w) % 2 = 0) := by
  decide +kernel

theorem face (v : D → Row) :
    let cost := 2*(∑ j, endpoint (fun i => v i j))
    let cap := 4+(∑ i, bill (v i))
    cost ≤ cap ∧ (cost = cap →
      (∑ i, left (v i)) = 1 ∧ (∑ i, right (v i)) % 2 = 0) := by
  have g := face_check (v 0 0) (v 0 1) (v 0 2)
    (v 1 0) (v 1 1) (v 1 2) (v 2 0) (v 2 1) (v 2 2)
  have col (j : D) : ![v 0 j, v 1 j, v 2 j] = fun i => v i j := ext3 (fun i => v i j)
  dsimp only at g ⊢
  simp only [Fin.sum_univ_three]
  simp only [col,ext3] at g
  exact g

end EpsNets3D.Transversals.Ternary
